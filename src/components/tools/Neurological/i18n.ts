// 신경계 병변 국소화 도구 문구 (ko / en)
const ko = {
  seo: ['신경증상', '반려동물의 신경계 검사 결과를 입력하여 국소화 진단 및 신경학적 평가를 지원합니다.'],
  title: '신경계 병변 국소화 보조 도구', subtitle: '신경 증상 기반 병변 위치 감별 (Neuro-Localization)',
  patient: '🐾 환자 정보', name: '이름', breed: '품종', sex: '성별', age: '나이', select: '선택',
  namePh: '예: 대박이', breedPh: '예: 리트리버', agePh: '예: 7세',
  sexes: { '남': '남', '중성화 남': '중성화 남', '여': '여', '중성화 여': '중성화 여' } as Record<string, string>,
  checklist: '📋 관찰되는 신경학적 증상 선택',
  cats: ['1. 의식 상태 (Consciousness)', '2. 눈 (Eye)', '3. 자세 (Posture)', '4. 걸음걸이 (Gait)', '5. 자세반응 (Postural Reactions)', '6. 기타 신경증상 (Miscellaneous)'],
  analyze: '병변 위치 분석하기', saveImg: '분석 결과 리포트 이미지 저장', saveName: '신경계분석',
  needSign: '관찰되는 이상 증상을 최소 1개 이상 선택해 주세요.', menacePath: '(위협반사 경로 이상)',
  resultTitle: '📊 신경계 병변 위치 예측 결과', patientLabel: '🐾 환자',
  summary: (n: number) => `관찰된 이상 증상 요약 (${n}개 선택):`, ranking: '🎯 유력 병변 위치 및 방향 판정 순위',
  rankIcon: ['🚨 [1순위]', '🔸 [2순위]', '🔹 [3순위]', '▪ [4순위]'],
  match: (pct: number, s: number, total: number) => `${pct}% 일치 (${s}/${total}점)`, related: '관련 징후:',
  none: '선택한 증상 조합으로 병변 위치를 유추할 수 없습니다.',
  disclaimer: '※ 본 분석기는 전뇌(대뇌) 교차 신호 및 후뇌/척수의 동측 특성을 기반으로 병변 방향을 추적합니다. 정밀 진단을 위해 MRI 촬영을 적극 권장합니다.',
};

const en: typeof ko = {
  seo: ['Neurolocalization Tool', 'Veterinary neurolocalization aid for dogs and cats — select neurologic exam findings to rank the most likely lesion location and side (forebrain, brainstem, cerebellum, spinal cord segments).'],
  title: 'Neurolocalization Assistant', subtitle: 'Rank likely lesion locations from neurologic exam findings',
  patient: '🐾 Patient', name: 'Name', breed: 'Breed', sex: 'Sex', age: 'Age', select: 'Select',
  namePh: 'e.g. Max', breedPh: 'e.g. Retriever', agePh: 'e.g. 7 y',
  sexes: { '남': 'Male', '중성화 남': 'Male (neutered)', '여': 'Female', '중성화 여': 'Female (spayed)' },
  checklist: '📋 Select neurologic findings',
  cats: ['1. Mentation', '2. Eyes', '3. Posture', '4. Gait', '5. Postural reactions', '6. Other neurologic signs'],
  analyze: 'Localize lesion', saveImg: 'Save result report image', saveName: 'Neurolocalization',
  needSign: 'Please select at least one finding.', menacePath: '(menace pathway)',
  resultTitle: '📊 Predicted lesion localization', patientLabel: '🐾 Patient',
  summary: n => `Findings (${n} selected):`, ranking: '🎯 Ranked lesion location and side',
  rankIcon: ['🚨 [1st]', '🔸 [2nd]', '🔹 [3rd]', '▪ [4th]'],
  match: (pct, s, total) => `${pct}% match (${s}/${total} points)`, related: 'Supporting findings:',
  none: 'The lesion cannot be localized from this combination of findings.',
  disclaimer: '※ This tool tracks lesion side using contralateral forebrain signs and ipsilateral brainstem/cerebellar/spinal cord signs. MRI is strongly recommended for definitive diagnosis.',
};

export const NEURO_TEXT = { ko, en };
