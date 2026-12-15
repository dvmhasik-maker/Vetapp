export type Species = 'dog' | 'cat';

/**
 * 용량 기준 — 두 개념을 섞지 않도록 타입으로 구분
 * - bsa: 보정 BSA(이상체중으로 계산한 m²) × mg/m² 용량
 * - kg : 보정 체중(이상체중 kg) × mg/kg 용량
 */
export type Basis = 'bsa' | 'kg';
export type BsaDoseUnit = 'mg/m²' | 'µg/m²';
export type KgDoseUnit = 'mg/kg' | 'µg/kg';
export type DoseUnit = BsaDoseUnit | KgDoseUnit;
export type ConcUnit = 'mg/mL' | 'µg/mL';

export interface DoseRange {
  lo: number;
  hi: number;
  def: number;
}

/** 약물 목록 항목 */
export interface DrugDef {
  id: string;
  name: string;
  basis: Basis;
  group: string;
  doseUnit: DoseUnit;
  conc?: number;               // 없으면 경구 정제·캡슐 (부피 계산 생략)
  concUnit: ConcUnit;
  step: number;
  /** 종별 용량 — 키가 없는 종에는 목록에 표시하지 않음 */
  range: Partial<Record<Species, DoseRange>>;
  /** 반복 투여 시 누적 최대량 (mg/kg) — 예: lidocaine IV 볼루스 */
  cumulativeMax?: Partial<Record<Species, number>>;
  /** 감량(%) 선택 표시 — 항암제 */
  reducible?: boolean;
  /** 이상체중이 기준 미만이면 mg/m² 대신 mg/kg 사용 (예: 소형견 독소루비신) */
  altMgKg?: Partial<Record<Species, { dose: number; below: number; label: string }>>;
  /** 길항제 자동 계산: atipamezole µg = 투여량(µg) × factor */
  reversalFactor?: number;
  route?: string;
  note?: Partial<Record<Species, string>>;
  /** 이 종에서 사용하면 안 되는 이유 (목록에서 이미 추가된 뒤 종을 바꾼 경우 경고) */
  contraindicated?: Partial<Record<Species, string>>;
  source: string;
}

/** 화면에서 편집 중인 약물 한 줄 */
export interface DrugEntry {
  key: string;
  libId: string | null;      // null = 직접 입력
  name: string;
  basis: Basis;
  doseUnit: DoseUnit;
  dose: string;
  conc: string;
  concUnit: ConcUnit;
  pct: string;               // 감량 (%)
  lo: string;
  hi: string;
}

export interface ObesityInput {
  species: Species;
  patientName: string;
  weight: string;
  bcs: number | null;
  manualIdeal: string;
}

/** 보정 체중·보정 BSA */
export interface WeightResult {
  actual: number;
  ideal: number;
  idealSource: 'bcs' | 'manual' | 'none';
  excessPct: number;         // (실제 − 이상) ÷ 이상 × 100
  bsaActual: number;
  bsaIdeal: number;
  bsaDiffPct: number;
  warnings: string[];
}

export interface DrugResult {
  key: string;
  libId: string | null;
  name: string;
  basis: Basis;
  cumulative?: string;       // 누적 최대량 안내
  doseText: string;          // 예: "30 mg/m² × 90%"
  factorText: string;        // 예: "보정 BSA 0.512 m²"
  amount: number;
  massUnit: 'mg' | 'µg';
  ml: number | null;
  actualAmount: number;      // 실제 체중(또는 실제 BSA) 기준이었다면
  overPct: number;
  alt?: string;              // mg/kg 대체 적용 설명
  reversal?: string;
  note?: string;
  warnings: string[];
}

export interface ObesityResult {
  weight: WeightResult;
  drugs: DrugResult[];
}
