// 승모판 유입 혈류 기반 이완기능 패턴
import type { CatInput } from '../types';
import type { DiastolicResult } from './types';
import { REFERENCE, RISK } from './thresholds';
import { num } from './structure';

export const assessDiastolic = (input: CatInput): DiastolicResult => {
  const e = num(input.MV_E);
  const a = num(input.MV_A);
  const ep = num(input.MV_Eprime);
  const hr = num(input.HR);
  const lowEprime = ep > 0 && ep < REFERENCE.MV_Eprime.min!;

  if (e <= 0) return { pattern: '미측정', detail: 'MV E 값이 없습니다.', abnormal: false };
  if (a <= 0) {
    return {
      pattern: '판정 불가',
      detail: `A파 미측정 또는 E/A 융합${hr > 180 ? ` (HR ${hr} bpm)` : ''} — 심박이 느려진 상태에서 재측정 권장`,
      abnormal: false,
    };
  }

  const ea = e / a;
  const eaTxt = `E/A ${ea.toFixed(2)}`;
  if (ea < 1) return { pattern: '이완 지연 (impaired relaxation)', detail: eaTxt, abnormal: true };
  if (ea > RISK.restrictiveEA.value) return { pattern: '제한성 충만 (restrictive)', detail: `${eaTxt} — 좌심방압 상승 시사`, abnormal: true };
  if (lowEprime) {
    return { pattern: '가성정상 의심 (pseudonormal)', detail: `${eaTxt}, E′ ${ep} cm/s (< ${REFERENCE.MV_Eprime.min})`, abnormal: true };
  }
  return { pattern: '정상 범위', detail: eaTxt + (ep > 0 ? `, E′ ${ep} cm/s` : ''), abnormal: false };
};
