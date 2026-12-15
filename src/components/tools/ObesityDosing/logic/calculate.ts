// 약물별 총 투여량 — BSA 약물과 보정 체중 약물을 분리해 계산
import type { DrugEntry, DrugResult, ObesityInput, ObesityResult, WeightResult } from '../types';
import { ATIPAMEZOLE_CONC_UG } from '../data/drugs';
import { getDrug } from '../data/drugs.en';
import type { Lang } from '../../../../i18n/lang';
import type { ObesityText } from '../i18n';
import { calculateWeight } from './weight';
import { fmt, fmtM2, num } from './format';

const toUg = (v: number, unit: 'mg' | 'µg') => (unit === 'mg' ? v * 1000 : v);

type C = ObesityText['calc'];

const calculateDrug = (e: DrugEntry, w: WeightResult, input: ObesityInput, lang: Lang, c: C): DrugResult | null => {
  const dose = num(e.dose);
  if (dose <= 0) return null;
  const def = e.libId ? getDrug(e.libId, lang) : null;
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
  const factorText = isBsa ? c.factorBsa(fmtM2(w.bsaIdeal)) : c.factorKg(fmt(w.ideal));

  // mg/m² 대신 mg/kg을 쓰는 경우 (소형견·고양이 독소루비신, 25 kg 미만 개 prednisolone)
  const altDef = def?.altMgKg?.[species];
  if (altDef && w.ideal < altDef.below) {
    alt = c.alt(altDef.label, altDef.dose, fmt(w.ideal), `${fmt(amount)} ${massUnit}`);
    amount = w.ideal * altDef.dose * pct;
  }
  // 실제 체중 비교값에도 같은 규칙(기준 체중 미만이면 mg/kg)을 적용
  if (altDef && w.actual < altDef.below) actualAmount = w.actual * altDef.dose * pct;

  const concUg = e.conc ? toUg(num(e.conc), e.concUnit === 'mg/mL' ? 'mg' : 'µg') : 0;
  const ml = concUg > 0 ? toUg(amount, massUnit) / concUg : null;

  const warnings: string[] = [];
  const contra = def?.contraindicated?.[species];
  if (contra) warnings.push(contra);
  else if (def && !def.range[species]) warnings.push(c.noSpecies(species));
  const lo = e.lo === '' ? NaN : parseFloat(e.lo);
  const hi = e.hi === '' ? NaN : parseFloat(e.hi);
  if ((!isNaN(lo) && dose < lo) || (!isNaN(hi) && dose > hi)) warnings.push(c.outOfRange);

  let cumulative: string | undefined;
  const cumMax = def?.cumulativeMax?.[species];
  if (cumMax) {
    const maxMg = w.ideal * cumMax;
    const maxMl = concUg > 0 ? (maxMg * 1000) / concUg : null;
    const times = Math.floor(cumMax / (dose * pct) + 1e-9);
    cumulative = c.cumulative(cumMax, fmt(maxMg), maxMl !== null ? fmt(maxMl) : null, times);
    if (dose * pct > cumMax) warnings.push(c.overCumulative);
  }
  if (ml !== null && ml < 0.05) warnings.push(c.tinyVolume);

  let reversal: string | undefined;
  if (def?.reversalFactor && !contra) {
    const atiUg = toUg(amount, massUnit) * def.reversalFactor;
    reversal = c.reversal(fmt(atiUg / ATIPAMEZOLE_CONC_UG), def.reversalFactor);
  }

  return {
    key: e.key,
    libId: e.libId,
    name: def?.name ?? (e.name || c.customName),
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

export const calculateObesity = (input: ObesityInput, drugs: DrugEntry[], lang: Lang, t: ObesityText): ObesityResult | null => {
  const weight = calculateWeight(input, t.weightWarn);
  if (!weight) return null;
  const results = drugs.map(d => calculateDrug(d, weight, input, lang, t.calc)).filter((r): r is DrugResult => r !== null);
  return { weight, drugs: results };
};
