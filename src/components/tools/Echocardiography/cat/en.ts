// 고양이 심초음파 분석 결과(한국어)를 영어로 — 판정 로직과 기준값은 한 곳(한국어 원본)만 유지
import type { CatAnalysis } from './types';

const MAP: Record<string, string> = {
  // severity
  '미측정': 'not measured', '정상': 'normal', '경도 확장': 'mildly enlarged', '중등도 확장': 'moderately enlarged', '중증 확장': 'severely enlarged',
  '좌심방 측정값 없음': 'No left atrial measurement',
  // phenotype labels
  'HCM (비대성 심근병증)': 'HCM (hypertrophic cardiomyopathy)', 'RCM — 심내막형 (endomyocardial)': 'RCM — endomyocardial form',
  'RCM — 심근형 (myocardial)': 'RCM — myocardial form', 'DCM (확장성 심근병증)': 'DCM (dilated cardiomyopathy)',
  'ARVC (부정맥 유발성 우심실 심근병증)': 'ARVC (arrhythmogenic right ventricular cardiomyopathy)', '비특이 표현형 (NCM)': 'Nonspecific phenotype (NCM)',
  '판정 보류 — 벽두께 회색지대': 'Equivocal — wall thickness gray zone', '판정 불가': 'Cannot be determined',
  // phenotype descriptions
  '확장되지 않은 LV에서 미만성 또는 국소성 벽두께 증가': 'Diffuse or regional increased LV wall thickness with a non-dilated LV chamber',
  '심내막 반흔(대개 중격–자유벽 가교)으로 중간 LV 폐쇄 가능, LA 또는 양심방 확장 동반': 'Endocardial scar (usually bridging the septum and free wall) that may obstruct the mid-LV, with LA or biatrial enlargement',
  'LV 크기·벽두께 정상, LA 또는 양심방 확장': 'Normal LV dimensions and wall thickness with LA or biatrial enlargement',
  '진행성 심실 확장을 동반한 LV 수축기능 저하, 벽두께 정상 또는 감소, 심방 확장': 'LV systolic dysfunction with progressive ventricular dilation, normal or thin walls, atrial dilation',
  '심한 RA·RV 확장, 흔히 RV 수축기능 저하와 RV 벽 얇아짐 동반 (좌심도 침범 가능)': 'Severe RA and RV dilation, often with RV systolic dysfunction and RV wall thinning (left heart may be involved)',
  '다른 표현형으로 설명되지 않는 심근병증 — 형태와 기능을 상세히 기술': 'Cardiomyopathy not fitting other phenotypes — describe morphology and function in detail',
  '벽두께 5–6 mm 회색지대 — 체격, 가족력, LA/LV 형태·기능, DLVOTO, 조직 도플러를 함께 해석하고 의심되면 추후 재평가': 'Wall thickness 5–6 mm gray zone — interpret with body size, family history, LA/LV morphology and function, DLVOTO and tissue Doppler; re-evaluate later if suspicious',
  '입력된 측정값에서 심근병증 표현형이 확인되지 않음': 'No cardiomyopathy phenotype identified from the entered measurements',
  '벽두께 측정값이 없어 표현형을 판정할 수 없음': 'No wall thickness measurement — phenotype cannot be determined',
  // phenotype notes
  '국소 벽 얇아짐·운동 저하 또는 수축기능 저하 동반 → 말기(end-stage) HCM 가능성': 'Regional wall thinning/hypokinesis or systolic dysfunction → possible end-stage HCM',
  '혈장 taurine 농도 확인 권장 (결핍 시 taurine 보충)': 'Check plasma taurine (supplement if deficient)',
  '회색지대 벽두께 + LA 확장 → HCM 가능성 높음, 추적 재평가 권장': 'Gray-zone wall thickness + LA enlargement → HCM likely; follow-up re-evaluation recommended',
  '2D 벽두께 미입력 — M-mode 값으로 판정 (M-mode는 국소 비대를 놓칠 수 있어 2D 측정 권장)': 'No 2D wall thickness — assessed from M-mode (M-mode can miss regional hypertrophy; 2D measurement recommended)',
  'DLVOTO는 고양이에서 불량 예후 인자가 아님 (ACVIM 2020)': 'DLVOTO is not a negative prognostic factor in cats (ACVIM 2020)',
  // stage labels
  '판정 보류': 'Equivocal', '해당 없음': 'Not applicable', 'Stage B (LA 미측정)': 'Stage B (LA not measured)',
  // stage reasons / advice
  'Clopidogrel 18.75 mg/cat PO q24h (ATE 예방)': 'Clopidogrel 18.75 mg/cat PO q24h (ATE prevention)',
  'Sirolimus 서방정(Felycin-CA1, 2025 FDA 조건부 승인) 0.3 mg/kg PO 주 1회 — 무증상 HCM의 심실비대 관리 옵션 (간질환·당뇨 환자 금기)': 'Sirolimus delayed-release (Felycin-CA1, FDA conditional approval 2025) 0.3 mg/kg PO once weekly — option for ventricular hypertrophy in subclinical HCM (contraindicated with liver disease or diabetes)',
  '표준 치료에 불응하는 CHF': 'CHF refractory to standard therapy',
  'Torsemide 0.1–0.2 mg/kg PO q24h (furosemide > 6 mg/kg/day 필요 시)': 'Torsemide 0.1–0.2 mg/kg PO q24h (when furosemide > 6 mg/kg/day is required)',
  'Spironolactone 1–2 mg/kg PO q12–24h 추가 고려': 'Consider adding spironolactone 1–2 mg/kg PO q12–24h',
  '전반적 LV 수축기능 저하 시 pimobendan, taurine 250 mg PO q12h 고려': 'With global LV systolic dysfunction, consider pimobendan and taurine 250 mg PO q12h',
  'ATE 병력': 'History of ATE',
  '급성기: 산소, butorphanol 진정, furosemide 1–2 mg/kg IV bolus 또는 CRI, 흉수 시 흉강천자': 'Acute: oxygen, butorphanol sedation, furosemide 1–2 mg/kg IV bolus or CRI; thoracocentesis for pleural effusion',
  '저심박출 소견이 있고 DLVOTO가 없으면 pimobendan 고려': 'Consider pimobendan if there is low output and no DLVOTO',
  '만성기: furosemide 0.5–2 mg/kg PO q8–12h (흔히 1–2 mg/kg q12h로 시작)': 'Chronic: furosemide 0.5–2 mg/kg PO q8–12h (often starting at 1–2 mg/kg q12h)',
  '재택 수면 호흡수 < 30회/분 유지 목표': 'Target home sleeping respiratory rate < 30 breaths/min',
  'DLVOTO가 없으면 pimobendan 0.625–1.25 mg/cat PO q12h 고려': 'If no DLVOTO, consider pimobendan 0.625–1.25 mg/cat PO q12h',
  '벽두께 5–6 mm 회색지대 — 심근병증 확진 전': 'Wall thickness 5–6 mm gray zone — cardiomyopathy not yet confirmed',
  '6–12개월 내 심초음파 재평가 권장': 'Repeat echocardiography within 6–12 months',
  '복합 심실 이소성 박동 시 atenolol 6.25 mg/cat PO q12h 또는 sotalol 10–20 mg/cat PO q12h': 'For complex ventricular ectopy: atenolol 6.25 mg/cat PO q12h or sotalol 10–20 mg/cat PO q12h',
  'ACEI·spironolactone·pimobendan은 무증상 단계에서 근거 없음': 'No evidence for ACEI, spironolactone or pimobendan in the subclinical stage',
  '재택 수면 호흡수 모니터링 교육': 'Teach owners to monitor sleeping respiratory rate at home',
  '일반적으로 치료 불필요 — 매년 좌심방 확장 진행 여부 재평가': 'Treatment generally not needed — re-evaluate LA size annually',
  '심한 DLVOTO 시 atenolol 고려 가능 (5년 생존율 개선 근거는 없음)': 'Atenolol may be considered for severe DLVOTO (no evidence of improved 5-year survival)',
  'LA:Ao 또는 LA 지름을 입력해야 B1/B2를 구분할 수 있습니다': 'Enter LA:Ao or LA diameter to distinguish B1 from B2',
  'HCM 소인(품종·가족력·유전자 변이) 있음, 심근 질환 증거 없음': 'Predisposed to HCM (breed, family history, genetic variant) without evidence of myocardial disease',
  '정기적인 심초음파 선별 검사': 'Regular echocardiographic screening',
  '벽두께 측정값이 없어 병기 판정 불가': 'No wall thickness measurement — stage cannot be determined',
  '심근병증 소견 없음': 'No evidence of cardiomyopathy',
  // risk factors
  '좌심방 기능 저하 (LA FS 감소)': 'Reduced LA function (decreased LA FS)', '좌심이 박출 속도 감소': 'Reduced LA appendage velocity',
  'SEC (자발 에코 대조, smoke)': 'SEC (spontaneous echo contrast, smoke)', '혈류 정체 소견': 'Blood stasis',
  '심장 내 혈전': 'Intracardiac thrombus', 'LA 또는 좌심이 혈전': 'LA or LA appendage thrombus',
  '극심한 LV 비대': 'Extreme LV hypertrophy', 'LV 수축기능 저하': 'LV systolic dysfunction',
  '국소 벽 얇아짐·운동 저하 (경색·섬유화 부위)': 'Regional wall thinning/hypokinesis (infarction/fibrosis)', '말기 리모델링 시사': 'Suggests end-stage remodeling',
  '제한성 이완기 충만': 'Restrictive diastolic filling', '갤럽음': 'Gallop sound', '청진 소견': 'Auscultation finding',
  '부정맥': 'Arrhythmia', '심실 이소성 박동 등': 'e.g. ventricular ectopy', '실신 병력': 'History of syncope', '급사 위험 인자': 'Risk factor for sudden death',
  // diastolic
  'MV E 값이 없습니다.': 'No MV E value.',
  '이완 지연 (impaired relaxation)': 'Impaired relaxation', '제한성 충만 (restrictive)': 'Restrictive filling',
  '가성정상 의심 (pseudonormal)': 'Possible pseudonormal', '정상 범위': 'Within normal limits',
  // flags
  'SAM (승모판 전엽 수축기 전방운동)': 'SAM (systolic anterior motion of the mitral valve)',
  'PV turbulence — 동적 RVOT 폐쇄(DRVOTO) 감별, 고양이에서 흔하고 대개 양성': 'PV turbulence — consider dynamic RVOT obstruction (DRVOTO), common and usually benign in cats',
  // measurement groups / labels
  '벽두께 (mm)': 'Wall thickness (mm)', 'LV 크기 · 수축기능': 'LV size · systolic function', '좌심방': 'Left atrium', '이완기능': 'Diastolic function',
  '유출로 · 판막': 'Outflow tracts · valves', '고급 (참고)': 'Advanced (reference)',
  'LA 지름': 'LA diameter', 'LAA 박출 속도': 'LAA velocity', 'LVOT 최고속도': 'LVOT peak velocity', 'LVOT 압력차': 'LVOT gradient',
  'AV 속도': 'AV velocity', 'PV 속도': 'PV velocity', 'PR 속도': 'PR velocity', 'MR 속도': 'MR velocity', 'TR 속도': 'TR velocity',
};

const SEV = '(미측정|정상|경도 확장|중등도 확장|중증 확장)';
const sev = (s: string) => MAP[s] ?? s;

const RULES: [RegExp, (...m: string[]) => string][] = [
  [new RegExp(`^LA:Ao (.+) \\(${SEV}\\)$`), (v, s) => `LA:Ao ${v} (${sev(s)})`],
  [new RegExp(`^LA 지름 (.+) mm \\(${SEV}\\)$`), (v, s) => `LA diameter ${v} mm (${sev(s)})`],
  [/^안정 시 호흡수 (.+)회\/분 \(> (.+)\) — CHF 여부 평가 필요 \(흉부 방사선·POCUS\)$/, (r, c) => `Resting respiratory rate ${r} breaths/min (> ${c}) — evaluate for CHF (thoracic radiographs, POCUS)`],
  [/^CHF 현재 있음 \(증상이 소실돼도 C 유지\)$/, () => 'Current CHF (remains stage C even if signs resolve)'],
  [/^CHF 병력 있음 \(증상이 소실돼도 C 유지\)$/, () => 'History of CHF (remains stage C even if signs resolve)'],
  [new RegExp(`^무증상 심근병증 \\+ 좌심방 ${SEV}$`), s => `Subclinical cardiomyopathy + left atrium ${sev(s)}`],
  [/^단, 추가 위험 인자 (\d+)개 동반 → 위험도 상향\(B2 수준 관리\) 고려$/, n => `However, ${n} additional risk factor(s) present → consider managing as higher risk (B2 level)`],
  [new RegExp(`^좌심방 ${SEV}$`), s => `Left atrium ${sev(s)}`],
  [/^최대 벽두께 (.+) mm \(≥ 9 mm\)$/, v => `Maximum wall thickness ${v} mm (≥ 9 mm)`],
  [/^(.+) — 좌심방압 상승 시사$/, d => `${d} — suggests elevated LA pressure`],
  [/^A파 미측정 또는 E\/A 융합(.*) — 심박이 느려진 상태에서 재측정 권장$/, hr => `A wave not measured or E/A fusion${hr} — remeasure at a slower heart rate`],
  [/^(.+) · DLVOTO 동반 \(HOCM\)$/, l => `${tr(l)} · with DLVOTO (HOCM)`],
];

export const tr = (s: string): string => {
  if (MAP[s]) return MAP[s];
  for (const [re, fn] of RULES) {
    const m = s.match(re);
    if (m) return fn(...m.slice(1));
  }
  // "HCM (비대성 심근병증) — Diffuse symmetric, PM ..." 처럼 접미가 붙은 표현형 라벨
  const dash = s.indexOf(' — ');
  if (dash > 0 && MAP[s.slice(0, dash)]) return `${MAP[s.slice(0, dash)]} — ${s.slice(dash + 3)}`;
  return s;
};

/** 분석 결과 전체를 영어로 */
export const catToEnglish = (c: CatAnalysis): CatAnalysis => ({
  ...c,
  la: { ...c.la, basis: c.la.basis.split(' · ').map(tr).join(' · ') },
  phenotype: { ...c.phenotype, label: tr(c.phenotype.label), description: tr(c.phenotype.description), notes: c.phenotype.notes.map(tr) },
  stage: { ...c.stage, label: tr(c.stage.label), reasons: c.stage.reasons.map(r => r.split(' · ').map(tr).join(' · ')), advice: c.stage.advice.map(tr) },
  riskFactors: c.riskFactors.map(f => ({ ...f, label: tr(f.label), detail: f.detail.split(' · ').map(tr).join(' · ') })),
  diastolic: { ...c.diastolic, pattern: tr(c.diastolic.pattern), detail: tr(c.diastolic.detail) },
  measurements: c.measurements.map(m => ({ ...m, label: tr(m.label), group: tr(m.group) })),
  flags: c.flags.map(tr),
});
