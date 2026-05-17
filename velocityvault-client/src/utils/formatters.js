export function formatMoney(value) {
  const price = Number(value);
  return Number.isFinite(price) ? `$${price.toFixed(2)}` : 'Price unavailable';
}

export function formatRating(value) {
  const rating = Number(value);
  return Number.isFinite(rating) ? `${rating.toFixed(1)} / 5` : 'No rating';
}

export function getStock(product) {
  const quantity = Number(product?.quantity);
  return Number.isFinite(quantity) ? quantity : 0;
}
