// 나이·질환에 따른 권장 검사
import type { LabFinding, PaInput, RecommendedTest } from '../types';
import { isGeriatric, isPediatric } from './patient';

export const recommendedTests = (input: PaInput, labs: LabFinding[], asaGrade: number): RecommendedTest[] => {
  const list: RecommendedTest[] = [];
  const add = (test: string, reason: string) => {
    if (!list.some(t => t.test === test)) list.push({ test, reason });
  };

  add('신체검사 · 청진', '모든 환자');
  if (isPediatric(input)) {
    add('PCV/TP · 혈당', '소아 최소 검사');
  } else {
    add('CBC · 혈청 화학검사', '성체 기본 검사 — 신장·간 기능은 마취제 대사·배출과 직결');
  }
  if (asaGrade >= 2) add('전해질', 'ASA II 이상');

  if (isGeriatric(input)) {
    add('요검사', '노령');
    add('혈압 측정', '노령');
    add('흉부 방사선', '노령 — 잠재 심비대·폐 병변 확인');
    if (input.species === 'cat') add('T4', '노령 고양이');
  }

  if ((input.cardiacStage && input.cardiacStage !== 'none') || input.newMurmur === 'yes') {
    add('심초음파', input.newMurmur === 'yes' ? '새로 발견된 심잡음' : '심장 질환 상태 재평가');
    add('ECG', '심장 질환');
    add('흉부 방사선', '심장 질환');
    add('혈압 측정', '심장 질환');
  }
  if (input.renal && input.renal !== 'none') {
    add('요검사 (요비중)', '신장 질환');
    add('혈압 측정', '신장 질환');
    add('전해질', '신장 질환');
  }
  if (input.hepatic && input.hepatic !== 'none') {
    add('응고검사 (PT/aPTT)', '간 질환 — 응고인자 생성 저하');
    add('혈당', '간 질환');
  }
  if (input.diabetes && input.diabetes !== 'none') {
    add('혈당 (당일)', '당뇨');
    add('전해질 · 케톤', '당뇨');
  }
  if (labs.some(l => l.id === 'PLT' && l.status === 'lo')) {
    add('혈액 도말 · 응고검사', '혈소판 감소');
  }
  if (labs.some(l => l.id === 'PCV' && l.status === 'lo')) {
    add('혈액형 · 교차시험', '빈혈 — 수혈 대비');
  }
  if (input.regurgitation === 'yes' || input.respiratory === 'moderate' || input.respiratory === 'severe') {
    add('흉부 방사선', '흡인성 폐렴·호흡기 상태 확인');
  }

  return list;
};
