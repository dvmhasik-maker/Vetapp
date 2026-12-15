// 심초음파 화면 문구 — 한국어 원문을 키로 영어를 찾는다
import { useLang } from '../../../i18n/lang';

const UI_EN: Record<string, string> = {
  // page/form
  '🐶 강아지': '🐶 Dog', '🐱 고양이': '🐱 Cat', '🐾 환자 정보': '🐾 Patient', '이름': 'Name', '품종': 'Breed', '성별': 'Sex', '나이': 'Age', '선택': 'Select',
  '예: 초코': 'e.g. Coco', '예: 말티즈': 'e.g. Maltese', '예: 5세': 'e.g. 5 y', '예: 5.0': 'e.g. 5.0',
  '남': 'Male', '중성화 남': 'Male (neutered)', '여': 'Female', '중성화 여': 'Female (spayed)',
  '심장 초음파 분석 실행': 'Run echocardiographic analysis', '분석 결과 리포트 이미지 저장': 'Save result report image',
  '⚖️ 기본 정보': '⚖️ Basic information', '체중 (kg)': 'Body weight (kg)',
  'LVOT 길이 (cm)': 'LVOT diameter (cm)', 'Ao 직경 (cm)': 'Ao diameter (cm)', 'PV 속도 (m/s)': 'PV velocity (m/s)', 'PR 속도 (m/s)': 'PR velocity (m/s)',
  'TR 속도 (m/s)': 'TR velocity (m/s)', 'AV 속도 (m/s)': 'AV velocity (m/s)',
  // cat form
  '🫀 심초음파 측정': '🫀 Echocardiographic measurements', 'LV 형태': 'LV morphology', '이완기말, 가장 두꺼운 부위': 'End-diastole, thickest segment',
  'LA 지름 (cm)': 'LA diameter (cm)', '수축기말': 'End-systole', 'LA/LAA 혈전': 'LA/LAA thrombus', 'RA·RV 심한 확장': 'Severe RA/RV dilation', 'ARVC 감별': 'ARVC differential',
  '심내막 반흔 (가교)': 'Endocardial scar (bridging)', 'RCM 심내막형': 'RCM endomyocardial', '국소 벽 얇아짐·운동 저하 (경색·섬유화 부위)': 'Regional wall thinning/hypokinesis (infarction/fibrosis)',
  'LVOT 지름 (cm)': 'LVOT diameter (cm)', '승모판 수축기 전방운동': 'Systolic anterior motion of the mitral valve', 'PM (유두근)': 'PM (papillary muscles)',
  'LAA 박출 속도 (m/s)': 'LAA velocity (m/s)', 'E/A 융합 시 비워두기': 'Leave blank if E/A fused', 'MR 속도 (m/s)': 'MR velocity (m/s)',
  'LVOT 최고속도 (m/s)': 'LVOT peak velocity (m/s)', 'CW · DLVOTO 판정': 'CW · DLVOTO assessment', '고급 측정 (선택) — ET · PEP': 'Advanced measurements (optional) — ET · PEP',
  'HCM 소인': 'Predisposed to HCM', '호발 품종·가족력·유전자 변이': 'Predisposed breed, family history, genetic variant',
  '🩺 임상 정보': '🩺 Clinical information', 'Stage C·D 판정에 사용': 'Used for stage C/D', '울혈성 심부전 (CHF)': 'Congestive heart failure (CHF)', '폐수종·흉수': 'Pulmonary edema / pleural effusion',
  '없음': 'None', '현재': 'Current', '과거': 'Past', '있음': 'Yes',
  '대동맥 혈전색전증 (ATE) 병력': 'History of aortic thromboembolism (ATE)', '표준 치료 불응': 'Refractory to standard therapy',
  '안정·수면 호흡수 (회/분)': 'Resting/sleeping respiratory rate (/min)', '갤럽음': 'Gallop sound', '부정맥': 'Arrhythmia', '실신': 'Syncope',
  // results
  '항목': 'Index', '정상범위': 'Normal range', '측정값': 'Measured', '해석': 'Interpretation', '정상': 'Normal',
  '📊 분석 결과 리포트': '📊 Analysis report', '🐾 환자 정보 요약': '🐾 Patient summary', '종': 'Species', '강아지': 'Dog', '고양이': 'Cat', '진단일': 'Date',
  '※ 본 분석은 ACVIM 가이드라인을 기준으로 하며, 최종 진단은 수의사의 전문적 판단하에 결정되어야 합니다.': '※ Based on ACVIM guidelines. The final diagnosis must be made by the veterinarian’s professional judgment.',
  'ACVIM 2020 원문 수치 ·': 'ACVIM 2020 consensus values ·', '관례값': 'Literature', '원문은 정성적 표현만 제시하여 문헌 관례값 적용': 'consensus gives qualitative criteria only, so commonly used literature values are applied',
  '정상 (< 5 mm)': 'Normal (< 5 mm)', '회색지대 (5–6 mm)': 'Gray zone (5–6 mm)', '비대 (≥ 6 mm)': 'Hypertrophy (≥ 6 mm)', '미측정': 'Not measured',
  '표현형': 'Phenotype', 'ACVIM 병기': 'ACVIM stage', 'LV 벽두께': 'LV wall thickness', '좌심방': 'Left atrium', '이완기능': 'Diastolic function', 'LVOT 압력차': 'LVOT gradient',
  '경도 확장': 'Mildly enlarged', '중등도 확장': 'Moderately enlarged', '중증 확장': 'Severely enlarged',
  '정상 기준': 'Reference', '파랑 = 기준 미만 · 빨강 = 기준 초과 · 회색 = 참고값 없음': 'Blue = below reference · red = above reference · gray = no reference',
  '급사': 'Sudden death', '위험 인자': 'Risk factors', '혈전색전증(ATE) 고위험 — 항혈전 요법 권장': 'High risk of thromboembolism (ATE) — antithrombotic therapy recommended',
  '입력된 값에서 확인된 위험 인자가 없습니다. 미측정 항목은 평가되지 않았습니다.': 'No risk factors identified from the entered values. Unmeasured items were not assessed.',
  '권고 사항': 'Recommendations', '현재 병기에서 특별한 치료 권고가 없습니다.': 'No specific treatment is recommended at the current stage.',
  '용량은 ACVIM 2020 원문 기준입니다. 최종 처방은 수의사가 판단해야 합니다.': 'Doses are from the ACVIM 2020 consensus. Final prescribing rests with the veterinarian.',
  'ACVIM 2020 원문 수치': 'ACVIM 2020 consensus value', '원문은 정성적 표현 — 문헌 관례값': 'Consensus is qualitative — literature value',
  // page
  '반려동물 심초음파 분석기': 'Echocardiography Analyzer for Dogs & Cats', '심장 초음파 지표 계산 및 해석': 'Calculate and interpret echocardiographic indices',
};

export const useTr = () => {
  const en = useLang() === 'en';
  return (s: string) => (en ? UI_EN[s] ?? s : s);
};
