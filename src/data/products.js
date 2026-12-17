// Prices are converted once so line totals are calculated in integer cents.
function subtotal(lines) {
  const cents = lines.reduce((sum, [item, quantity]) =>
    sum + Math.round(Number(item.price) * 100) * quantity, 0);
  return '$' + (cents / 100).toFixed(2);
}

function cartItem(product, quantity) {
  return { product_id: product.id, quantity };
}

module.exports = { subtotal, cartItem };
