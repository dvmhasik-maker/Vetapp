// ASA 신체상태 등급 자동 제안 — 각 소견의 등급 중 최고값을 채택 (수의사가 최종 조정)
import type { AsaGrade, AsaReason, AsaResult, LabFinding, PaInput } from '../types';
import { LAB_CONCERN } from './labs';
import { num } from './patient';

export const ASA_LABEL: Record<AsaGrade, string> = {
  1: '건강한 환자',
  2: '경미한 전신 질환, 기능 제한 없음',
  3: '중등도 전신 질환, 기능 제한 있음',
  4: '생명을 위협하는 중증 전신 질환',
  5: '수술 없이는 생존이 어려운 위독 상태',
};

export const ASA_ROMAN: Record<AsaGrade, string> = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' };

const CARDIAC: Record<string, [AsaGrade, string]> = {
  B1: [2, '심장 질환 B1 (무증상, 리모델링 없음/경미)'],
  B2: [3, '심장 질환 B2 (무증상, 심장 확대)'],
  C: [3, '심장 질환 Stage C (심부전 병력, 현재 조절 중)'],
  CHF: [4, '현재 심부전 또는 Stage D'],
};
const RESP: Record<string, [AsaGrade, string]> = {
  mild: [2, '경도 호흡기 질환'],
  moderate: [3, '중등도 호흡기 질환'],
  severe: [4, '호흡곤란'],
};
const RENAL: Record<string, [AsaGrade, string]> = {
  '1': [2, '만성 신장 질환 IRIS 1'],
  '2': [2, '만성 신장 질환 IRIS 2'],
  '3': [3, '만성 신장 질환 IRIS 3'],
  '4': [4, '만성 신장 질환 IRIS 4'],
};
const HEPATIC: Record<string, [AsaGrade, string]> = {
  mild: [2, '경도 간 질환'],
  moderate: [3, '간 기능 저하'],
  failure: [4, '간부전'],
};
const DIABETES: Record<string, [AsaGrade, string]> = {
  controlled: [3, '당뇨 (조절 중)'],
  unstable: [4, '당뇨 (불안정·케톤산증)'],
};
const ENDO: Record<string, [AsaGrade, string]> = {
  controlled: [2, '내분비 질환 (조절 중)'],
  uncontrolled: [3, '내분비 질환 (미조절)'],
};
const SEIZURE: Record<string, [AsaGrade, string]> = {
  controlled: [2, '발작 질환 (조절 중)'],
  uncontrolled: [3, '발작 질환 (미조절)'],
};
const VOLUME: Record<string, [AsaGrade, string]> = {
  dehydration: [3, '탈수 (교정 필요)'],
  shock: [4, '쇼크'],
};

export const suggestAsa = (input: PaInput, labs: LabFinding[]): AsaResult => {
  const reasons: AsaReason[] = [];
  const add = (entry: [AsaGrade, string] | undefined) => entry && reasons.push({ grade: entry[0], text: entry[1] });

  if (input.moribund === 'yes') reasons.push({ grade: 5, text: '수술 없이는 생존이 어려운 상태' });
  add(CARDIAC[input.cardiacStage]);
  add(RESP[input.respiratory]);
  add(RENAL[input.renal]);
  add(HEPATIC[input.hepatic]);
  add(DIABETES[input.diabetes]);
  add(ENDO[input.endoOther]);
  add(SEIZURE[input.seizure]);
  add(VOLUME[input.volume]);
  if (input.pregnant === 'yes') reasons.push({ grade: 2, text: '임신' });
  if (num(input.bcs) >= 8) reasons.push({ grade: 2, text: `비만 (BCS ${input.bcs}/9)` });
  if (input.brachy === 'yes' && !input.respiratory.match(/mild|moderate|severe/)) {
    reasons.push({ grade: 2, text: '단두종 (상부 기도 저항)' });
  }

  // 검사 이상 중 마취 위험을 직접 높이는 항목
  const lab = (id: string) => labs.find(l => l.id === id);
  const pcv = lab('PCV');
  if (pcv?.status === 'lo' && pcv.value < LAB_CONCERN.anemiaModerate[input.species]) reasons.push({ grade: 3, text: `중등도 이상 빈혈 (PCV ${pcv.value}%)` });
  const alb = lab('Alb');
  if (alb?.status === 'lo' && alb.value < LAB_CONCERN.albLow) reasons.push({ grade: 3, text: `저알부민혈증 (${alb.value} g/dL)` });
  const k = lab('K');
  if (k?.status === 'hi' && k.value >= LAB_CONCERN.kHigh) reasons.push({ grade: 4, text: `고칼륨혈증 (${k.value} mmol/L)` });
  const glu = lab('Glu');
  if (glu?.status === 'lo' && glu.value < LAB_CONCERN.gluLow) reasons.push({ grade: 3, text: `저혈당 (${glu.value} mg/dL)` });
  const plt = lab('PLT');
  if (plt?.status === 'lo' && plt.value < LAB_CONCERN.pltLow) reasons.push({ grade: 3, text: `중증 혈소판 감소 (${plt.value}×10³/µL)` });

  reasons.sort((a, b) => b.grade - a.grade);
  const grade = (reasons[0]?.grade ?? 1) as AsaGrade;
  if (!reasons.length) reasons.push({ grade: 1, text: '입력된 기저 질환·검사 이상 없음' });

  return { grade, emergency: input.emergency === 'yes', reasons };
};
