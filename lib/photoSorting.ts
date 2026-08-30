export function comparePhotoDisplayDateDescending(a: { date: string }, b: { date: string }) {
  if (!a.date && !b.date) return 0;
  if (!a.date) return 1;
  if (!b.date) return -1;
  return b.date.localeCompare(a.date);
}
