export function formatRupiah(amount: number): string {
  const formatted = new Intl.NumberFormat('id-ID').format(Math.max(0, Math.round(amount)));
  return `Rp ${formatted}`;
}

export function formatCompactK(amount: number): string {
  if (amount >= 1000 && amount % 1000 === 0) {
    return `${amount / 1000}K`;
  }
  return formatRupiah(amount);
}
