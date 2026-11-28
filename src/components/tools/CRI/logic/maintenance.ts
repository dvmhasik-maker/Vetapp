import type { Species } from '../types';

/** 2024 AAHA/AAFP 유지 수액량: 개 132 × BW^0.75, 고양이 80 × BW^0.75 (mL/일) → mL/h, 소수 1자리 */
export const maintenanceRate = (species: Species, weight: number): string => {
  if (!(weight > 0)) return '';
  const daily = (species === 'dog' ? 132 : 80) * Math.pow(weight, 0.75);
  return (Math.round((daily / 24) * 10) / 10).toString();
};
