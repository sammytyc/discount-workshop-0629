const { calculateDiscount } = require('./calculateDiscount');

describe('calculateDiscount', () => {
  test('gold member gets 20% off', () => {
    const result = calculateDiscount(100, 'gold');
    expect(result).toBe(80);
  });

  test('silver member gets 10% off', () => {
    const result = calculateDiscount(100, 'silver');
    expect(result).toBe(90);
  });

  test('defaults to no discount for unknown or unrecognized membership types', () => {
    expect(calculateDiscount(100, 'regular')).toBe(100);
    expect(calculateDiscount(100, 'unknown')).toBe(100);
    expect(calculateDiscount(100, '')).toBe(100);
  });

  test('throws error for negative price', () => {
    expect(() => calculateDiscount(-50, 'gold')).toThrow('Price must be positive');
  });

  test('throws error for zero price', () => {
    expect(() => calculateDiscount(0, 'gold')).toThrow('Price must be positive');
  });

  test('rounds final price to 2 decimal places for different membership types', () => {
    expect(calculateDiscount(33.33, 'gold')).toBe(26.66);
    expect(calculateDiscount(99.99, 'silver')).toBe(89.99);
  });

  test('returns full price when membership type is undefined', () => {
    const result = calculateDiscount(100);
    expect(result).toBe(100);
  });

  test('handles very small prices with gold discount', () => {
    const result = calculateDiscount(0.01, 'gold');
    expect(result).toBe(0.01); // 20% of $0.01 = $0.002 → rounds to $0.00
  });

  test('handles very large prices with discount', () => {
    const result = calculateDiscount(999999.99, 'gold');
    expect(result).toBe(799999.99);
  });

  test('rounding edge case: 33.334 with gold discount rounds correctly', () => {
    const result = calculateDiscount(33.334, 'gold');
    expect(result).toBe(26.67); // 26.6672 rounds to 26.67
  });

});
