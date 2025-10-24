import { isDueSoon, isOverdue } from './utils/dateUtils';

function formatDate(date: Date): string {
  return date.toLocaleDateString('sv-SE'); // yyyy-mm-dd
}

describe('isDueSoon', () => {
  it('returns true if the date is today', () => {
    const today = new Date();
    expect(isDueSoon(formatDate(today))).toBe(true);
  });

  it('returns true if the date is tomorrow', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(isDueSoon(formatDate(tomorrow))).toBe(true);
  });

  it('returns true if the date is in 2 days', () => {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    expect(isDueSoon(formatDate(date))).toBe(true);
  });

  it('returns false if the date is in 3 or more days', () => {
    const future = new Date();
    future.setDate(future.getDate() + 3);
    expect(isDueSoon(formatDate(future))).toBe(false);
  });

  it('returns false if the date is in the past', () => {
    const past = new Date();
    past.setDate(past.getDate() - 1);
    expect(isDueSoon(formatDate(past))).toBe(false);
  });
});

describe('isOverdue', () => {
  it('returns true if the date is before today', () => {
    const past = new Date();
    past.setDate(past.getDate() - 1);
    expect(isOverdue(formatDate(past))).toBe(true);
  });

  it('returns false if the date is today', () => {
    const today = new Date();
    expect(isOverdue(formatDate(today))).toBe(false);
  });

  it('returns false if the date is in the future', () => {
    const future = new Date();
    future.setDate(future.getDate() + 1);
    expect(isOverdue(formatDate(future))).toBe(false);
  });
});
