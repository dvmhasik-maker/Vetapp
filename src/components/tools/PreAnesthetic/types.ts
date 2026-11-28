export type Species = 'dog' | 'cat';
export type YesNo = '' | 'yes' | 'no';

export interface PaInput {
  // 환자 정보
  name: string;
  breed: string;
  species: Species;
  ageYears: string;
  ageMonths: string;
  weight: string;
  bcs: string;            // 1–9
  brachy: YesNo;          // 단두종
  // 시술
  emergency: YesNo;       // 응급 (ASA E)
  moribund: YesNo;        // 수술 없이 생존 불가 (ASA V)
  // 기저 질환
  cardiacType: '' | 'MMVD' | 'HCM' | 'DCM' | 'other';
  cardiacStage: '' | 'none' | 'B1' | 'B2' | 'C' | 'CHF';
  newMurmur: YesNo;
  respiratory: '' | 'none' | 'mild' | 'moderate' | 'severe';
  renal: '' | 'none' | '1' | '2' | '3' | '4';
  hepatic: '' | 'none' | 'mild' | 'moderate' | 'failure';
  diabetes: '' | 'none' | 'controlled' | 'unstable';
  endoOther: '' | 'none' | 'controlled' | 'uncontrolled';
  seizure: '' | 'none' | 'controlled' | 'uncontrolled';
  regurgitation: YesNo;
  volume: '' | 'none' | 'dehydration' | 'shock';
  pregnant: YesNo;
  // 혈액검사
  PCV: string;
  TP: string;
  Alb: string;
  BUN: string;
  Cre: string;
  Glu: string;
  ALT: string;
  K: string;
  Na: string;
  PLT: string;
  // 활력징후
  HR: string;
  RR: string;
  Temp: string;
  CRT: string;
  SBP: string;
}

export type AsaGrade = 1 | 2 | 3 | 4 | 5;

export interface AsaReason {
  text: string;
  grade: AsaGrade;
}

export interface AsaResult {
  grade: AsaGrade;
  emergency: boolean;
  reasons: AsaReason[];
}

export interface LabFinding {
  id: string;
  label: string;
  value: number;
  unit: string;
  range: [number, number];
  status: 'lo' | 'hi';
  concern?: string;       // 마취 관련 해석
}

export interface AdjustmentGroup {
  id: string;
  title: string;
  items: string[];
}

export interface RecommendedTest {
  test: string;
  reason: string;
}

export interface FastingPlan {
  category: string;
  water: string;
  food: string;
  feeding?: string;
  notes: string[];
}

export interface EmergencyDrugRow {
  drug: string;
  dose: string;
  amount: string;         // 계산된 mg/U/mEq
  volume: string;         // 계산된 주입량 숫자 (mL)
  concentration: string;
  indication: string;
  group: 'cpr' | 'reversal';
}

export interface PaResult {
  species: Species;
  name: string;
  breed: string;
  ageLabel: string;
  weight: number;
  tags: string[];         // 소아, 노령, 단두종, 응급 등
  asa: AsaResult;
  labs: LabFinding[];
  adjustments: AdjustmentGroup[];
  tests: RecommendedTest[];
  fasting: FastingPlan;
  drugs: EmergencyDrugRow[];
  defib: string[];
  date: string;
}
