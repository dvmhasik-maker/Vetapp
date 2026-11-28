// 환자 기본 해석: 숫자 변환, 나이, 소아·노령 판정
import type { PaInput } from '../types';

export const num = (v: string | undefined): number => {
  const n = parseFloat(v ?? '');
  return isNaN(n) ? 0 : n;
};

export const ageInMonths = (input: PaInput) => num(input.ageYears) * 12 + num(input.ageMonths);

/** AAHA 2020 금식표의 소아 기준: 8주 미만 또는 2 kg 미만 */
export const isPediatric = (input: PaInput) => {
  const months = ageInMonths(input);
  const weight = num(input.weight);
  return (months > 0 && months < 2) || (weight > 0 && weight < 2);
};

/** 노령 기준 (관례값): 개 8세, 고양이 10세 이상 */
export const GERIATRIC_YEARS = { dog: 8, cat: 10 };
export const isGeriatric = (input: PaInput) => ageInMonths(input) >= GERIATRIC_YEARS[input.species] * 12;

export const ageLabel = (input: PaInput) => {
  const y = num(input.ageYears);
  const m = num(input.ageMonths);
  if (!y && !m) return '-';
  return [y ? `${y}세` : '', m ? `${m}개월` : ''].filter(Boolean).join(' ');
};
