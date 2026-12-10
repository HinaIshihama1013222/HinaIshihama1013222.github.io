/** "2024-06" → "2024.06" */
export function formatYm(ym: string): string {
  return ym.replace('-', '.');
}

/** "2024-06" → "2024年6月"（読み上げ用の datetime はそのまま使う） */
export function formatYmJa(ym: string): string {
  const [y, m] = ym.split('-');
  return `${y}年${Number(m)}月`;
}

/** 新しい順に並べる */
export function byDateDesc<T extends { data: { date: string } }>(a: T, b: T): number {
  return b.data.date.localeCompare(a.data.date);
}

/** 本文やタグに残っている「要記入」を見つけたら true */
export function isTodo(value: string | undefined): boolean {
  return !value || value.includes('要記入');
}
