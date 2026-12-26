// The server owns pricing; cart previews and orders use the same policy.
function calculatePricing(subtotal) {
  const shippingFee = subtotal > 0 && subtotal < 500 ? 150 : 0;
  return { subtotal_amount: subtotal, shipping_fee: shippingFee, total_amount: subtotal + shippingFee };
}
module.exports = { calculatePricing };
