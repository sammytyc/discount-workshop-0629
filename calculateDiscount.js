function calculateDiscount(price, membership) {
  if (price <= 0) {
    throw new Error('Price must be positive');
  }

  let discountRate = 0;

  if (membership === 'gold') {
    discountRate = 0.85;
  } else if (membership === 'silver') {
    discountRate = 0.9;
  }

  const discountedPrice = price * (1 - discountRate);
  return Math.round(discountedPrice * 100) / 100;
}

module.exports = { calculateDiscount };
