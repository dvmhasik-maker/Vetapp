// CHF·ATE·급사 위험 인자 (ACVIM 2020 Section 4.1, Figure 2)
import type { CatInput } from '../types';
import type { LaAssessment, RiskFactor, WallAssessment } from './types';
import { RISK } from './thresholds';
import { isLaModerateOrMore, num, SEVERITY_LABEL } from './structure';

export const collectRiskFactors = (input: CatInput, wall: WallAssessment, la: LaAssessment): RiskFactor[] => {
  const list: RiskFactor[] = [];
  const add = (f: RiskFactor) => list.push(f);

  const laFs = num(input.M_LAFS);
  const laaVel = num(input.LAA_vel);
  const fs = num(input.FS);
  const mvE = num(input.MV_E);
  const mvA = num(input.MV_A);

  if (isLaModerateOrMore(la)) {
    add({ id: 'la', label: `좌심방 ${SEVERITY_LABEL[la.severity]}`, detail: la.basis, source: 'literature', kind: 'chf' });
  }
  if (laFs > 0 && laFs <= RISK.laFsMax.value) {
    add({ id: 'lafs', label: '좌심방 기능 저하 (LA FS 감소)', detail: `LA FS ${laFs}% (≤ ${RISK.laFsMax.value}%)`, source: 'literature', kind: 'ate' });
  }
  if (laaVel > 0 && laaVel < RISK.laaVelMin.value) {
    add({ id: 'laa', label: '좌심이 박출 속도 감소', detail: `LAA ${laaVel} m/s (< ${RISK.laaVelMin.value} m/s)`, source: 'literature', kind: 'ate' });
  }
  if (input.SEC === '있음') {
    add({ id: 'sec', label: 'SEC (자발 에코 대조, smoke)', detail: '혈류 정체 소견', source: 'consensus', kind: 'ate' });
  }
  if (input.thrombus === '있음') {
    add({ id: 'thrombus', label: '심장 내 혈전', detail: 'LA 또는 좌심이 혈전', source: 'consensus', kind: 'ate' });
  }
  if (wall.extreme) {
    add({ id: 'extreme', label: '극심한 LV 비대', detail: `최대 벽두께 ${wall.maxMm.toFixed(1)} mm (≥ 9 mm)`, source: 'literature', kind: 'chf' });
  }
  if (fs > 0 && fs < RISK.systolicFsMin.value) {
    add({ id: 'systolic', label: 'LV 수축기능 저하', detail: `FS ${fs}% (< ${RISK.systolicFsMin.value}%)`, source: 'literature', kind: 'chf' });
  }
  if (input.RWMA === '있음') {
    add({ id: 'rwma', label: '국소 벽 얇아짐·운동 저하 (경색·섬유화 부위)', detail: '말기 리모델링 시사', source: 'consensus', kind: 'sudden' });
  }
  if (mvE > 0 && mvA > 0 && mvE / mvA > RISK.restrictiveEA.value) {
    add({ id: 'restrictive', label: '제한성 이완기 충만', detail: `E/A ${(mvE / mvA).toFixed(2)} (> ${RISK.restrictiveEA.value})`, source: 'literature', kind: 'chf' });
  }
  if (input.gallop === '있음') {
    add({ id: 'gallop', label: '갤럽음', detail: '청진 소견', source: 'consensus', kind: 'chf' });
  }
  if (input.arrhythmia === '있음') {
    add({ id: 'arrhythmia', label: '부정맥', detail: '심실 이소성 박동 등', source: 'consensus', kind: 'sudden' });
  }
  if (input.syncope === '있음') {
    add({ id: 'syncope', label: '실신 병력', detail: '급사 위험 인자', source: 'consensus', kind: 'sudden' });
  }

  return list;
};

/** 항혈전(clopidogrel) 권고 대상: 중등도 이상 LA 확장, LA FS 감소, LAA 속도 감소, SEC, 혈전, ATE 병력 */
export const isAteHighRisk = (input: CatInput, factors: RiskFactor[]) =>
  input.ateHistory === '있음' || factors.some(f => ['la', 'lafs', 'laa', 'sec', 'thrombus'].includes(f.id));
