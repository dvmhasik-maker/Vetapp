// 약물 입력 줄 생성·종 변경 처리
import type { Basis, DrugEntry, Species } from '../types';
import { DRUG_BY_ID } from '../data/drugs';

let seq = 0;
const nextKey = () => `o${Date.now().toString(36)}${(seq++).toString(36)}`;

export const libraryEntry = (libId: string, species: Species): DrugEntry => {
  const d = DRUG_BY_ID[libId];
  const r = d.range[species] ?? d.range.dog ?? d.range.cat!;
  return {
    key: nextKey(),
    libId,
    name: d.name,
    basis: d.basis,
    doseUnit: d.doseUnit,
    dose: String(r.def),
    conc: d.conc !== undefined ? String(d.conc) : '',
    concUnit: d.concUnit,
    pct: '100',
    lo: String(r.lo),
    hi: String(r.hi),
  };
};

export const customEntry = (basis: Basis): DrugEntry => ({
  key: nextKey(),
  libId: null,
  name: '',
  basis,
  doseUnit: basis === 'bsa' ? 'mg/m²' : 'mg/kg',
  dose: '',
  conc: '',
  concUnit: 'mg/mL',
  pct: '100',
  lo: '',
  hi: '',
});

/** 종이 바뀌면 목록 약물의 기본 용량·범위를 해당 종 값으로 교체 (농도는 유지). 해당 종 용량이 없으면 그대로 두고 결과에서 경고 */
export const applySpecies = (entries: DrugEntry[], species: Species): DrugEntry[] =>
  entries.map(e => {
    if (!e.libId) return e;
    const r = DRUG_BY_ID[e.libId].range[species];
    return r ? { ...e, dose: String(r.def), lo: String(r.lo), hi: String(r.hi) } : e;
  });
