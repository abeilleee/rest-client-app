import { getFormatedDate } from '@/utils/dateFormate';

describe('getFormatedDate', () => {
  it('formats date correctly for en-US locale', () => {
    const dateString = '2025-09-19T12:34:56Z';
    const formatted = getFormatedDate(dateString, 'en-US');

    expect(formatted).toMatch(/\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}:\d{2}/);
  });

  it('formats date correctly for fr-FR locale', () => {
    const dateString = '2025-09-19T12:34:56Z';
    const formatted = getFormatedDate(dateString, 'fr-FR');

    expect(formatted).toMatch(/\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}/);
  });
});
