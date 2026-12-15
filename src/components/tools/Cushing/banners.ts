// 쿠싱(트릴로스탄 모니터링) 판정 배너 — 판정 키별 ko/en 문구
import type { CushingResult } from './types';
import type { Lang } from '../../../i18n/lang';

export type BannerKey =
  | 'acthPoorLow' | 'acthPoorHigh' | 'acthWellTarget' | 'acthWellLow' | 'acthWellHigh' | 'acthHcLow' | 'acthHcHigh'
  | 'preHcHigh' | 'preHcMid' | 'preHcLow' | 'prePoor' | 'preWellZero' | 'preWellLow' | 'preWellTarget' | 'preWellHigh';

type Banner = CushingResult['banner'];
type Recheck = NonNullable<Banner['recheckTable']>[number];
type Text = { label: string; actions: string[]; recheck?: string[] };

/** 문구와 무관한 공통 값 (테마·아이콘·영문 노트·재검 범위) */
const BASE: Record<BannerKey, Omit<Banner, 'label' | 'actions' | 'recheckTable'> & { recheck?: Omit<Recheck, 'action'>[] }> = {
  acthPoorLow: { theme: 'red', icon: '🚨', note: 'Post cortisol < 1.5 ug/dL + over-dosing signs → Discontinue trilostane 2-4 weeks; give 0.9% NaCl IV + glucocorticoid if azotemia/hyperkalemia present; recheck in 1 month',
    recheck: [{ range: '< 1.5 ug/dL', theme: 'red' }, { range: '1.5–10 ug/dL', theme: 'blue' }, { range: '> 10 ug/dL', theme: 'orange' }] },
  acthPoorHigh: { theme: 'purple', icon: '🔍', note: 'Post cortisol ≥ 1.5 ug/dL + over-dosing signs → Discontinue trilostane 5-7 days; hypoadrenocorticism unlikely; investigate other diseases, possible complications; recheck' },
  acthWellTarget: { theme: 'green', icon: '✅', note: 'Well controlled + cortisol target range → Dosage unchanged' },
  acthWellLow: { theme: 'orange', icon: '⚠️', note: 'Well controlled + cortisol < 1.5 ug/dL → Hold 5-7 days, then reduce dose 25-50%, recheck in 2-4 weeks',
    recheck: [{ range: '< 1.5 ug/dL', theme: 'blue' }, { range: '1.5–5.5 ug/dL', theme: 'green' }, { range: '> 5.5 ug/dL', theme: 'orange' }] },
  acthWellHigh: { theme: 'orange', icon: '⚠️', note: 'Well controlled + cortisol > 5.5 ug/dL → Dosage unchanged, monitor for recurrence' },
  acthHcLow: { theme: 'yellow', icon: '🔎', note: 'HC signs + post cortisol ≤ 5.5 ug/dL → Do NOT increase dose; suspect short duration of action, consider split (BID) dosing or further testing' },
  acthHcHigh: { theme: 'red', icon: '🔺', note: 'HC signs + post cortisol > 5.5 ug/dL → Increase dosage 25-50%, recheck in 2-4 weeks; do not increase further at the very next recheck' },
  preHcHigh: { theme: 'red', icon: '🔺', note: 'HC signs present + pre-pill cortisol ≥ 5.5 ug/dL → Increase dosing frequency or increase dosage' },
  preHcMid: { theme: 'orange', icon: '🔄', note: 'HC signs + pre-pill cortisol 1.5 ~ 5.5 ug/dL → Re-evaluate. Consider a small dosage increase' },
  preHcLow: { theme: 'purple', icon: '🔍', note: 'HC signs + pre-pill cortisol < 1.5 ug/dL → Re-evaluate. Consider lower dosage' },
  prePoor: { theme: 'purple', icon: '🔍', note: 'Poor sign + Pre-pill cortisol evaluation needed' },
  preWellZero: { theme: 'red', icon: '🚨', note: 'pre-pill cortisol = 0 → Trilostane stop & ACTH stimulation test' },
  preWellLow: { theme: 'yellow', icon: '⚠️', note: 'HC resolved + pre-pill cortisol 0 < Cortisol ≤ 1.5 ug/dL → Re-evaluate. Consider lower dosage' },
  preWellTarget: { theme: 'green', icon: '✅', note: 'HC resolved + pre-pill cortisol 1.5 ~ 5.5 ug/dL → Continue at current dosage' },
  preWellHigh: { theme: 'orange', icon: '📈', note: 'HC resolved + pre-pill cortisol > 5.5 ug/dL → Re-evaluate. Consider a small dosage increase' },
};

const KO: Record<BannerKey, Text> = {
  acthPoorLow: { label: 'Trilostane 중단 (2~4주) · 부신피질기능저하증 가능성', actions: ['2~4주간 Trilostane 중단', '요독증 또는 고칼륨혈증 존재 시 0.9% NaCl IV + Glucocorticoid 투여', '한 달 후 재검사'],
    recheck: ['부신괴사', '투약 중단 → 1달 후 재검사, 이후 3달마다 재검사', '식욕증가/PU·PD 확인 → 복용량 25~50% 감량 후 재투약'] },
  acthPoorHigh: { label: 'Trilostane 중단 (5~7일) · 다른 원인 감별 필요', actions: ['5~7일간 Trilostane 중단', "부신피질기능저하증(Addison's disease) 가능성은 낮음", '다른 질환 및 합병증 감별 진단 시행 (합병증 가능성 있음)', '재검사'] },
  acthWellTarget: { label: '현재 용량 유지', actions: ['현재 Trilostane 용량 유지', 'Post cortisol이 목표 범위 내 (1.5~5.5 ug/dL)', '증상 재발 여부 정기 모니터링 권장'] },
  acthWellLow: { label: '용량 감량 고려 (5~7일 휴약 후 25~50% 감량)', actions: ['임상적으로 잘 조절되고 있으나 cortisol이 목표보다 낮음 (과억제 가능성)', '5~7일간 Trilostane 휴약', '이후 25~50% 감량하여 2~4주 재투약', '2~4주 후 재검사'],
    recheck: ['투약 중단 → 1달 후 재검사, 이후 3달마다 재검사', '용량 그대로', '용량 그대로 · 재발여부(임상증상) 주의깊게 모니터'] },
  acthWellHigh: { label: '용량 유지 · 재발 모니터링', actions: ['임상적으로 잘 조절되고 있으나 cortisol이 목표보다 높음', '현재 용량 유지', '증상 재발 여부 주의 깊게 모니터링', '증상 재발 시 용량 25~50% 증량 고려'] },
  acthHcLow: { label: '증량 대신 재평가 · 작용시간 부족 가능성', actions: ['Cushing 증상은 잔존하나 cortisol은 목표 범위 이내 → 용량 증량은 권장되지 않음 (과억제 위험)', 'Trilostane 작용 시간이 짧을 가능성', 'Pre-trilostane ACTH 검사 또는 Pre-trilostane UCCR 검사 고려', '하루 용량을 나누어(BID) 투여하는 방법 고려', '2~4주 후 재평가'] },
  acthHcHigh: { label: '용량 증량 필요 (25~50%)', actions: ['Cushing 증상 잔존 + cortisol 목표 범위 초과', 'Trilostane 용량 25~50% 증량', '2~4주 후 재평가', '단, 바로 다음 재검에서는 추가 증량하지 말 것'] },
  preHcHigh: { label: '투여 빈도 또는 용량 증량 (25~50%)', actions: ['Cushing 증상이 잔존하고 Pre-pill cortisol ≥ 5.5 ug/dL', '투여 빈도 증가(SID→BID) 또는 용량 25~50% 증량 검토', '증량하여 10일 후 재평가'] },
  preHcMid: { label: '재평가 · 소량 증량 고려 (10~25%)', actions: ['Cushing 증상 잔존, cortisol이 중간 범위 (1.5 ~ 5.5 ug/dL)', '재평가 후 10~25% 소량 증량 고려', '증량하여 10일 후 재평가'] },
  preHcLow: { label: '재평가 · 소량 감량 고려 (10~25%)', actions: ['Cushing 증상이 있으나 Pre-pill cortisol이 낮음 (< 1.5 ug/dL)', '과용량 가능성 재평가', '10~25% 소량 감량 고려', '감량하여 10일 후 재평가'] },
  prePoor: { label: 'Trilostane 중단 · 다른 원인 감별 필요', actions: ['Trilostane 중단', '식욕 부진 등 이상 증상에 대한 정밀 검사 시행', '부신피질기능저하증 가능성 확인'] },
  preWellZero: { label: '즉각적인 재평가 필요', actions: ['Pre-pill cortisol = 0 ug/dL', 'ACTH Stimulation Test (Pre & Post) 즉시 시행', 'Trilostane 중단 및 부신피질기능저하증 처치 고려'] },
  preWellLow: { label: '재평가 · 감량 고려 (10~25%)', actions: ['Cushing 증상 소실되었으나 Pre-pill cortisol이 낮음 (0 < Cortisol ≤ 1.5 ug/dL)', '과용량 가능성 평가', '10~25% 소량 감량 고려', '감량하여 10일 후 재평가'] },
  preWellTarget: { label: '현재 용량 유지', actions: ['Cushing 증상 소실 + Pre-pill cortisol 목표 범위 내 (1.5 ~ 5.5 ug/dL)', '현재 Trilostane 용량 유지', '3개월 후 재평가'] },
  preWellHigh: { label: '소량 증량 고려 (10~25%)', actions: ['Cushing 증상은 소실되었으나 Pre-pill cortisol이 목표보다 높음 (> 5.5 ug/dL)', '10~25% 소량 증량 고려', '증량하여 10일 후 재평가'] },
};

const EN: Record<BannerKey, Text> = {
  acthPoorLow: { label: 'Stop trilostane (2–4 weeks) · possible hypoadrenocorticism', actions: ['Stop trilostane for 2–4 weeks', 'If azotemia or hyperkalemia: 0.9% NaCl IV + glucocorticoid', 'Recheck in 1 month'],
    recheck: ['Adrenal necrosis', 'Withhold → recheck in 1 month, then every 3 months', 'If polyphagia/PU·PD → restart at a 25–50% lower dose'] },
  acthPoorHigh: { label: 'Stop trilostane (5–7 days) · investigate other causes', actions: ['Stop trilostane for 5–7 days', "Hypoadrenocorticism (Addison's disease) unlikely", 'Investigate other diseases and complications', 'Recheck'] },
  acthWellTarget: { label: 'Continue current dose', actions: ['Continue the current trilostane dose', 'Post cortisol is within the target range (1.5–5.5 ug/dL)', 'Monitor regularly for recurrence of signs'] },
  acthWellLow: { label: 'Consider dose reduction (hold 5–7 days, then reduce 25–50%)', actions: ['Clinically well controlled, but cortisol is below target (possible oversuppression)', 'Hold trilostane for 5–7 days', 'Then restart at a 25–50% lower dose for 2–4 weeks', 'Recheck in 2–4 weeks'],
    recheck: ['Withhold → recheck in 1 month, then every 3 months', 'Dose unchanged', 'Dose unchanged · monitor closely for recurrence of signs'] },
  acthWellHigh: { label: 'Continue dose · monitor for recurrence', actions: ['Clinically well controlled, but cortisol is above target', 'Continue the current dose', 'Monitor closely for recurrence of signs', 'If signs recur, consider increasing the dose by 25–50%'] },
  acthHcLow: { label: 'Re-evaluate rather than increase · possible short duration of action', actions: ["Cushing's signs persist but cortisol is within target → dose increase not recommended (risk of oversuppression)", 'Trilostane may have a short duration of action', 'Consider a pre-trilostane ACTH stimulation test or pre-trilostane UCCR', 'Consider splitting the daily dose (BID)', 'Re-evaluate in 2–4 weeks'] },
  acthHcHigh: { label: 'Increase dose (25–50%)', actions: ["Cushing's signs persist + cortisol above target", 'Increase trilostane by 25–50%', 'Re-evaluate in 2–4 weeks', 'Do not increase further at the very next recheck'] },
  preHcHigh: { label: 'Increase frequency or dose (25–50%)', actions: ["Cushing's signs persist and pre-pill cortisol ≥ 5.5 ug/dL", 'Consider increasing frequency (SID→BID) or the dose by 25–50%', 'Re-evaluate 10 days after the change'] },
  preHcMid: { label: 'Re-evaluate · consider a small increase (10–25%)', actions: ["Cushing's signs persist, cortisol in the intermediate range (1.5–5.5 ug/dL)", 'After re-evaluation, consider a small 10–25% increase', 'Re-evaluate 10 days after the change'] },
  preHcLow: { label: 'Re-evaluate · consider a small reduction (10–25%)', actions: ["Cushing's signs present but pre-pill cortisol is low (< 1.5 ug/dL)", 'Re-evaluate for possible overdose', 'Consider a small 10–25% reduction', 'Re-evaluate 10 days after the change'] },
  prePoor: { label: 'Stop trilostane · investigate other causes', actions: ['Stop trilostane', 'Work up abnormal signs such as inappetence', 'Rule out hypoadrenocorticism'] },
  preWellZero: { label: 'Immediate re-evaluation needed', actions: ['Pre-pill cortisol = 0 ug/dL', 'Perform an ACTH stimulation test (pre & post) immediately', 'Stop trilostane and consider treating hypoadrenocorticism'] },
  preWellLow: { label: 'Re-evaluate · consider reduction (10–25%)', actions: ["Cushing's signs resolved but pre-pill cortisol is low (0 < cortisol ≤ 1.5 ug/dL)", 'Evaluate for possible overdose', 'Consider a small 10–25% reduction', 'Re-evaluate 10 days after the change'] },
  preWellTarget: { label: 'Continue current dose', actions: ["Cushing's signs resolved + pre-pill cortisol within target (1.5–5.5 ug/dL)", 'Continue the current trilostane dose', 'Re-evaluate in 3 months'] },
  preWellHigh: { label: 'Consider a small increase (10–25%)', actions: ["Cushing's signs resolved but pre-pill cortisol is above target (> 5.5 ug/dL)", 'Consider a small 10–25% increase', 'Re-evaluate 10 days after the change'] },
};

export const buildBanner = (key: BannerKey, lang: Lang): Banner => {
  const base = BASE[key];
  const text = (lang === 'en' ? EN : KO)[key];
  return {
    theme: base.theme,
    icon: base.icon,
    note: base.note,
    label: text.label,
    actions: text.actions,
    recheckTable: base.recheck?.map((r, i) => ({ ...r, action: text.recheck?.[i] ?? '' })),
  };
};
