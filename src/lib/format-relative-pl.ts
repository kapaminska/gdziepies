/**
 * Relative time labels aligned with Figma Make mock copy (e.g. "2 godz. temu").
 */
export function formatRelativePl(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return 'Niedawno';
  }

  const diffMs = Date.now() - date.getTime();
  if (diffMs < 0) {
    return 'Przed chwilą';
  }

  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) {
    return 'Przed chwilą';
  }
  if (minutes < 60) {
    return `${minutes} min. temu`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} godz. temu`;
  }

  const days = Math.floor(hours / 24);
  if (days < 7) {
    return `${days} dn. temu`;
  }

  const weeks = Math.floor(days / 7);
  return `${weeks} tyg. temu`;
}