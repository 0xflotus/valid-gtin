import { validate, calculateChecksum } from '../dist/index.js';
import { assert, property, stringMatching } from 'fast-check';
import { describe, expect, it } from 'vite-plus/test';

describe('validate', () => {
  it.each([
    ['96385074', true],
    ['75395124', true],
    ['00000000', true],
    ['701197200005', true],
    ['012345678905', true],
    ['036000291452', true],
    ['123456789012', true],
    ['0701197200005', true],
    ['4006381333931', true],
    ['10701197200002', true],
    ['1234567', false],
    ['abcdefgh', false],
    ['87654321', false],
    ['01234567890', false],
    ['03600029145', false],
    ['4006381333932', false],
    ['999999999999', false],
    ['ABC', false],
    ['', false],
  ])('validate(%s) -> %s', (gtin, expected) => {
    expect.hasAssertions();
    expect(validate(gtin)).toBe(expected);
  });

  it.each([123, true, {}, null, undefined])(
    'rejects non-string input (%s)',
    (gtin) => {
      expect.hasAssertions();
      expect(validate(gtin)).toBe(false);
    },
  );

  it('rejects strings containing non-numeric characters', async () => {
    expect.hasAssertions();
    await assert(
      property(stringMatching(/^[^\d]+$/), (str) => {
        expect(validate(str)).toBe(false);
      }),
    );
  });

  it('rejects numbers with invalid length', async () => {
    expect.hasAssertions();
    await assert(
      property(stringMatching(/^\d{1,7}$|^\d{9,11}$|^\d{15,20}$/), (digits) => {
        expect(validate(digits)).toBe(false);
      }),
    );
  });

  it('rejects GTINs with an incorrect checksum', async () => {
    expect.hasAssertions();
    await assert(
      property(stringMatching(/^\d{7}$|^\d{11,13}$/), (body) => {
        const checksum = calculateChecksum(body + '0');
        expect(checksum).not.toBeNull();

        const wrong = (checksum + 1) % 10;
        expect(validate(body + wrong)).toBe(false);
      }),
    );
  });

  it('accepts GTINs with a calculated checksum', async () => {
    expect.hasAssertions();
    await assert(
      property(stringMatching(/^\d{7}$|^\d{11,13}$/), (body) => {
        const checksum = calculateChecksum(body + '0');
        expect(checksum).not.toBeNull();

        expect(validate(body + checksum)).toBe(true);
      }),
    );
  });
});

describe('calculateChecksum', () => {
  it.each([
    ['96385074', 4],
    ['75395124', 4],
    ['00000000', 0],
    ['701197200005', 5],
    ['012345678905', 5],
    ['036000291452', 2],
    ['123456789012', 2],
    ['0701197200005', 5],
    ['4006381333931', 1],
    ['10701197200002', 2],
    ['ABC123', null],
  ])('calculateChecksum(%s) -> %s', (gtin, expected) => {
    expect.hasAssertions();
    expect(calculateChecksum(gtin)).toBe(expected);
  });

  it.each([123, true, {}, null, undefined])(
    'returns null for non-string input (%s)',
    (gtin) => {
      expect.hasAssertions();
      expect(calculateChecksum(gtin)).toBeNull();
    },
  );

  it('returns null if string contains non-numeric characters', () => {
    expect.hasAssertions();
    expect(calculateChecksum('1234abcd')).toBeNull();
    expect(calculateChecksum('abc')).toBeNull();
    expect(calculateChecksum('12 34')).toBeNull();
  });

  it('returns null for invalid structure', async () => {
    expect.hasAssertions();
    await assert(
      property(
        stringMatching(/^[A-Za-z]+$|^\d{1,7}$|^\d{9,11}$|^\d{15,20}$/),
        (str) => {
          expect(calculateChecksum(str)).toBeNull();
        },
      ),
    );
  });

  it('returns a digit between 0 and 9 for supported lengths', async () => {
    expect.hasAssertions();
    await assert(
      property(stringMatching(/^\d{8}$|^\d{12,14}$/), (gtin) => {
        const checksum = calculateChecksum(gtin);
        expect(checksum).not.toBeNull();
        expect(checksum).toBeGreaterThanOrEqual(0);
        expect(checksum).toBeLessThanOrEqual(9);
      }),
    );
  });
});
