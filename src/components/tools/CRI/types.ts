export type Species = 'dog' | 'cat';
export type Method = 'bag' | 'syringe' | 'insulin';
export type DoseUnit = 'µg/kg/min' | 'µg/kg/h' | 'mg/kg/h' | 'U/kg/h';
export type ConcUnit = 'mg/mL' | 'µg/mL' | 'U/mL';

export interface DoseRange {
  lo: number;
  hi: number;
  def: number;
}

/** 약물 목록 항목 */
export interface DrugDef {
  id: string;
  name: string;
  group: 'TLK' | '진통' | '승압 · 강심';
  conc: number;
  concUnit: ConcUnit;
  doseUnit: DoseUnit;
  step: number;
  range: Record<Species, DoseRange>;
  loading?: { unit: 'mg/kg' | 'µg/kg'; dog?: [number, number]; cat?: [number, number] };
  note?: Partial<Record<Species, string>>;
  pressor?: boolean;
  source: string;
}

/** 화면에서 편집 중인 약물 한 줄 */
export interface DrugEntry {
  key: string;
  libId: string | null;     // null = 직접 입력
  name: string;
  conc: string;
  concUnit: ConcUnit;
  doseUnit: DoseUnit;
  dose: string;
  lo: string;               // 권장 범위 (직접 입력 약물은 선택)
  hi: string;
}

export interface CriInput {
  species: Species;
  weight: string;
  method: Method;
  bagVolume: string;
  fluidRate: string;
  syringeVolume: string;
  pumpRate: string;
  insulinConc: string;
  drugs: DrugEntry[];
}

export interface DrugResult {
  key: string;
  libId: string | null;
  name: string;
  dose: number;
  doseUnit: DoseUnit;
  altDose: string;           // 다른 단위 환산 표기
  totalAmount: string;       // 백/시린지에 넣을 총량 (mg, µg, U)
  drugMl: number;            // 넣을 원액 mL
  finalConc: string;         // 희석 후 농도
  neatRate: string;          // 원액을 직접 주입할 때 mL/h
  loading?: string[];        // 부하용량 (용량 → mL)
  warnings: string[];
  note?: string;
}

export interface CriResult {
  method: Method;
  durationH: number;         // 백/시린지가 비는 데 걸리는 시간
  containerMl: number;
  rateMlH: number;
  drugs: DrugResult[];
  diluentMl: number;         // 시린지: 희석액 mL
  warnings: string[];
}

export interface InsulinRow {
  bg: string;
  rate: string;
  dextrose: string;
  uPerKgH: string;
}

export interface InsulinResult {
  units: number;
  insulinMl: number;
  perKg: number;
  rows: InsulinRow[];
}
