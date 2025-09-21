import { extractErrorMessage, isErrorStatus } from '../utils/errorExtractor';

describe('isErrorStatus', () => {
  it('returns false for 2xx statuses', () => {
    expect(isErrorStatus(200)).toBe(false);
    expect(isErrorStatus(201)).toBe(false);
    expect(isErrorStatus(299)).toBe(false);
  });

  it('returns true for non-2xx statuses', () => {
    expect(isErrorStatus(199)).toBe(true);
    expect(isErrorStatus(300)).toBe(true);
    expect(isErrorStatus(500)).toBe(true);
  });
});

describe('extractErrorMessage', () => {
  it('returns null for falsy input', () => {
    expect(extractErrorMessage(null)).toBeNull();
    expect(extractErrorMessage(undefined)).toBeNull();
    expect(extractErrorMessage('')).toBeNull();
  });

  it('returns string directly if non-empty', () => {
    expect(extractErrorMessage('Something went wrong')).toBe('Something went wrong');
  });

  it('parses JSON string and extracts message', () => {
    const json = JSON.stringify({ message: 'Bad request' });
    expect(extractErrorMessage(json)).toBe('Bad request');
  });

  it('extracts message from object', () => {
    expect(extractErrorMessage({ error: 'Invalid token' })).toBe('Invalid token');
    expect(extractErrorMessage({ message: 'Not found' })).toBe('Not found');
  });

  it('extracts from nested data.errors array', () => {
    expect(extractErrorMessage({ errors: [{ message: 'First error' }] })).toBe('First error');
  });

  it('extracts from nested data object', () => {
    expect(extractErrorMessage({ data: { error_description: 'Deep error' } })).toBe('Deep error');
  });

  it('returns null if no suitable message found', () => {
    expect(extractErrorMessage({ foo: 123 })).toBeNull();
    expect(extractErrorMessage([])).toBeNull();
  });
});
