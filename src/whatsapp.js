const WHATSAPP_PHONE = '919360321472'

export function orderDishOnWhatsApp(dish) {
  const enteredQuantity = window.prompt(`How many ${dish.name} would you like to order?`, '1')
  if (enteredQuantity === null) return

  const quantity = Number(enteredQuantity.trim())
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    window.alert('Please enter a whole number greater than zero.')
    return
  }

  const unitPrice = Number(dish.price.replace(/[^\d.]/g, ''))
  const total = unitPrice * quantity
  if (!Number.isSafeInteger(total)) {
    window.alert('That quantity is too large. Please enter a smaller number.')
    return
  }

  const message = `Hi Majlis Mandi! I'd like to order ${quantity} ${dish.name} (${dish.price} each, total ₹${total.toLocaleString('en-IN')}).`
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
  window.location.assign(url)
}
