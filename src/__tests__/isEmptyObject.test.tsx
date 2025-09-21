import { isEmptyObject } from '@/utils/isEmptyObj';

describe('isEmptyObject', () => {
  it('returns true for an empty object', () => {
    expect(isEmptyObject({})).toBe(true);
  });

  it('returns true if all values are empty strings', () => {
    expect(isEmptyObject({ a: '', b: '' })).toBe(true);
  });

  it('returns false if at least one value is not empty', () => {
    expect(isEmptyObject({ a: '', b: 'value' })).toBe(false);
  });

  it('returns undefined if input is undefined', () => {
    expect(isEmptyObject(undefined)).toBeUndefined();
  });
});
