export function formatVnd(value: string | number | bigint): string {
  try {
    const normalized = typeof value === 'string' ? value.trim() : value;
    if (normalized === '') return '0 ₫';
    const amount =
      typeof normalized === 'bigint'
        ? normalized
        : BigInt(Math.trunc(Number(normalized)));
    return `${amount.toLocaleString('vi-VN')} ₫`;
  } catch {
    return `${value} ₫`;
  }
}

export function formatDateTime(iso: string | Date): string {
  const date = typeof iso === 'string' ? new Date(iso) : iso;
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('vi-VN');
}
