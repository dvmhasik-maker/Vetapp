// 고양이 심초음파 판정 기준값 — 한 곳에서만 관리한다.
// source: 'consensus' = ACVIM 2020 원문에 수치로 명시된 기준
//         'literature' = 원문은 정성적 표현만 제시 → 문헌 관례값 사용 (화면에 표시)
import type { ThresholdSource } from './types';

interface Cutoff {
  value: number;
  source: ThresholdSource;
}

const c = (value: number, source: ThresholdSource): Cutoff => ({ value, source });

export const WALL = {
  /** 이완기 LV 벽두께 < 5 mm 정상 */
  normalBelowMm: c(5, 'consensus'),
  /** ≥ 6 mm 비대 (5–6 mm 회색지대) */
  hypertrophyMm: c(6, 'consensus'),
  /** 극심한 비대 */
  extremeMm: c(9, 'literature'),
};

/** 좌심방 크기 등급 경계 (경도 / 중등도 / 중증 시작값) */
export const LA_AO = {
  mild: c(1.5, 'literature'),
  moderate: c(1.8, 'literature'),
  severe: c(2.0, 'literature'),
};

/** LA 지름 (RPLA, 수축기말) — 입력 단위 cm */
export const LA_DIAMETER_CM = {
  mild: c(1.6, 'literature'),
  moderate: c(1.8, 'literature'),
  severe: c(2.0, 'literature'),
};

export const RISK = {
  /** LA FS ≤ 12% → 좌심방 기능 저하 */
  laFsMax: c(12, 'literature'),
  /** LAA 박출 속도 < 0.2 m/s */
  laaVelMin: c(0.2, 'literature'),
  /** LV FS < 30% → 수축기능 저하 */
  systolicFsMin: c(30, 'literature'),
  /** DLVOTO: LVOT 최고속도 ≥ 2.5 m/s */
  lvotVelMax: c(2.5, 'literature'),
  /** 제한성 충만: E/A > 2 */
  restrictiveEA: c(2, 'literature'),
  /** 재택 목표 호흡수 < 30회/분 */
  restingRR: c(30, 'consensus'),
};

export const PHENOCOPY = {
  /** 수축기 혈압 ≥ 160 mmHg → 고혈압 (ACVIM 2018 고혈압 가이드라인) */
  sbpHypertension: 160,
  sbpPrehypertension: 140,
};

/** 기타 측정값 정상 참고범위 (표시용) */
export const REFERENCE: Record<string, { min?: number; max?: number; unit?: string; source: ThresholdSource }> = {
  M_IVSd: { max: 0.6, unit: 'cm', source: 'literature' },
  M_LVPWd: { max: 0.6, unit: 'cm', source: 'literature' },
  M_LVIDd: { max: 1.8, unit: 'cm', source: 'literature' },
  M_LVIDs: { max: 0.9, unit: 'cm', source: 'literature' },
  FS: { min: 30, unit: '%', source: 'literature' },
  EPSS: { max: 0.4, unit: 'cm', source: 'literature' },
  M_LAFS: { min: 24, unit: '%', source: 'literature' },
  LAA_vel: { min: 0.2, unit: 'm/s', source: 'literature' },
  LVOT_vel: { max: 2.5, unit: 'm/s', source: 'literature' },
  PA_vel: { max: 1.1, unit: 'm/s', source: 'literature' },
  PR_vel: { max: 2.0, unit: 'm/s', source: 'literature' },
  MV_E: { max: 0.8, unit: 'm/s', source: 'literature' },
  MV_A: { max: 0.6, unit: 'm/s', source: 'literature' },
  MV_EA: { min: 1.0, max: 2.0, source: 'literature' },
  MV_Eprime: { min: 7.2, unit: 'cm/s', source: 'literature' },
  MV_Aprime: { min: 2.9, unit: 'cm/s', source: 'literature' },
  MV_Sprime: { min: 4.4, unit: 'cm/s', source: 'literature' },
  MV_EAp: { min: 1.0, source: 'literature' },
  TR_vel: { max: 2.5, unit: 'm/s', source: 'literature' },
  AV_vel: { max: 1.3, unit: 'm/s', source: 'literature' },
  ET: { min: 116, unit: 'ms', source: 'literature' },
  PEP: { min: 44, unit: 'ms', source: 'literature' },
  PEP_ET: { max: 0.41, source: 'literature' },
};

/** 체중 기반 SV/CO 참고범위 */
export const svRange = (weight: number) => (weight > 0 ? { min: 1 * weight, max: 2 * weight } : null);
export const coRange = (weight: number) => (weight > 0 ? { min: (200 * weight) / 1000, max: (300 * weight) / 1000 } : null);
