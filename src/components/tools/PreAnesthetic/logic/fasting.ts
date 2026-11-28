// AAHA 2020 Fasting and Treatment Recommendations for Dogs and Cats Prior to Anesthesia
import type { FastingPlan, PaInput } from '../types';
import { isPediatric } from './patient';

const CHRONIC_MEDS = '평소 복용 약은 소량(1–2큰술)의 습식 사료나 페이스트에 섞어 투여';

const PLANS: Record<string, FastingPlan> = {
  emergent: {
    category: '응급',
    water: '즉시 (가능한 한 빨리)',
    food: '즉시 (가능한 한 빨리)',
    notes: ['항구토제·제산제·위장관 운동 촉진제 고려', '마취 유도 전 환자 안정화'],
  },
  regurgitation: {
    category: '역류 병력 또는 위험 (단두종 포함)',
    water: '6–12시간 제한',
    food: '6–12시간 금식',
    feeding: '유도 4–6시간 전 평소 양의 10–25% 급여 고려 (습식 사료)',
    notes: [CHRONIC_MEDS, '항구토제·제산제·위장관 운동 촉진제 투여'],
  },
  pediatric: {
    category: '8주 미만 또는 2 kg 미만',
    water: '자유 급수',
    food: '1–2시간 이내로만 금식',
    feeding: '수술 전 기간에 습식(페이스트) 사료 급여',
    notes: ['마취 전·중·후 혈당 모니터링', CHRONIC_MEDS, '당일 첫 번째 수술로 예약'],
  },
  diabetic: {
    category: '당뇨',
    water: '자유 급수',
    food: '2–4시간 금식',
    feeding: '마취 2–4시간 전 평소 식사의 1/2 급여',
    notes: ['인슐린은 1/2 용량을 마취 2–4시간 전 투여', '마취 전·중·후 혈당 모니터링', CHRONIC_MEDS, '당일 첫 번째 수술로 예약'],
  },
  healthy: {
    category: '건강한 환자',
    water: '자유 급수',
    food: '4–6시간 금식',
    notes: [CHRONIC_MEDS],
  },
};

/** 우선순위: 응급 > 역류 위험 > 소아 > 당뇨 > 건강 */
export const fastingPlan = (input: PaInput): FastingPlan => {
  const diabetic = input.diabetes === 'controlled' || input.diabetes === 'unstable';
  const regurg = input.regurgitation === 'yes' || input.brachy === 'yes';

  let key = 'healthy';
  if (input.emergency === 'yes') key = 'emergent';
  else if (regurg) key = 'regurgitation';
  else if (isPediatric(input)) key = 'pediatric';
  else if (diabetic) key = 'diabetic';

  const plan = { ...PLANS[key], notes: [...PLANS[key].notes] };
  if (key !== 'diabetic' && diabetic) plan.notes.push('당뇨 동반 — 인슐린 1/2 용량, 혈당 모니터링 (AAHA 2020 당뇨 항목 참고)');
  if (key !== 'pediatric' && key !== 'emergent' && isPediatric(input)) plan.notes.push('소아 동반 — 장시간 금식 금지, 혈당 모니터링');
  return plan;
};
