import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createOrderWhatsAppUrl, getUnitPrice } from '../whatsapp.js'

const CART_STORAGE_KEY = 'majlis-mandi-order'
const OrderCartContext = createContext(null)

function readSavedCart() {
  let saved
  try {
    saved = window.sessionStorage.getItem(CART_STORAGE_KEY)
  } catch (error) {
    console.error('Could not access the saved order for this tab.', error)
    return []
  }
  if (!saved) return []

  let parsed
  try {
    parsed = JSON.parse(saved)
  } catch (error) {
    console.error('Could not restore the saved order from this tab.', error)
    return []
  }

  if (!Array.isArray(parsed)) {
    console.error('Could not restore the saved order: expected a list of items.')
    return []
  }

  const validItems = parsed.flatMap((item) => {
    if (!item || typeof item.name !== 'string' || !item.name.trim() || typeof item.price !== 'string') return []
    const quantity = item.quantity
    const price = Number(item.price.replace(/[^\d.]/g, ''))
    if (!Number.isSafeInteger(quantity) || quantity < 1 || !Number.isSafeInteger(price) || price < 1) return []
    return [{ name: item.name, price: item.price, quantity }]
  })

  if (validItems.length !== parsed.length) {
    console.error('Some invalid items in the saved order were ignored.')
  }
  return validItems
}

export function OrderCartProvider({ children }) {
  const [items, setItems] = useState(readSavedCart)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.error('Could not save this order for the current browser tab.', error)
    }
  }, [items])

  const addItem = (dish) => {
    if (!dish || typeof dish.name !== 'string' || !dish.name.trim() || typeof dish.price !== 'string') {
      throw new TypeError('An order item must have a name and a price.')
    }
    getUnitPrice(dish.price)
    setItems((current) => {
      const existing = current.find((item) => item.name === dish.name)
      if (existing) {
        return current.map((item) => item.name === dish.name ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...current, { name: dish.name, price: dish.price, quantity: 1 }]
    })
  }

  const changeQuantity = (name, amount) => {
    setItems((current) => current.flatMap((item) => {
      if (item.name !== name) return [item]
      const quantity = item.quantity + amount
      return quantity > 0 ? [{ ...item, quantity }] : []
    }))
  }

  const removeItem = (name) => {
    setItems((current) => current.filter((item) => item.name !== name))
  }

  const clearCart = () => setItems([])

  const value = useMemo(() => ({
    items,
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    total: items.reduce((sum, item) => sum + getUnitPrice(item.price) * item.quantity, 0),
    addItem,
    changeQuantity,
    removeItem,
    clearCart,
  }), [items])

  return <OrderCartContext.Provider value={value}>{children}</OrderCartContext.Provider>
}

export function useOrderCart() {
  const cart = useContext(OrderCartContext)
  if (!cart) throw new Error('useOrderCart must be used within an OrderCartProvider.')
  return cart
}

export default function OrderCart() {
  const { items, itemCount, total, changeQuantity, removeItem, clearCart } = useOrderCart()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const checkout = () => {
    if (items.length) window.location.assign(createOrderWhatsAppUrl(items))
  }

  return (
    <>
      {itemCount > 0 && (
        <button className="order-cart-launch" type="button" onClick={() => setOpen(true)} aria-label={`View order, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M4 8h16l-1.3 12H5.3L4 8Z" />
            <path d="M9 8a3 3 0 0 1 6 0" />
          </svg>
          <span>Your order</span>
          <b>{itemCount}</b>
        </button>
      )}
      {open && (
        <div className="order-cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
          <aside className="order-cart-panel" role="dialog" aria-modal="true" aria-labelledby="order-cart-title">
            <header className="order-cart-header">
              <div>
                <span className="order-cart-eyebrow">MAJLIS MANDI</span>
                <h2 id="order-cart-title">Your order <span>({itemCount})</span></h2>
              </div>
              <button type="button" className="order-cart-close" onClick={() => setOpen(false)} aria-label="Close order">
                <span aria-hidden="true">×</span>
              </button>
            </header>
            {items.length ? (
              <>
                <div className="order-cart-items">
                  {items.map((item) => {
                    const lineTotal = getUnitPrice(item.price) * item.quantity
                    return (
                      <article className="order-cart-item" key={item.name}>
                        <div className="order-cart-item-info">
                          <h3>{item.name}</h3>
                          <p>{item.price} each · ₹{lineTotal.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="order-cart-quantity" aria-label={`${item.name} quantity`}>
                          <button type="button" onClick={() => changeQuantity(item.name, -1)} aria-label={`Remove one ${item.name}`}>−</button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => changeQuantity(item.name, 1)} aria-label={`Add one ${item.name}`}>+</button>
                        </div>
                        <button className="order-cart-remove" type="button" onClick={() => removeItem(item.name)} aria-label={`Remove ${item.name} from order`}>Remove</button>
                      </article>
                    )
                  })}
                </div>
                <footer className="order-cart-footer">
                  <button className="order-cart-clear" type="button" onClick={clearCart}>Clear order</button>
                  <div className="order-cart-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>
                  <button className="order-cart-checkout" type="button" onClick={checkout}>Continue to WhatsApp <span aria-hidden="true">→</span></button>
                  <p>Review your items in WhatsApp and send your order.</p>
                </footer>
              </>
            ) : (
              <div className="order-cart-empty">
                <p>Your order is empty.</p>
                <button type="button" onClick={() => setOpen(false)}>Continue browsing</button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  )
}
