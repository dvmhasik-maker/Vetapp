// 개 심초음파 판정 문구 영어 — 기준값은 useEchoLogic 한 곳에서만 관리
import type { EchoResultItem } from './types';

const MAP: Record<string, string> = {
  '정상': 'Normal', 'DMVD 의심': 'DMVD suspected', 'LV 충만기압 감소': 'Decreased LV filling pressure',
  'LV 충만기압 증가 (1.25이상→DMVD)': 'Increased LV filling pressure (≥ 1.25 → DMVD)', '경미한 MR': 'Mild MR', 'MR 존재': 'MR present',
  'LV 충만기압 증가 (2.5이상→DMVD)': 'Increased LV filling pressure (≥ 2.5 → DMVD)', 'LA 비대': 'LA enlargement',
  'Preload 증가 / 수축능력 저하': 'Increased preload / reduced contractility', 'Afterload 증가 & 수축능력 저하': 'Increased afterload & reduced contractility',
  '경도~중등도 저하 (FS 감소)': 'Mild–moderate reduction (low FS)', '중증 저하 (FS 감소)': 'Severe reduction (low FS)', '과역동성 (Hyperdynamic)': 'Hyperdynamic',
  '수축능력 저하 (EPSS 증가)': 'Reduced contractility (increased EPSS)', '수축능력 저하': 'Reduced contractility', '심실 수축 기능 저하': 'Reduced ventricular systolic function',
  '심박출량 저하': 'Reduced cardiac output', '정상 이상': 'Normal or above',
  '이완기능부전 stage 1': 'Diastolic dysfunction stage 1', '이완기능부전 stage 3': 'Diastolic dysfunction stage 3', '이완기능부전 stage 1b 이상': 'Diastolic dysfunction stage 1b or higher',
  '경미한 폐동맥 확장': 'Mild pulmonary artery dilation', '명확한 폐동맥 확장': 'Clear pulmonary artery dilation', 'PAH 의심': 'PH suspected',
  'PAH 강력히 의심 (특이도 높음)': 'PH strongly suspected (high specificity)', 'PAH 중등도 가능성 (추가 소견 확인)': 'Intermediate probability of PH (check other signs)',
  'PAH 고확률 (수축기)': 'High probability of PH (systolic)', 'PAH (이완기) / PDA': 'PH (diastolic) / PDA',
  '우심실 수축기능 저하 (중증 PH 의심)': 'Reduced RV systolic function (severe PH suspected)',
  'AS 의심 (경계/애매)': 'AS suspected (borderline)', 'AS 의심 (경증)': 'AS suspected (mild)', 'AS 의심 (중등도)': 'AS suspected (moderate)', '중증 AS 의심': 'Severe AS suspected',
  'PS 의심 (경증)': 'PS suspected (mild)', 'PS 의심 (중등도)': 'PS suspected (moderate)', '중증 PS 의심': 'Severe PS suspected',
  'TR 속도': 'TR velocity', 'PR 속도': 'PR velocity', 'AV 속도 (대동맥협착)': 'AV velocity (aortic stenosis)', 'PV 속도 (폐동맥협착)': 'PV velocity (pulmonic stenosis)',
};

const t = (s?: string) => (s ? MAP[s] ?? s : s);

export const dogItemsToEnglish = (items: EchoResultItem[]): EchoResultItem[] =>
  items.map(i => ({
    ...i,
    name: t(i.name)!,
    lo: t(i.lo)!,
    hi: t(i.hi)!,
    mid: t(i.mid),
    midLabels: i.midLabels?.map(x => t(x)!),
  }));
