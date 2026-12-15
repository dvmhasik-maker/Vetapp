export const num = (v: string | undefined) => {
  const n = parseFloat(v ?? '');
  return isNaN(n) ? 0 : n;
};

/** 유효숫자 위주 표시 — 끝자리 0 제거 */
export const fmt = (n: number) => {
  if (!isFinite(n)) return '-';
  const a = Math.abs(n);
  const s = a >= 100 ? n.toFixed(0) : a >= 10 ? n.toFixed(1) : a >= 1 ? n.toFixed(2) : n.toFixed(3);
  return s.includes('.') ? s.replace(/\.?0+$/, '') : s;
};

/** m²는 소수 셋째 자리 고정 */
export const fmtM2 = (n: number) => (n > 0 ? n.toFixed(3) : '-');
