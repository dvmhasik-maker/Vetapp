// 마취 전 평가 화면 문구 — 한국어 원문을 키로 영어를 찾는다
import { useLang } from '../../../i18n/lang';

const UI_EN: Record<string, string> = {
  // form
  '🐶 강아지': '🐶 Dog', '🐱 고양이': '🐱 Cat', '🐾 환자 정보': '🐾 Patient', '이름': 'Name', '품종': 'Breed', '예: 초코': 'e.g. Coco', '예: 말티즈': 'e.g. Maltese',
  '체중': 'Body weight', '단두종': 'Brachycephalic', '불독, 퍼그, 페르시안 등': 'Bulldog, Pug, Persian, etc.',
  '🩺 시술 · 기저 질환': '🩺 Procedure · underlying disease', '응급 시술': 'Emergency procedure', '수술 없이 생존 어려움': 'Not expected to survive without surgery',
  '심장 질환 병기': 'Heart disease stage', '없음': 'None', 'C (조절 중)': 'C (controlled)', '현재 심부전 / D': 'Current CHF / D',
  '심장 질환 종류': 'Heart disease type', '기타': 'Other', '호흡기 질환': 'Respiratory disease', '경도': 'Mild', '중등도': 'Moderate', '호흡곤란': 'Respiratory distress',
  '만성 신장 질환': 'Chronic kidney disease', '간 질환': 'Liver disease', '기능 저하': 'Reduced function', '간부전': 'Liver failure',
  '당뇨': 'Diabetes', '조절 중': 'Controlled', '불안정 · 케톤산증': 'Unstable · ketoacidosis', '기타 내분비 질환': 'Other endocrine disease', '쿠싱 · 갑상선 등': "Cushing's, thyroid, etc.",
  '미조절': 'Uncontrolled', '발작 질환': 'Seizure disorder', '역류 병력 · 위험': 'History/risk of regurgitation', '탈수 · 쇼크': 'Dehydration · shock', '탈수': 'Dehydration', '쇼크': 'Shock', '임신': 'Pregnancy',
  '🧪 혈액검사': '🧪 Bloodwork', '입력한 항목만 평가': 'Only entered values are assessed', '💓 활력징후': '💓 Vital signs',
  '심박수': 'Heart rate', '호흡수': 'Respiratory rate', '회/분': '/min', '체온': 'Temperature', '초': 's', '수축기 혈압': 'Systolic BP',
  '마취 전 평가 실행': 'Run pre-anesthetic assessment', '평가 리포트 이미지 저장': 'Save report image', '응급약 용량만 이미지 저장': 'Save emergency drug doses only',
  '필수': 'Required', '선택': 'Select', '있음': 'Yes', '나이': 'Age', '나이 (년)': 'Age (years)', '년': 'y', '나이 (개월)': 'Age (months)', '개월': 'mo',
  // result
  '📋 마취 전 평가 리포트': '📋 Pre-anesthetic report', '품종 -': 'breed -', '평가일': 'Date', '강아지': 'Dog', '고양이': 'Cat',
  '※ 본 평가는 참고용이며, 최종 마취 계획은 수의사의 판단에 따라 결정되어야 합니다.': '※ For reference only. The final anesthetic plan must be decided by the attending veterinarian.',
  'ASA 신체상태 등급': 'ASA physical status', ' · 응급': ' · emergency', '수의사 조정 (자동 제안: ASA ': 'Adjusted by veterinarian (suggested: ASA ', '최종 등급': 'Final grade', '자동 제안': 'Suggested',
  '건강한 환자': 'Normal healthy patient', '경미한 전신 질환, 기능 제한 없음': 'Mild systemic disease, no functional limitation',
  '중등도 전신 질환, 기능 제한 있음': 'Moderate systemic disease with functional limitation', '생명을 위협하는 중증 전신 질환': 'Severe systemic disease that is a constant threat to life',
  '수술 없이는 생존이 어려운 위독 상태': 'Moribund, not expected to survive without the procedure',
  '검사 · 활력 이상': 'Abnormal labs · vitals', '입력한 값 중 참고범위를 벗어난 항목이 없습니다.': 'No entered values are outside the reference range.', '참고': 'Ref',
  '참고범위는 일반값이며 검사기관마다 다를 수 있습니다.': 'Reference ranges are general values and vary by laboratory.',
  '프로토콜 조정': 'Protocol adjustments', '특별한 조정 사항이 없습니다. 표준 프로토콜과 모니터링을 적용합니다.': 'No specific adjustments. Use a standard protocol and monitoring.',
  '권장 검사': 'Recommended tests', '금식 · 수액': 'Fasting · fluids', '물': 'Water', '음식': 'Food',
  'AAHA 2020 마취 가이드라인 금식표 기준': 'Based on the AAHA 2020 anesthesia guidelines fasting table', '💧 수액 속도는 수액 계산기에서 계산하기 →': '💧 Calculate the fluid rate in the fluid therapy calculator →',
  '응급약 용량': 'Emergency drug doses', '약물 · 적응증': 'Drug · indication', '용량 · 농도': 'Dose · concentration', '투여량': 'Amount', '주입량': 'Volume',
  'CPR 약물': 'CPR drugs', '길항제': 'Reversal agents', '제세동': 'Defibrillation',
  'RECOVER 2024 CPR 가이드라인 기준 (MSD Veterinary Manual 표). 주입량은 표시된 농도 기준이므로 병원 보유 제제의 농도를 꼭 확인하세요.': 'Based on the RECOVER 2024 CPR guidelines (MSD Veterinary Manual table). Volumes assume the listed concentrations — always check your products.',
  // page / logic
  '마취 전 평가': 'Pre-Anesthetic Assessment', 'ASA 등급 · 프로토콜 조정 · 금식 · 응급약 용량': 'ASA grade · protocol adjustments · fasting · emergency drugs',
  '체중을 입력해 주세요. 응급약 용량 계산에 필요합니다.': 'Please enter body weight — it is needed for emergency drug doses.',
  '마취전평가': 'PreAnesthetic', '응급약용량': 'EmergencyDrugs',
};

export const useTr = () => {
  const en = useLang() === 'en';
  return (s: string) => (en ? UI_EN[s] ?? s : s);
};
