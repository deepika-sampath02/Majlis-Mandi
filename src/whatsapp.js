const WHATSAPP_PHONE = '919360321472'

export function getUnitPrice(price) {
  const unitPrice = Number(String(price).replace(/[^\d.]/g, ''))
  if (!Number.isSafeInteger(unitPrice) || unitPrice < 1) {
    throw new TypeError('Dish prices must be whole rupee amounts greater than zero.')
  }
  return unitPrice
}

export function createOrderWhatsAppUrl(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new TypeError('At least one order item is required.')
  }

  let total = 0
  const lines = items.map(({ name, price, quantity }) => {
    if (typeof name !== 'string' || !name.trim() || !Number.isSafeInteger(quantity) || quantity < 1) {
      throw new TypeError('Order items must have a name and a positive whole-number quantity.')
    }
    const unitPrice = getUnitPrice(price)
    const lineTotal = unitPrice * quantity
    if (!Number.isSafeInteger(lineTotal) || !Number.isSafeInteger(total + lineTotal)) {
      throw new RangeError('The order total is too large.')
    }
    total += lineTotal
    return `• ${quantity} × ${name} — ${price} each = ₹${lineTotal.toLocaleString('en-IN')}`
  })

  const message = `Hi Majlis Mandi! I'd like to place an order:\n${lines.join('\n')}\n\nTotal: ₹${total.toLocaleString('en-IN')}`
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
  return url
}
