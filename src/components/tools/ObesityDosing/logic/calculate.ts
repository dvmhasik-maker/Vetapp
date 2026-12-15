// 약물별 총 투여량 — BSA 약물과 보정 체중 약물을 분리해 계산
import type { DrugEntry, DrugResult, ObesityInput, ObesityResult, WeightResult } from '../types';
import { ATIPAMEZOLE_CONC_UG, DRUG_BY_ID } from '../data/drugs';
import { calculateWeight } from './weight';
import { fmt, fmtM2, num } from './format';

const toUg = (v: number, unit: 'mg' | 'µg') => (unit === 'mg' ? v * 1000 : v);

const calculateDrug = (e: DrugEntry, w: WeightResult, input: ObesityInput): DrugResult | null => {
  const dose = num(e.dose);
  if (dose <= 0) return null;
  const def = e.libId ? DRUG_BY_ID[e.libId] : null;
  const species = input.species;
  const pct = (num(e.pct) || 100) / 100;
  const massUnit: 'mg' | 'µg' = e.doseUnit.startsWith('µg') ? 'µg' : 'mg';
  const isBsa = e.basis === 'bsa';

  const factor = isBsa ? w.bsaIdeal : w.ideal;
  const actualFactor = isBsa ? w.bsaActual : w.actual;
  let amount = factor * dose * pct;
  let actualAmount = actualFactor * dose * pct;
  let alt: string | undefined;

  const pctText = pct !== 1 ? ` × ${Math.round(pct * 100)}%` : '';
  const doseText = `${fmt(dose)} ${e.doseUnit}${pctText}`;
  const factorText = isBsa ? `보정 BSA ${fmtM2(w.bsaIdeal)} m²` : `보정 체중 ${fmt(w.ideal)} kg`;

  // mg/m² 대신 mg/kg을 쓰는 경우 (소형견·고양이 독소루비신, 25 kg 미만 개 prednisolone)
  const altDef = def?.altMgKg?.[species];
  if (altDef && w.ideal < altDef.below) {
    alt = `${altDef.label} 적용 → ${altDef.dose} mg/kg × 보정 체중 ${fmt(w.ideal)} kg (BSA로 계산하면 ${fmt(amount)} ${massUnit})`;
    amount = w.ideal * altDef.dose * pct;
  }
  // 실제 체중 비교값에도 같은 규칙(기준 체중 미만이면 mg/kg)을 적용
  if (altDef && w.actual < altDef.below) actualAmount = w.actual * altDef.dose * pct;

  const concUg = e.conc ? toUg(num(e.conc), e.concUnit === 'mg/mL' ? 'mg' : 'µg') : 0;
  const ml = concUg > 0 ? toUg(amount, massUnit) / concUg : null;

  const warnings: string[] = [];
  const contra = def?.contraindicated?.[species];
  if (contra) warnings.push(contra);
  else if (def && !def.range[species]) warnings.push(`${species === 'dog' ? '개' : '고양이'} 용량이 정리되어 있지 않은 약물입니다.`);
  const lo = e.lo === '' ? NaN : parseFloat(e.lo);
  const hi = e.hi === '' ? NaN : parseFloat(e.hi);
  if ((!isNaN(lo) && dose < lo) || (!isNaN(hi) && dose > hi)) warnings.push('권장 범위를 벗어났습니다');

  let cumulative: string | undefined;
  const cumMax = def?.cumulativeMax?.[species];
  if (cumMax) {
    const maxMg = w.ideal * cumMax;
    const maxMl = concUg > 0 ? (maxMg * 1000) / concUg : null;
    const times = Math.floor(cumMax / (dose * pct) + 1e-9);
    cumulative = `누적 최대 ${cumMax} mg/kg × 보정 체중 = ${fmt(maxMg)} mg${maxMl !== null ? ` (${fmt(maxMl)} mL)` : ''} — 이 용량으로 최대 ${times}회`;
    if (dose * pct > cumMax) warnings.push('1회 용량이 누적 최대량을 넘습니다');
  }
  if (ml !== null && ml < 0.05) warnings.push('투여 부피가 매우 작습니다 — 희석 후 투여를 고려하세요');

  let reversal: string | undefined;
  if (def?.reversalFactor && !contra) {
    const atiUg = toUg(amount, massUnit) * def.reversalFactor;
    reversal = `길항: Atipamezole (5 mg/mL) ${fmt(atiUg / ATIPAMEZOLE_CONC_UG)} mL IM — 투여량의 ${def.reversalFactor}배(질량 기준)`;
  }

  return {
    key: e.key,
    libId: e.libId,
    name: e.name || '직접 입력 약물',
    basis: e.basis,
    cumulative,
    doseText,
    factorText,
    amount,
    massUnit,
    ml,
    actualAmount,
    overPct: amount > 0 ? ((actualAmount - amount) / amount) * 100 : 0,
    alt,
    reversal,
    note: def?.note?.[species],
    warnings,
  };
};

export const calculateObesity = (input: ObesityInput, drugs: DrugEntry[]): ObesityResult | null => {
  const weight = calculateWeight(input);
  if (!weight) return null;
  const results = drugs.map(d => calculateDrug(d, weight, input)).filter((r): r is DrugResult => r !== null);
  return { weight, drugs: results };
};
