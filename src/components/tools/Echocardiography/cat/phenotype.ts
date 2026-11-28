// 표현형 분류 (ACVIM 2020 Table 3: HCM, RCM 심내막형/심근형, DCM, ARVC, 비특이 표현형)
import type { CatInput } from '../types';
import type { LaAssessment, PhenotypeResult, WallAssessment } from './types';
import { REFERENCE, RISK } from './thresholds';
import { isLaEnlarged, num } from './structure';

const DESCRIPTION: Record<PhenotypeResult['code'], string> = {
  HCM: '확장되지 않은 LV에서 미만성 또는 국소성 벽두께 증가',
  RCM_EM: '심내막 반흔(대개 중격–자유벽 가교)으로 중간 LV 폐쇄 가능, LA 또는 양심방 확장 동반',
  RCM_MYO: 'LV 크기·벽두께 정상, LA 또는 양심방 확장',
  DCM: '진행성 심실 확장을 동반한 LV 수축기능 저하, 벽두께 정상 또는 감소, 심방 확장',
  ARVC: '심한 RA·RV 확장, 흔히 RV 수축기능 저하와 RV 벽 얇아짐 동반 (좌심도 침범 가능)',
  NCM: '다른 표현형으로 설명되지 않는 심근병증 — 형태와 기능을 상세히 기술',
  EQUIVOCAL: '벽두께 5–6 mm 회색지대 — 체격, 가족력, LA/LV 형태·기능, DLVOTO, 조직 도플러를 함께 해석하고 의심되면 추후 재평가',
  NORMAL: '입력된 측정값에서 심근병증 표현형이 확인되지 않음',
  INSUFFICIENT: '벽두께 측정값이 없어 표현형을 판정할 수 없음',
};

const LABEL: Record<PhenotypeResult['code'], string> = {
  HCM: 'HCM (비대성 심근병증)',
  RCM_EM: 'RCM — 심내막형 (endomyocardial)',
  RCM_MYO: 'RCM — 심근형 (myocardial)',
  DCM: 'DCM (확장성 심근병증)',
  ARVC: 'ARVC (부정맥 유발성 우심실 심근병증)',
  NCM: '비특이 표현형 (NCM)',
  EQUIVOCAL: '판정 보류 — 벽두께 회색지대',
  NORMAL: '정상',
  INSUFFICIENT: '판정 불가',
};

export const classifyPhenotype = (input: CatInput, wall: WallAssessment, la: LaAssessment): PhenotypeResult => {
  const fs = num(input.FS);
  const lvidd = num(input.M_LVIDd);
  const lvids = num(input.M_LVIDs);
  const lvotVel = num(input.LVOT_vel);

  const systolicDysfunction = fs > 0 && fs < RISK.systolicFsMin.value;
  const lvDilated = (lvidd > 0 && lvidd > REFERENCE.M_LVIDd.max!) || (lvids > 0 && lvids > REFERENCE.M_LVIDs.max!);
  const laEnlarged = isLaEnlarged(la);
  const samPresent = input.SAM === '있음';
  const lvoto = samPresent || lvotVel >= RISK.lvotVelMax.value;
  const lvotGradient = lvotVel > 0 ? 4 * lvotVel * lvotVel : 0;

  const notes: string[] = [];
  let code: PhenotypeResult['code'];

  if (input.EM_scar === '있음') {
    code = 'RCM_EM';
  } else if (wall.category === 'hypertrophy') {
    code = 'HCM';
    if (input.RWMA === '있음' || systolicDysfunction) {
      notes.push('국소 벽 얇아짐·운동 저하 또는 수축기능 저하 동반 → 말기(end-stage) HCM 가능성');
    }
  } else if (input.RA_RV_dilation === '있음') {
    code = 'ARVC';
  } else if (systolicDysfunction && lvDilated) {
    code = 'DCM';
    notes.push('혈장 taurine 농도 확인 권장 (결핍 시 taurine 보충)');
  } else if (wall.category === 'normal' && laEnlarged && !lvDilated) {
    code = 'RCM_MYO';
  } else if (wall.category === 'equivocal') {
    code = 'EQUIVOCAL';
    if (laEnlarged) notes.push('회색지대 벽두께 + LA 확장 → HCM 가능성 높음, 추적 재평가 권장');
  } else if (laEnlarged || systolicDysfunction || input.RWMA === '있음') {
    code = 'NCM';
  } else if (wall.category === 'unknown') {
    code = 'INSUFFICIENT';
  } else {
    code = 'NORMAL';
  }

  if (wall.basis === 'M-mode') {
    notes.push('2D 벽두께 미입력 — M-mode 값으로 판정 (M-mode는 국소 비대를 놓칠 수 있어 2D 측정 권장)');
  }

  let label = LABEL[code];
  if (code === 'HCM') {
    const form = input.LVform.filter(f => f !== 'Normal');
    const pm = input.PM && input.PM !== 'Normal' ? `PM ${input.PM}` : '';
    const detail = [...form, pm].filter(Boolean).join(', ');
    if (detail) label += ` — ${detail}`;
  }
  if (lvoto && (code === 'HCM' || code === 'EQUIVOCAL')) {
    label += ' · DLVOTO 동반 (HOCM)';
    notes.push('DLVOTO는 고양이에서 불량 예후 인자가 아님 (ACVIM 2020)');
  }

  return { code, label, description: DESCRIPTION[code], notes, lvoto, lvotGradient };
};
