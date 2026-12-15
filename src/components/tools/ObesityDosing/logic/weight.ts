// 보정 체중(이상체중)과 보정 BSA 계산
import type { ObesityInput, Species, WeightResult } from '../types';
import { fmt, num } from './format';

/** BSA 상수 K — BSA(m²) = K × 체중(g)^(2/3) × 10⁻⁴ */
export const BSA_K: Record<Species, number> = { dog: 10.1, cat: 10.0 };

export const bsa = (species: Species, kg: number) => (kg > 0 ? (BSA_K[species] * Math.pow(kg * 1000, 2 / 3)) / 1e4 : 0);

/** BCS(9점) 5 초과 1점당 약 10% 초과체중 */
export const idealFromBcs = (kg: number, bcs: number) => (bcs > 5 ? (kg * 100) / (100 + (bcs - 5) * 10) : kg);

export const calculateWeight = (input: ObesityInput): WeightResult | null => {
  const actual = num(input.weight);
  if (actual <= 0 || input.bcs === null) return null;

  const manual = num(input.manualIdeal);
  const ideal = manual > 0 ? manual : idealFromBcs(actual, input.bcs);
  const idealSource = manual > 0 ? 'manual' : input.bcs > 5 ? 'bcs' : 'none';
  const bsaActual = bsa(input.species, actual);
  const bsaIdeal = bsa(input.species, ideal);

  const warnings: string[] = [];
  if (manual > 0 && manual > actual) warnings.push('직접 입력한 이상체중이 현재 체중보다 큽니다. 값을 확인하세요.');
  if (manual <= 0 && input.bcs === 9) warnings.push('BCS 9는 초과체중이 40%를 넘을 수 있어 이상체중이 실제보다 크게 추정될 수 있습니다. 과거 적정 체중을 알면 직접 입력하세요.');
  if (manual <= 0 && input.bcs < 5) warnings.push(`BCS ${input.bcs}(저체중)는 보정하지 않고 실제 체중을 그대로 사용합니다.`);
  if (input.species === 'dog' && ideal > 0 && ideal < 15) warnings.push(`보정 체중 ${fmt(ideal)} kg — 소형견은 BSA 용량이 상대적으로 과량이 되기 쉽습니다.`);

  return {
    actual,
    ideal,
    idealSource,
    excessPct: ideal > 0 ? ((actual - ideal) / ideal) * 100 : 0,
    bsaActual,
    bsaIdeal,
    bsaDiffPct: bsaIdeal > 0 ? ((bsaActual - bsaIdeal) / bsaIdeal) * 100 : 0,
    warnings,
  };
};
