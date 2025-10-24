export function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function getLocalDateOnly(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function daysBetween(a: Date, b: Date): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((b.getTime() - a.getTime()) / msPerDay);
}

export function isDueSoon(dateStr: string): boolean {
  const inputDate = parseLocalDate(dateStr);
  const today = getLocalDateOnly(new Date());
  const diff = daysBetween(today, inputDate);
  return diff >= 0 && diff <= 2;
}

export function isOverdue(dateStr: string): boolean {
  const inputDate = parseLocalDate(dateStr);
  const today = getLocalDateOnly(new Date());
  return inputDate.getTime() < today.getTime();
}