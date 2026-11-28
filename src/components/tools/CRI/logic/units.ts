// 용량·농도 단위 변환 — 내부 계산은 질량은 µg, 인슐린은 U 기준
import type { ConcUnit, DoseUnit } from '../types';

export const num = (v: string | undefined) => {
  const n = parseFloat(v ?? '');
  return isNaN(n) ? 0 : n;
};

/** 용량 → 시간당 kg당 양 (µg/kg/h 또는 U/kg/h) */
export const perKgPerHour = (dose: number, unit: DoseUnit) => {
  switch (unit) {
    case 'µg/kg/min': return dose * 60;
    case 'µg/kg/h': return dose;
    case 'mg/kg/h': return dose * 1000;
    case 'U/kg/h': return dose;
  }
};

/** 농도 → mL당 µg 또는 U */
export const concPerMl = (conc: number, unit: ConcUnit) => (unit === 'mg/mL' ? conc * 1000 : conc);

export const isUnitBased = (u: DoseUnit | ConcUnit) => u.startsWith('U');

/** 질량 단위 표시: 1000 µg 이상이면 mg */
export const fmtAmount = (amount: number, unitBased: boolean) => {
  if (unitBased) return `${fmt(amount)} U`;
  return amount >= 1000 ? `${fmt(amount / 1000)} mg` : `${fmt(amount)} µg`;
};

export const fmtConc = (perMl: number, unitBased: boolean) => {
  if (unitBased) return `${fmt(perMl)} U/mL`;
  return perMl >= 1000 ? `${fmt(perMl / 1000)} mg/mL` : `${fmt(perMl)} µg/mL`;
};

/** 같은 용량을 다른 단위로 환산한 표기 */
export const altDose = (dose: number, unit: DoseUnit) => {
  switch (unit) {
    case 'µg/kg/min': return `= ${fmt((dose * 60) / 1000)} mg/kg/h`;
    case 'mg/kg/h': return `= ${fmt((dose * 1000) / 60)} µg/kg/min`;
    case 'µg/kg/h': return `= ${fmt(dose / 60)} µg/kg/min`;
    case 'U/kg/h': return '';
  }
};

export const fmt = (n: number) => {
  if (!isFinite(n)) return '-';
  const a = Math.abs(n);
  const s = a >= 100 ? n.toFixed(0) : a >= 10 ? n.toFixed(1) : a >= 1 ? n.toFixed(2) : n.toFixed(3);
  return s.includes('.') ? s.replace(/\.?0+$/, '') : s;
};
