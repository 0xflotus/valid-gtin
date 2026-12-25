/**
 * Calculates the GTIN check digit using the standard GS1 algorithm.
 * Expects a GTIN string with 8, 12, 13 or 14 digits and calculates the check
 * digit from all digits except the last one.
 *
 * @param {string} gtin - A GTIN as a numeric string.
 * @returns {number|null} The check digit (0–9), or null if the input is invalid.
 *
 * @example
 * // GTIN-13 example
 * calculateCheckDigit("4006381333931")
 * // → 1
 *
 * @example
 * // Invalid input
 * calculateCheckDigit("ABC123")
 * // → null
 */
export const calculateCheckDigit = (gtin) => {
  if (!gtin || typeof gtin !== 'string') {
    return null;
  }

  if (!/(^\d{8}$|^\d{12,14}$)/.test(gtin)) {
    return null;
  }

  const digits = gtin.split('').map(Number);

  const weightedSum = digits
    .slice(0, -1)
    .toReversed()
    .map((digit, index) => digit * (index % 2 === 0 ? 3 : 1))
    .reduce((total, digit) => total + digit, 0);

  const checkDigit = (10 - (weightedSum % 10)) % 10;

  return checkDigit;
};

/**
 * Checks whether a GTIN has a valid check digit.
 *
 * @param {string} gtin - A GTIN as a numeric string (8, 12, 13 or 14 digits).
 * @returns {boolean} Whether the GTIN has a valid check digit.
 *
 * @example
 * // Valid GTIN-13
 * isValidGtin("4006381333931")
 * // → true
 *
 * @example
 * // Invalid checksum
 * isValidGtin("4006381333932")
 * // → false
 *
 * @example
 * // Invalid input
 * isValidGtin("123ABC")
 * // → false
 */
export const isValidGtin = (gtin) => {
  if (!gtin || typeof gtin !== 'string') {
    return false;
  }

  if (!/(^\d{8}$|^\d{12,14}$)/.test(gtin)) {
    return false;
  }

  return calculateCheckDigit(gtin) === Number(gtin.slice(-1));
};
