// 고양이 심근병증 분석 결과 타입 (ACVIM 2020 feline cardiomyopathy consensus 기반)

/** 기준값 출처: consensus = ACVIM 2020 원문 수치, literature = 문헌 관례값 */
export type ThresholdSource = 'consensus' | 'literature';

export type Severity = 'normal' | 'mild' | 'moderate' | 'severe' | 'unknown';

export type WallCategory = 'normal' | 'equivocal' | 'hypertrophy' | 'unknown';

export type PhenotypeCode =
  | 'HCM'
  | 'RCM_EM'
  | 'RCM_MYO'
  | 'DCM'
  | 'ARVC'
  | 'NCM'
  | 'EQUIVOCAL'
  | 'NORMAL'
  | 'INSUFFICIENT';

export type StageCode = 'A' | 'B1' | 'B2' | 'C' | 'D' | 'EQUIVOCAL' | 'NONE';

export interface WallAssessment {
  maxMm: number;          // 가장 두꺼운 이완기 벽두께 (mm)
  basis: '2D' | 'M-mode' | 'none';
  category: WallCategory;
  extreme: boolean;       // 극심한 비대 (≥ 9 mm)
}

export interface LaAssessment {
  severity: Severity;
  laAo: number;
  laDiameterCm: number;
  basis: string;          // 등급을 결정한 지표 설명
}

export interface PhenotypeResult {
  code: PhenotypeCode;
  label: string;          // 화면 표시용 (예: "HCM — Diffuse symmetric, DLVOTO 동반")
  description: string;    // 표현형 정의 요약
  notes: string[];        // 보조 해석 (말기 HCM 의심, taurine 확인 등)
  lvoto: boolean;
  lvotGradient: number;   // mmHg (4v²), 측정 없으면 0
}

export interface StageResult {
  code: StageCode;
  label: string;
  reasons: string[];
  advice: string[];
}

export interface RiskFactor {
  id: string;
  label: string;
  detail: string;
  source: ThresholdSource;
  kind: 'ate' | 'chf' | 'sudden';
}

export interface PhenocopyItem {
  id: string;
  label: string;
  status: 'flag' | 'cleared' | 'unchecked';
  detail: string;
}

export interface DiastolicResult {
  pattern: string;
  detail: string;
  abnormal: boolean;
}

export interface MeasurementRow {
  id: string;
  label: string;
  group: string;
  measured: number | null;
  min?: number;
  max?: number;
  unit?: string;
  source?: ThresholdSource;
}

export interface CatAnalysis {
  wall: WallAssessment;
  la: LaAssessment;
  phenotype: PhenotypeResult;
  stage: StageResult;
  riskFactors: RiskFactor[];
  ateHighRisk: boolean;
  phenocopies: PhenocopyItem[];
  diastolic: DiastolicResult;
  measurements: MeasurementRow[];
  flags: string[];        // 소견 배너 (SAM, LVOT/PV turbulence 등)
}
