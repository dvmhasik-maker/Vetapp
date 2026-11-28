// 체중별 응급약 용량 — RECOVER 2024 CPR 가이드라인 기반 (MSD Veterinary Manual 표)
import type { EmergencyDrugRow, Species } from '../types';

interface DrugDef {
  drug: string;
  dosePerKg: number;
  unit: 'mg' | 'U' | 'mEq';
  concPerMl: number;      // 1 mL당 함량
  concLabel: string;
  indication: string;
  group: 'cpr' | 'reversal';
  species?: Species;
}

const DRUGS: DrugDef[] = [
  { drug: 'Epinephrine (저용량)', dosePerKg: 0.01, unit: 'mg', concPerMl: 1, concLabel: '1 mg/mL (1:1,000)', indication: '무수축·PEA — CPR 초기 3–5분마다(2주기마다). 기관 내 투여 시 2배', group: 'cpr' },
  { drug: 'Vasopressin', dosePerKg: 0.8, unit: 'U', concPerMl: 20, concLabel: '20 U/mL', indication: '무수축·PEA에서 epinephrine 대체, 2주기마다', group: 'cpr' },
  { drug: 'Atropine', dosePerKg: 0.05, unit: 'mg', concPerMl: 0.5, concLabel: '0.5 mg/mL', indication: '동서맥·미주신경 긴장으로 인한 정지 — CPR 초기 1회만', group: 'cpr' },
  { drug: 'Lidocaine', dosePerKg: 2, unit: 'mg', concPerMl: 20, concLabel: '20 mg/mL (2%)', indication: '제세동 2회 이상에 불응하는 무맥성 VT·VF', group: 'cpr', species: 'dog' },
  { drug: 'Amiodarone', dosePerKg: 5, unit: 'mg', concPerMl: 50, concLabel: '50 mg/mL', indication: '제세동 2회 이상에 불응하는 무맥성 VT·VF', group: 'cpr', species: 'cat' },
  { drug: 'Esmolol (부하)', dosePerKg: 0.5, unit: 'mg', concPerMl: 10, concLabel: '10 mg/mL', indication: '불응성 VT·VF — 10분에 걸쳐 투여 후 50 µg/kg/min CRI', group: 'cpr' },
  { drug: 'Sodium bicarbonate', dosePerKg: 1, unit: 'mEq', concPerMl: 1, concLabel: '1 mEq/mL', indication: 'CPR 15분 이상 또는 심한 산혈증(pH < 7.0), 고칼륨혈증 — 충분한 환기 필수', group: 'cpr' },
  { drug: 'Naloxone', dosePerKg: 0.04, unit: 'mg', concPerMl: 0.4, concLabel: '0.4 mg/mL', indication: '오피오이드 길항', group: 'reversal' },
  { drug: 'Flumazenil', dosePerKg: 0.01, unit: 'mg', concPerMl: 0.1, concLabel: '0.1 mg/mL', indication: '벤조디아제핀 길항', group: 'reversal' },
  { drug: 'Atipamezole', dosePerKg: 0.1, unit: 'mg', concPerMl: 5, concLabel: '5 mg/mL', indication: 'dexmedetomidine·medetomidine 길항 (또는 투여량과 같은 부피)', group: 'reversal' },
];

const fmt = (n: number) => (n >= 10 ? n.toFixed(1) : n >= 1 ? n.toFixed(2) : n.toFixed(3)).replace(/\.?0+$/, '');

export const emergencyDrugs = (species: Species, weight: number): EmergencyDrugRow[] =>
  DRUGS.filter(d => !d.species || d.species === species).map(d => {
    const amount = d.dosePerKg * weight;
    return {
      drug: d.drug,
      dose: `${d.dosePerKg} ${d.unit}/kg`,
      amount: weight > 0 ? `${fmt(amount)} ${d.unit}` : '-',
      volume: weight > 0 ? `${fmt(amount / d.concPerMl)} mL` : '-',
      concentration: d.concLabel,
      indication: d.indication,
      group: d.group,
    };
  });

/** 제세동 에너지 (외부) */
export const defibrillation = (weight: number): string[] => {
  if (weight <= 0) return [];
  const r = (a: number, b: number) => `${Math.round(a * weight)}–${Math.round(b * weight)} J`;
  return [
    `외부 단상(monophasic) 4–6 J/kg → ${r(4, 6)}`,
    `외부 이상(biphasic) 2–4 J/kg → ${r(2, 4)}`,
    '1회 제세동 후 CPR 1주기(2분) 시행, 여전히 제세동 리듬이면 에너지를 1회 2배로 올림',
  ];
};
