// HCM 유사 소견(phenocopy) 배제 체크리스트 — LV 비대 또는 회색지대일 때 표시
import type { CatInput } from '../types';
import type { PhenocopyItem } from './types';
import { PHENOCOPY } from './thresholds';
import { num } from './structure';

export const checkPhenocopies = (input: CatInput): PhenocopyItem[] => {
  const sbp = num(input.SBP);

  const t4: PhenocopyItem =
    input.T4 === '상승'
      ? { id: 't4', label: '갑상선기능항진증', status: 'flag', detail: 'T4 상승 — 갑상선 기능 정상화 후 심초음파 재평가' }
      : input.T4 === '정상'
        ? { id: 't4', label: '갑상선기능항진증', status: 'cleared', detail: 'T4 정상' }
        : { id: 't4', label: '갑상선기능항진증', status: 'unchecked', detail: '6세 이상은 T4 측정 권장' };

  const bp: PhenocopyItem =
    sbp >= PHENOCOPY.sbpHypertension
      ? { id: 'bp', label: '전신 고혈압', status: 'flag', detail: `수축기 혈압 ${sbp} mmHg (≥ ${PHENOCOPY.sbpHypertension}) — 고혈압성 LV 비대 가능, 혈압 조절 후 재평가` }
      : sbp > 0
        ? { id: 'bp', label: '전신 고혈압', status: 'cleared', detail: `수축기 혈압 ${sbp} mmHg${sbp >= PHENOCOPY.sbpPrehypertension ? ' (고혈압 전단계 — 재측정 권장)' : ''}` }
        : { id: 'bp', label: '전신 고혈압', status: 'unchecked', detail: '혈압 측정 권장' };

  const dehydration: PhenocopyItem =
    input.dehydration === '있음'
      ? { id: 'dehyd', label: '탈수에 의한 가성비대', status: 'flag', detail: '수액 교정 후 재평가' }
      : input.dehydration === '없음'
        ? { id: 'dehyd', label: '탈수에 의한 가성비대', status: 'cleared', detail: '탈수 없음' }
        : { id: 'dehyd', label: '탈수에 의한 가성비대', status: 'unchecked', detail: '수화 상태 확인' };

  const acromegaly: PhenocopyItem =
    input.acromegaly === '있음'
      ? { id: 'acro', label: '말단비대증', status: 'flag', detail: '인슐린 저항성 당뇨 등 의심 — IGF-1 측정 권장' }
      : input.acromegaly === '없음'
        ? { id: 'acro', label: '말단비대증', status: 'cleared', detail: '의심 소견 없음' }
        : { id: 'acro', label: '말단비대증', status: 'unchecked', detail: '인슐린 저항성 당뇨 여부 확인' };

  return [
    t4,
    bp,
    dehydration,
    acromegaly,
    { id: 'tmt', label: '일과성 심근비후 (TMT)', status: 'unchecked', detail: '최근 스트레스·전신질환·수액 후라면 수주~수개월 뒤 재평가' },
    { id: 'infil', label: '침윤성 질환 (림프종 등)', status: 'unchecked', detail: '불규칙한 국소 비후·결절 시 감별' },
  ];
};
