// 쿠싱 관리 분석기 문구 (ko / en)
type Clin = Record<'poor' | 'well' | 'hc', string>;

const ko = {
  seo: ['쿠싱', 'Trilostane 치료 중인 강아지의 ACTH 자극 시험 및 Pre-Pill Cortisol 결과를 해석하여 쿠싱 증후군 관리 효율을 높여보세요.'],
  title: '강아지 쿠싱 관리 분석기', subtitle: 'Trilostane 치료 중 모니터링 (Ettinger 9th ed. 기반)',
  tabActhSub: 'Post Cortisol 기준', tabPreSub: '복약 직전 채혈 기준',
  needFood: '식욕 상태를 선택해 주세요.', needPupd: '다음다뇨 여부를 선택해 주세요.', needCortisol: '코르티솔 값을 입력해 주세요.',
  saveName: '쿠싱분석',
  food: { dec: '감소', norm: '정상', inc: '증가' } as Record<'dec' | 'norm' | 'inc', string>,
  pupd: { no: '없음', yes: '있음' } as Record<'no' | 'yes', string>,
  symptomLabel: (f: string, p: string) => `식욕: ${f}, PU/PD: ${p}`,
  clinActh: { poor: '이상 증상', well: '잘 조절됨', hc: 'Cushing 증상 잔존' } as Clin,
  clinPre: { poor: '이상 증상', well: 'Cushing 증상 소실', hc: 'Cushing 증상 잔존' } as Clin,
  // form
  patient: '🐾 환자 정보', name: '이름', breed: '품종', sex: '성별', age: '나이', select: '선택',
  namePh: '예: 초코', breedPh: '예: 푸들', agePh: '예: 9세',
  sexes: { '남': '남', '중성화 남': '중성화 남', '여': '여', '중성화 여': '중성화 여' } as Record<string, string>,
  inputActh: '🧪 ACTH Stimulation Test 입력', inputPre: '💉 Pre-Pill Cortisol 입력',
  appetite: '① 식욕 상태', decHint: '(구토·설사·허약)', incHint: '(다식·헐떡임)',
  pupdTitle: '② 다음다뇨 (PU/PD)', cortisolTitle: (pre: string) => `③ ${pre} Cortisol 값`,
  analyze: '분석 실행하기', saveImg: '분석 결과 리포트 이미지 저장',
  // result
  resultTitle: '📊 분석 결과 리포트', method: '검사 방법', clinical: '임상 증상', cortisol: '코르티솔 수치',
  recheckTitle: '재검 결과에 따른 조치',
  disclaimer: "※ 본 분석은 Ettinger's Textbook of Veterinary Internal Medicine 9th ed. 가이드라인을 기반으로 하며, 최종 판단은 수의사의 임상적 판단에 따릅니다.",
};

const en: typeof ko = {
  seo: ["Cushing's Trilostane Monitoring", "Trilostane monitoring tool for dogs with hyperadrenocorticism (Cushing's syndrome) — interpret post-ACTH and pre-pill cortisol with clinical signs to guide dose adjustment."],
  title: "Canine Cushing's Monitoring Analyzer", subtitle: "Trilostane monitoring (based on Ettinger, 9th ed.)",
  tabActhSub: 'Post-ACTH cortisol', tabPreSub: 'Sampled just before dosing',
  needFood: 'Please select appetite.', needPupd: 'Please select PU/PD status.', needCortisol: 'Please enter cortisol.',
  saveName: 'Cushings',
  food: { dec: 'decreased', norm: 'normal', inc: 'increased' },
  pupd: { no: 'absent', yes: 'present' },
  symptomLabel: (f, p) => `Appetite: ${f}, PU/PD: ${p}`,
  clinActh: { poor: 'Unwell', well: 'Well controlled', hc: "Cushing's signs persist" },
  clinPre: { poor: 'Unwell', well: "Cushing's signs resolved", hc: "Cushing's signs persist" },
  patient: '🐾 Patient', name: 'Name', breed: 'Breed', sex: 'Sex', age: 'Age', select: 'Select',
  namePh: 'e.g. Coco', breedPh: 'e.g. Poodle', agePh: 'e.g. 9 y',
  sexes: { '남': 'Male', '중성화 남': 'Male (neutered)', '여': 'Female', '중성화 여': 'Female (spayed)' },
  inputActh: '🧪 ACTH stimulation test', inputPre: '💉 Pre-pill cortisol',
  appetite: '① Appetite', decHint: '(vomiting, diarrhea, weakness)', incHint: '(polyphagia, panting)',
  pupdTitle: '② Polyuria/polydipsia (PU/PD)', cortisolTitle: pre => `③ ${pre} cortisol`,
  analyze: 'Analyze', saveImg: 'Save result report image',
  resultTitle: '📊 Analysis report', method: 'Test', clinical: 'Clinical status', cortisol: 'Cortisol',
  recheckTitle: 'Action based on recheck result',
  disclaimer: "※ Based on Ettinger's Textbook of Veterinary Internal Medicine, 9th ed. The final decision rests with the attending veterinarian's clinical judgment.",
};

export const CUSHING_TEXT = { ko, en };
