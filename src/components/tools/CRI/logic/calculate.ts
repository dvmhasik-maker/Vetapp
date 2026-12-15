// CRI 계산 — 수액 백 첨가 / 시린지 펌프
import type { CriInput, CriResult, DrugEntry, DrugResult } from '../types';
import { DRUG_BY_ID } from '../data/drugs';
import type { CriText } from '../i18n';
import { altDose, concPerMl, fmt, fmtAmount, fmtConc, isUnitBased, num, perKgPerHour } from './units';

type W = CriText['w'];

const calcDrug = (e: DrugEntry, input: CriInput, durationH: number, containerMl: number, w: W): DrugResult => {
  const weight = num(input.weight);
  const dose = num(e.dose);
  const conc = num(e.conc);
  const unitBased = isUnitBased(e.doseUnit);
  const hourly = perKgPerHour(dose, e.doseUnit) * weight;          // µg/h 또는 U/h
  const cPerMl = concPerMl(conc, e.concUnit);
  const total = hourly * durationH;
  const drugMl = cPerMl > 0 ? total / cPerMl : 0;
  const warnings: string[] = [];

  const lo = e.lo === '' ? null : num(e.lo);
  const hi = e.hi === '' ? null : num(e.hi);
  if (dose > 0 && lo !== null && dose < lo) warnings.push(w.low(e.lo, e.hi, e.doseUnit));
  if (dose > 0 && hi !== null && dose > hi) warnings.push(w.high(e.lo, e.hi, e.doseUnit));
  if (conc <= 0) warnings.push(w.noConc);

  const lib = e.libId ? DRUG_BY_ID[e.libId] : null;
  if (lib?.pressor && input.method === 'bag') {
    warnings.push(w.pressorBag);
  }

  let loading: string[] | undefined;
  const ld = lib?.loading?.[input.species];
  if (lib?.loading && ld && cPerMl > 0) {
    const toAmount = (perKg: number) => (lib.loading!.unit === 'mg/kg' ? perKg * 1000 : perKg) * weight;
    const vals = ld[0] === ld[1] ? [ld[0]] : ld;
    loading = vals.map(v => `${v} ${lib.loading!.unit} → ${fmtAmount(toAmount(v), false)} = ${fmt(toAmount(v) / cPerMl)} mL`);
  }

  return {
    key: e.key,
    libId: e.libId,
    name: e.name || w.unnamed,
    dose,
    doseUnit: e.doseUnit,
    altDose: altDose(dose, e.doseUnit),
    totalAmount: fmtAmount(total, unitBased),
    drugMl,
    finalConc: containerMl > 0 ? fmtConc(total / containerMl, unitBased) : '-',
    neatRate: cPerMl > 0 ? `${fmt(hourly / cPerMl)} mL/h` : '-',
    loading,
    warnings,
    note: lib?.note?.[input.species],
  };
};

export const calculateCri = (input: CriInput, w: W): CriResult | null => {
  const weight = num(input.weight);
  if (weight <= 0 || input.method === 'insulin') return null;

  const containerMl = num(input.method === 'bag' ? input.bagVolume : input.syringeVolume);
  const rateMlH = num(input.method === 'bag' ? input.fluidRate : input.pumpRate);
  if (containerMl <= 0 || rateMlH <= 0) return null;

  const durationH = containerMl / rateMlH;
  const drugs = input.drugs.map(e => calcDrug(e, input, durationH, containerMl, w));
  const totalDrugMl = drugs.reduce((s, d) => s + d.drugMl, 0);
  const warnings: string[] = [];

  if (totalDrugMl > containerMl) {
    warnings.push(w.overContainer(fmt(totalDrugMl), input.method === 'bag'));
  } else if (input.method === 'bag' && totalDrugMl > containerMl * 0.05) {
    warnings.push(w.over5pct(fmt(totalDrugMl)));
  }
  if (durationH > 24) warnings.push(w.over24h(fmt(durationH)));

  return {
    method: input.method,
    durationH,
    containerMl,
    rateMlH,
    drugs,
    diluentMl: Math.max(0, containerMl - totalDrugMl),
    warnings,
  };
};
