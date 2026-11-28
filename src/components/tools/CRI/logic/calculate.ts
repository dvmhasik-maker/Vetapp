// CRI 계산 — 수액 백 첨가 / 시린지 펌프
import type { CriInput, CriResult, DrugEntry, DrugResult } from '../types';
import { DRUG_BY_ID } from '../data/drugs';
import { altDose, concPerMl, fmt, fmtAmount, fmtConc, isUnitBased, num, perKgPerHour } from './units';

const calcDrug = (e: DrugEntry, input: CriInput, durationH: number, containerMl: number): DrugResult => {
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
  if (dose > 0 && lo !== null && dose < lo) warnings.push(`권장 범위(${e.lo}–${e.hi || '?'} ${e.doseUnit})보다 낮음`);
  if (dose > 0 && hi !== null && dose > hi) warnings.push(`권장 범위(${e.lo || '?'}–${e.hi} ${e.doseUnit})보다 높음`);
  if (conc <= 0) warnings.push('원액 농도를 입력하세요');

  const lib = e.libId ? DRUG_BY_ID[e.libId] : null;
  if (lib?.pressor && input.method === 'bag') {
    warnings.push('승압·강심제는 수액 속도와 분리된 별도 라인(시린지 펌프)으로 주입 권장');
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
    name: e.name || '이름 없음',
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

export const calculateCri = (input: CriInput): CriResult | null => {
  const weight = num(input.weight);
  if (weight <= 0 || input.method === 'insulin') return null;

  const containerMl = num(input.method === 'bag' ? input.bagVolume : input.syringeVolume);
  const rateMlH = num(input.method === 'bag' ? input.fluidRate : input.pumpRate);
  if (containerMl <= 0 || rateMlH <= 0) return null;

  const durationH = containerMl / rateMlH;
  const drugs = input.drugs.map(e => calcDrug(e, input, durationH, containerMl));
  const totalDrugMl = drugs.reduce((s, d) => s + d.drugMl, 0);
  const warnings: string[] = [];

  if (totalDrugMl > containerMl) {
    warnings.push(`약물 원액 합계(${fmt(totalDrugMl)} mL)가 ${input.method === 'bag' ? '백' : '시린지'} 용량보다 큽니다 — 속도·용량을 조정하세요`);
  } else if (input.method === 'bag' && totalDrugMl > containerMl * 0.05) {
    warnings.push(`약물 원액이 백 용량의 5%를 넘습니다(${fmt(totalDrugMl)} mL) — 정확도를 위해 같은 양의 수액을 먼저 빼고 넣으세요`);
  }
  if (durationH > 24) warnings.push(`소진까지 ${fmt(durationH)}시간 — 약물 안정성을 위해 24시간 이내 교체 권장`);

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
