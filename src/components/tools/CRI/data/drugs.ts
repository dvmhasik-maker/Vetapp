// CRI 약물 목록 — 농도는 흔한 시판 제제 기준(화면에서 변경 가능)
import type { DrugDef } from '../types';

const SRC_TLK = '기존 VetApp 수액 계산기 TLK 기준값';
const SRC_WSAVA = 'WSAVA 2022 Pain Guidelines 프로토콜 (Monteiro et al., JSAP 2023)';
const SRC_MSD = 'MSD Veterinary Manual — Assessment of Resuscitation Efforts';

export const DRUGS: DrugDef[] = [
  {
    id: 'tramadol', name: 'Tramadol', group: 'TLK', conc: 50, concUnit: 'mg/mL', doseUnit: 'mg/kg/h', step: 0.01,
    range: { dog: { lo: 0.05, hi: 0.2, def: 0.1 }, cat: { lo: 0.05, hi: 0.2, def: 0.1 } },
    loading: { unit: 'mg/kg', dog: [2, 4], cat: [2, 4] },
    source: SRC_TLK,
  },
  {
    id: 'lidocaine', name: 'Lidocaine', group: 'TLK', conc: 20, concUnit: 'mg/mL', doseUnit: 'mg/kg/h', step: 0.05,
    range: { dog: { lo: 1.5, hi: 6, def: 3 }, cat: { lo: 0, hi: 1.2, def: 0 } },
    loading: { unit: 'mg/kg', dog: [1, 2], cat: [0.25, 0.5] },
    note: { cat: '고양이는 lidocaine의 심혈관 부작용에 민감 — 기본값 0, 사용 시 신중히' },
    source: SRC_TLK,
  },
  {
    id: 'ketamine', name: 'Ketamine', group: 'TLK', conc: 50, concUnit: 'mg/mL', doseUnit: 'mg/kg/h', step: 0.05,
    range: { dog: { lo: 0.3, hi: 1.2, def: 0.6 }, cat: { lo: 0.3, hi: 0.9, def: 0.3 } },
    loading: { unit: 'mg/kg', dog: [0.25, 0.5], cat: [0.3, 0.5] },
    source: SRC_TLK,
  },
  {
    id: 'fentanyl', name: 'Fentanyl', group: '진통', conc: 50, concUnit: 'µg/mL', doseUnit: 'µg/kg/h', step: 0.5,
    range: { dog: { lo: 1, hi: 10, def: 3 }, cat: { lo: 1, hi: 10, def: 3 } },
    loading: { unit: 'µg/kg', dog: [5, 5], cat: [5, 5] },
    note: { dog: '수술 중 5–10, 수술 후 1–3 µg/kg/h', cat: '수술 중 5–10, 수술 후 1–3 µg/kg/h' },
    source: SRC_WSAVA,
  },
  {
    id: 'dopamine', name: 'Dopamine', group: '승압 · 강심', conc: 40, concUnit: 'mg/mL', doseUnit: 'µg/kg/min', step: 0.5,
    range: { dog: { lo: 2, hi: 15, def: 5 }, cat: { lo: 2, hi: 15, def: 5 } },
    pressor: true, source: SRC_MSD,
  },
  {
    id: 'dobutamine', name: 'Dobutamine', group: '승압 · 강심', conc: 12.5, concUnit: 'mg/mL', doseUnit: 'µg/kg/min', step: 0.5,
    range: { dog: { lo: 2, hi: 10, def: 5 }, cat: { lo: 2, hi: 10, def: 5 } },
    note: { dog: '심근 수축력 저하 시', cat: '심근 수축력 저하 시' },
    pressor: true, source: SRC_MSD,
  },
  {
    id: 'norepinephrine', name: 'Norepinephrine', group: '승압 · 강심', conc: 1, concUnit: 'mg/mL', doseUnit: 'µg/kg/min', step: 0.05,
    range: { dog: { lo: 0.05, hi: 2, def: 0.1 }, cat: { lo: 0.05, hi: 2, def: 0.1 } },
    pressor: true, source: SRC_MSD,
  },
];

export const DRUG_BY_ID = Object.fromEntries(DRUGS.map(d => [d.id, d])) as Record<string, DrugDef>;
export const TLK_IDS = ['tramadol', 'lidocaine', 'ketamine'];

/** DKA 인슐린 CRI — MSD Veterinary Manual 표 */
export const INSULIN = {
  unitsPerKg: { dog: 2.2, cat: 1.1 },
  diluentMl: 250,
  rows: [
    { bg: '> 350', rate: 10, dextrose: '0%' },
    { bg: '> 250–350', rate: 7, dextrose: '0%' },
    { bg: '> 150–250', rate: 5, dextrose: '2.5%' },
    { bg: '> 100–150', rate: [3, 5] as [number, number], dextrose: '5%' },
  ],
  stopRow: { bg: '≤ 100', text: '인슐린 CRI 중단, 5% 덱스트로스 수액 5 mL/h 유지' },
  source: 'MSD Veterinary Manual — Regular Insulin CRI for DKA in Dogs and Cats',
};
