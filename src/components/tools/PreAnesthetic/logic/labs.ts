// 혈액검사·활력징후 평가 (객체 순서 = 결과 표시 순서) — 일반 참고범위 (검사기관마다 다르므로 참고용)
import type { LabFinding, PaInput, Species } from '../types';
import { num } from './patient';

interface Ref {
  label: string;
  unit: string;
  dog: [number, number];
  cat: [number, number];
}

export const LAB_REFS: Record<string, Ref> = {
  PCV: { label: 'PCV', unit: '%', dog: [37, 55], cat: [30, 45] },
  PLT: { label: 'PLT', unit: '×10³/µL', dog: [148, 484], cat: [151, 600] },
  Na: { label: 'Na⁺', unit: 'mmol/L', dog: [144, 160], cat: [150, 165] },
  K: { label: 'K⁺', unit: 'mmol/L', dog: [3.5, 5.8], cat: [3.5, 5.8] },
  Alb: { label: 'Albumin', unit: 'g/dL', dog: [2.3, 4.0], cat: [2.2, 4.0] },
  TP: { label: 'TP', unit: 'g/dL', dog: [5.5, 7.5], cat: [5.7, 8.9] },
  BUN: { label: 'BUN', unit: 'mg/dL', dog: [7, 27], cat: [16, 36] },
  Cre: { label: 'Creatinine', unit: 'mg/dL', dog: [0.5, 1.8], cat: [0.8, 2.4] },
  ALT: { label: 'ALT', unit: 'U/L', dog: [10, 125], cat: [12, 130] },
  Glu: { label: 'Glucose', unit: 'mg/dL', dog: [74, 143], cat: [71, 159] },
};

export const VITAL_REFS: Record<string, Ref> = {
  HR: { label: '심박수', unit: 'bpm', dog: [60, 160], cat: [140, 220] },
  RR: { label: '호흡수', unit: '회/분', dog: [10, 30], cat: [20, 40] },
  Temp: { label: '체온', unit: '°C', dog: [37.5, 39.2], cat: [37.8, 39.2] },
  CRT: { label: 'CRT', unit: '초', dog: [0, 2], cat: [0, 2] },
  SBP: { label: '수축기 혈압', unit: 'mmHg', dog: [90, 160], cat: [90, 160] },
};

/** 마취 관점의 추가 해석 (관례값) */
export const LAB_CONCERN = {
  anemiaModerate: { dog: 25, cat: 20 },  // PCV 미만 → 중등도 이상 빈혈
  albLow: 2.0,
  kHigh: 6.0,
  kLow: 3.0,
  gluLow: 60,
  pltLow: 50,
};

const concernFor = (id: string, v: number, species: Species, status: 'lo' | 'hi'): string | undefined => {
  switch (id) {
    case 'PCV':
      if (status === 'lo') return v < LAB_CONCERN.anemiaModerate[species] ? '중등도 이상 빈혈 — 산소운반능 저하, 수혈 준비 고려' : '경도 빈혈 — 산소 공급 강화';
      return '혈액농축 — 탈수 평가';
    case 'TP':
      return status === 'lo' ? '저단백 — 단백 결합 약물 효과 증가' : undefined;
    case 'Alb':
      if (status === 'lo') return v < LAB_CONCERN.albLow ? '저알부민혈증 — 약물 용량 감소, 저혈압·부종 주의' : '알부민 경도 저하';
      return undefined;
    case 'BUN':
    case 'Cre':
      return status === 'hi' ? '고질소혈증 — 신장 질환(IRIS) 또는 신전성 원인 평가' : undefined;
    case 'Glu':
      if (status === 'lo') return v < LAB_CONCERN.gluLow ? '저혈당 — 마취 전 교정, 덱스트로스 준비' : '혈당 경도 저하 — 모니터링';
      return '고혈당 — 당뇨 여부·스트레스 고혈당 감별';
    case 'ALT':
      return status === 'hi' ? '간세포 손상 — 간 대사 약물 주의' : undefined;
    case 'K':
      if (status === 'hi') return v >= LAB_CONCERN.kHigh ? '고칼륨혈증 — 부정맥 위험, 마취 전 교정 및 ECG' : '칼륨 경도 상승 — ECG 모니터링';
      return v < LAB_CONCERN.kLow ? '저칼륨혈증 — 근력 저하·부정맥, 교정 고려' : '칼륨 경도 저하';
    case 'Na':
      return '나트륨 이상 — 수액 선택 시 고려, 급격한 교정 금지';
    case 'PLT':
      return status === 'lo' ? (v < LAB_CONCERN.pltLow ? '중증 혈소판 감소 — 출혈 위험, 응고검사·수혈 준비' : '혈소판 감소 — 응집 여부(가성 감소) 확인') : undefined;
    case 'HR':
      return status === 'lo' ? '서맥 — 원인 평가, 항콜린제 준비' : '빈맥 — 통증·흥분·저혈량·심장 질환 평가';
    case 'RR':
      return status === 'hi' ? '빈호흡 — 호흡기·심부전 평가' : undefined;
    case 'Temp':
      return status === 'lo' ? '저체온 — 마취 중 체온 유지 강화' : '고체온 — 원인 평가';
    case 'CRT':
      return '관류 저하 — 저혈량·쇼크 평가, 마취 전 안정화';
    case 'SBP':
      return status === 'lo' ? '저혈압 — 마취 전 안정화' : '고혈압 — 표적장기 손상 평가';
  }
  return undefined;
};

const evaluate = (refs: Record<string, Ref>, input: PaInput): LabFinding[] => {
  const out: LabFinding[] = [];
  for (const [id, ref] of Object.entries(refs)) {
    const raw = (input as unknown as Record<string, string>)[id];
    if (raw === '' || raw === undefined) continue;
    const v = num(raw);
    const range = ref[input.species];
    const status = v < range[0] ? 'lo' : v > range[1] ? 'hi' : null;
    if (!status) continue;
    out.push({ id, label: ref.label, value: v, unit: ref.unit, range, status, concern: concernFor(id, v, input.species, status) });
  }
  return out;
};

export const evaluateLabs = (input: PaInput) => evaluate(LAB_REFS, input);
export const evaluateVitals = (input: PaInput) => evaluate(VITAL_REFS, input);
