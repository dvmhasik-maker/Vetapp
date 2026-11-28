// 구조 평가: 좌심실 벽두께, 좌심방 크기
import type { CatInput } from '../types';
import type { LaAssessment, Severity, WallAssessment } from './types';
import { LA_AO, LA_DIAMETER_CM, WALL } from './thresholds';

/** 빈 값/숫자 아님 → 0 */
export const num = (val: string | undefined): number => {
  const n = parseFloat(val ?? '');
  return isNaN(n) ? 0 : n;
};

/**
 * 컨센서스는 2D 측정(우측 흉골 장축·단축, 가장 두꺼운 부위)을 우선한다.
 * 2D 값이 하나라도 있으면 2D만 사용, 없을 때만 M-mode(cm→mm 환산)를 사용한다.
 */
export const assessWall = (input: CatInput): WallAssessment => {
  const d2 = [input.D2_IVSd, input.D2_LVPWd, input.D2_LVwall].map(num).filter(n => n > 0);
  const mm = [input.M_IVSd, input.M_LVPWd].map(num).filter(n => n > 0).map(n => n * 10);

  const values = d2.length ? d2 : mm;
  const basis: WallAssessment['basis'] = d2.length ? '2D' : mm.length ? 'M-mode' : 'none';
  const maxMm = values.length ? Math.max(...values) : 0;

  let category: WallAssessment['category'] = 'unknown';
  if (basis !== 'none') {
    if (maxMm >= WALL.hypertrophyMm.value) category = 'hypertrophy';
    else if (maxMm >= WALL.normalBelowMm.value) category = 'equivocal';
    else category = 'normal';
  }

  return { maxMm, basis, category, extreme: maxMm >= WALL.extremeMm.value };
};

const SEVERITY_ORDER: Severity[] = ['unknown', 'normal', 'mild', 'moderate', 'severe'];

const grade = (val: number, cut: { mild: { value: number }; moderate: { value: number }; severe: { value: number } }): Severity => {
  if (val <= 0) return 'unknown';
  if (val >= cut.severe.value) return 'severe';
  if (val >= cut.moderate.value) return 'moderate';
  if (val >= cut.mild.value) return 'mild';
  return 'normal';
};

export const SEVERITY_LABEL: Record<Severity, string> = {
  unknown: '미측정',
  normal: '정상',
  mild: '경도 확장',
  moderate: '중등도 확장',
  severe: '중증 확장',
};

/** LA:Ao와 LA 지름 중 더 높은 등급을 채택 */
export const assessLa = (input: CatInput): LaAssessment => {
  const laAo = num(input.LA_Ao);
  const laDiameterCm = num(input.LA_len);
  const g1 = grade(laAo, LA_AO);
  const g2 = grade(laDiameterCm, LA_DIAMETER_CM);
  const severity = SEVERITY_ORDER.indexOf(g1) >= SEVERITY_ORDER.indexOf(g2) ? g1 : g2;

  const parts: string[] = [];
  if (laAo > 0) parts.push(`LA:Ao ${laAo.toFixed(2)} (${SEVERITY_LABEL[g1]})`);
  if (laDiameterCm > 0) parts.push(`LA 지름 ${(laDiameterCm * 10).toFixed(1)} mm (${SEVERITY_LABEL[g2]})`);

  return { severity, laAo, laDiameterCm, basis: parts.join(' · ') || '좌심방 측정값 없음' };
};

export const isLaEnlarged = (la: LaAssessment) => la.severity === 'mild' || la.severity === 'moderate' || la.severity === 'severe';
export const isLaModerateOrMore = (la: LaAssessment) => la.severity === 'moderate' || la.severity === 'severe';
