// 위험 요소별 프로토콜 조정 사항
import type { AdjustmentGroup, LabFinding, PaInput } from '../types';
import { isGeriatric, isPediatric, num } from './patient';

export const protocolAdjustments = (input: PaInput, labs: LabFinding[]): AdjustmentGroup[] => {
  const groups: AdjustmentGroup[] = [];
  const add = (id: string, title: string, items: string[]) => groups.push({ id, title, items });
  const has = (id: string, status?: 'lo' | 'hi') => labs.some(l => l.id === id && (!status || l.status === status));

  if (input.emergency === 'yes' || input.volume === 'shock') {
    add('emergency', '응급 · 쇼크', [
      '마취 유도 전 순환·호흡 안정화를 우선',
      '용량을 줄인 약물을 효과를 보며 적정(titration)',
      '항구토제·제산제 등 위장관 약물 고려 (AAHA 2020)',
    ]);
  }

  if (input.cardiacStage && input.cardiacStage !== 'none') {
    const items = [
      '심근 억제가 적은 약물, 오피오이드 중심 전처치 우선',
      '급격한 수액 부하를 피하고 수액 속도를 보수적으로 설정',
      'ECG·혈압 연속 모니터링',
    ];
    if (input.cardiacType === 'MMVD') items.push('MMVD: 후부하를 높이는 약물(α2 작용제)은 신중히, 심박수 유지');
    if (input.cardiacType === 'HCM') items.push('HCM: 빈맥을 유발하는 약물(ketamine 등) 주의, 이완기 충만 시간 확보');
    if (input.cardiacType === 'DCM') items.push('DCM: 심근 억제 약물 최소화, 수축력 지원 준비');
    if (input.cardiacStage === 'CHF') items.unshift('현재 심부전 — 선택적 수술은 안정화 후로 연기');
    add('cardiac', '심장 질환', items);
  } else if (input.newMurmur === 'yes') {
    add('cardiac', '새로 발견된 심잡음', ['마취 전 심초음파 등 심장 평가 권장', '평가 전까지 심장 질환 환자에 준해 수액·약물 선택']);
  }

  if (input.respiratory && input.respiratory !== 'none') {
    add('resp', '호흡기 질환', [
      '유도 전 산소 공급(preoxygenation)',
      '신속한 유도와 기관 삽관, 회복기 산소 공급 유지',
      '호흡 억제 약물 용량 주의, 환기 보조 준비',
    ]);
  }

  if (input.brachy === 'yes') {
    add('brachy', '단두종', [
      '유도 전 산소 공급, 신속한 유도·삽관',
      '완전히 각성해 삼킴 반사가 돌아올 때까지 삽관 유지',
      '역류 위험이 높아 위장관 약물(항구토제·제산제·위장관 운동 촉진제) 고려',
      '회복기 기도 개방 상태와 산소포화도 지속 관찰',
    ]);
  }

  if ((input.renal && input.renal !== 'none') || has('BUN', 'hi') || has('Cre', 'hi')) {
    add('renal', '신장', [
      '마취 전후 수액 처치로 신혈류 유지',
      '저혈압 예방 — 혈압 모니터링',
      '신장 배출 약물 용량 조정, NSAID 회피 또는 신중 사용',
    ]);
  }

  if ((input.hepatic && input.hepatic !== 'none') || has('ALT', 'hi') || has('Alb', 'lo')) {
    add('hepatic', '간 · 저알부민', [
      '간 대사 약물 용량 감소, 길항 가능한 약물 우선',
      '혈당 모니터링',
      '저알부민 시 단백 결합 약물 효과 증가 — 용량 감소',
    ]);
  }

  if (input.diabetes && input.diabetes !== 'none') {
    add('diabetes', '당뇨', [
      '당일 첫 번째 수술로 예약 (AAHA 2020)',
      '마취 2–4시간 전 평소 식사의 1/2 급여, 인슐린 1/2 용량 투여 (AAHA 2020)',
      '마취 전·중·후 혈당 모니터링',
    ]);
  }

  if (input.seizure && input.seizure !== 'none') {
    add('seizure', '발작 질환', ['수술 당일에도 항경련제 투여 유지', '회복기 발작 관찰, 항경련제 준비']);
  }

  if (has('PCV', 'lo') || has('PLT', 'lo')) {
    add('blood', '빈혈 · 출혈 위험', ['산소 공급 강화', '혈액형 검사·교차시험 등 수혈 준비', '출혈 가능성이 큰 수술은 응고검사 확인']);
  }

  if (has('K', 'hi') || has('K', 'lo') || has('Na') || has('Glu', 'lo')) {
    add('electrolyte', '전해질 · 혈당', ['마취 전 교정 후 재측정', 'ECG 모니터링']);
  }

  if (isPediatric(input)) {
    add('pediatric', '소아 (8주 미만 또는 2 kg 미만)', [
      '당일 첫 번째 수술로 예약 (AAHA 2020)',
      '금식 1–2시간 이내, 수술 전 습식 사료 급여 (AAHA 2020)',
      '저혈당·저체온 위험 — 혈당 모니터링과 적극적 보온',
    ]);
  }

  if (isGeriatric(input)) {
    add('geriatric', '노령', ['잠재 질환 선별 검사 확대', '약물 용량 감소 고려, 회복 지연 대비', '보온과 혈압 관리']);
  }

  if (num(input.bcs) >= 8) {
    add('obesity', '비만', ['약물 용량은 이상 체중(lean body weight) 기준', '환기 저하 주의 — 환기 보조 준비']);
  }

  if (input.pregnant === 'yes') {
    add('pregnant', '임신', ['태아 영향이 적고 짧게 작용하는 약물 우선', '유도에서 태아 분만까지 시간 최소화', '저혈압·저산소증 예방']);
  }

  return groups;
};
