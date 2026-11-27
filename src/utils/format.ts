const dateFormatter = new Intl.DateTimeFormat('pt-BR');
const dateTimeFormatter = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeStyle: 'medium',
});

function toValidDate(value: string | Date): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Formata datas `YYYY-MM-DD` ou ISO. Datas só-dia são lidas como locais para não "voltar" um dia. */
export function formatDate(value: string): string {
  if (!value) return '';
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const date = dateOnly
    ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
    : toValidDate(value);
  return date ? dateFormatter.format(date) : value;
}

export function formatDateTime(value: string | Date): string {
  const date = toValidDate(value);
  return date ? dateTimeFormatter.format(date) : '';
}

export function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max)}...mais` : text;
}

/** "a, b, ,c" -> ["a", "b", "c"] */
export function splitList(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function joinList(items: string[]): string {
  return items.join(', ');
}
