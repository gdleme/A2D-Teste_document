export function dateFormatted(date: Date) {
  return date.toLocaleDateString('pt-BR');
}

export function parseDate(date: string) {
  const newDate = new Date(date);
  newDate.setUTCHours(3, 0, 0, 0);

  return newDate;
}

export function dateFormattedForBackend(dateString: string): Date {
  const [day, month, year] = dateString.split('/');

  return new Date(`${month}/${day}/${year}`);
}

export function getDocumentTitle(url: string) {
  const match = url.match(/_(.*?)\.(pdf|jpg|png|csv)$/i);

  return match ? match[1] : null;
}

export function getDayRangeUTC(selectedDate: string) {
  const date = new Date(selectedDate);

  const startAt = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 0, 0, 0, 0)
  );

  const endAt = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 23, 59, 59, 999)
  );

  return { startAt, endAt };
}
