// 약물 입력 줄 생성·종 변경 처리
import type { DrugEntry, Species } from '../types';
import { DRUG_BY_ID } from '../data/drugs';

let seq = 0;
const nextKey = () => `d${Date.now().toString(36)}${(seq++).toString(36)}`;

export const libraryEntry = (libId: string, species: Species): DrugEntry => {
  const d = DRUG_BY_ID[libId];
  const r = d.range[species];
  return {
    key: nextKey(),
    libId,
    name: d.name,
    conc: String(d.conc),
    concUnit: d.concUnit,
    doseUnit: d.doseUnit,
    dose: String(r.def),
    lo: String(r.lo),
    hi: String(r.hi),
  };
};

export const customEntry = (): DrugEntry => ({
  key: nextKey(),
  libId: null,
  name: '',
  conc: '',
  concUnit: 'mg/mL',
  doseUnit: 'mg/kg/h',
  dose: '',
  lo: '',
  hi: '',
});

/** 종이 바뀌면 목록 약물의 기본 용량·권장 범위를 해당 종 값으로 교체 (농도는 유지) */
export const applySpecies = (entries: DrugEntry[], species: Species): DrugEntry[] =>
  entries.map(e => {
    if (!e.libId) return e;
    const r = DRUG_BY_ID[e.libId].range[species];
    return { ...e, dose: String(r.def), lo: String(r.lo), hi: String(r.hi) };
  });
