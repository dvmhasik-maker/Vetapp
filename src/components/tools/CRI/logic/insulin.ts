// DKA 인슐린 CRI (MSD Veterinary Manual 표)
import type { InsulinResult, Species } from '../types';
import { INSULIN } from '../data/drugs';
import { fmt } from './units';

export const calculateInsulin = (species: Species, weight: number, concUPerMl: number): InsulinResult | null => {
  if (weight <= 0 || concUPerMl <= 0) return null;
  const perKg = INSULIN.unitsPerKg[species];
  const units = perKg * weight;
  const uPerMl = units / INSULIN.diluentMl;
  const uPerKgH = (rate: number) => fmt((uPerMl * rate) / weight);

  return {
    units,
    insulinMl: units / concUPerMl,
    perKg,
    rows: INSULIN.rows.map(r => {
      const rate = Array.isArray(r.rate) ? `${r.rate[0]}–${r.rate[1]}` : `${r.rate}`;
      const u = Array.isArray(r.rate) ? `${uPerKgH(r.rate[0])}–${uPerKgH(r.rate[1])}` : uPerKgH(r.rate);
      return { bg: r.bg, rate, dextrose: r.dextrose, uPerKgH: u };
    }),
  };
};
