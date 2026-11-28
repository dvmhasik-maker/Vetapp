// 측정값 표 (자동 계산 포함)
import type { CatInput } from '../types';
import type { MeasurementRow, ThresholdSource } from './types';
import { coRange, REFERENCE, svRange } from './thresholds';
import { num } from './structure';

const ROWS: { id: string; label: string; group: string }[] = [
  { id: 'D2_IVSd', label: '2D: IVSd', group: '벽두께 (mm)' },
  { id: 'D2_LVPWd', label: '2D: LVPWd', group: '벽두께 (mm)' },
  { id: 'D2_LVwall', label: '2D: LV wall', group: '벽두께 (mm)' },
  { id: 'M_IVSd', label: 'M: IVSd', group: '벽두께 (mm)' },
  { id: 'M_LVPWd', label: 'M: LVPWd', group: '벽두께 (mm)' },
  { id: 'M_LVIDd', label: 'M: LVIDd', group: 'LV 크기 · 수축기능' },
  { id: 'M_LVIDs', label: 'M: LVIDs', group: 'LV 크기 · 수축기능' },
  { id: 'FS', label: 'FS', group: 'LV 크기 · 수축기능' },
  { id: 'EPSS', label: 'EPSS', group: 'LV 크기 · 수축기능' },
  { id: 'LA_Ao', label: 'LA:Ao', group: '좌심방' },
  { id: 'LA_len', label: 'LA 지름', group: '좌심방' },
  { id: 'M_LAFS', label: 'LA FS', group: '좌심방' },
  { id: 'LAA_vel', label: 'LAA 박출 속도', group: '좌심방' },
  { id: 'MV_E', label: 'MV E', group: '이완기능' },
  { id: 'MV_A', label: 'MV A', group: '이완기능' },
  { id: 'MV_EA', label: 'E/A', group: '이완기능' },
  { id: 'MV_Eprime', label: "E′", group: '이완기능' },
  { id: 'MV_Aprime', label: "A′", group: '이완기능' },
  { id: 'MV_EAp', label: "E′/A′", group: '이완기능' },
  { id: 'MV_EEp', label: "E/E′", group: '이완기능' },
  { id: 'MV_Sprime', label: "S′", group: '이완기능' },
  { id: 'LVOT_vel', label: 'LVOT 최고속도', group: '유출로 · 판막' },
  { id: 'LVOT_grad', label: 'LVOT 압력차', group: '유출로 · 판막' },
  { id: 'AV_vel', label: 'AV 속도', group: '유출로 · 판막' },
  { id: 'PA_vel', label: 'PV 속도', group: '유출로 · 판막' },
  { id: 'PR_vel', label: 'PR 속도', group: '유출로 · 판막' },
  { id: 'MR_vel', label: 'MR 속도', group: '유출로 · 판막' },
  { id: 'TR_vel', label: 'TR 속도', group: '유출로 · 판막' },
  { id: 'ET', label: 'ET', group: '고급 (참고)' },
  { id: 'PEP', label: 'PEP', group: '고급 (참고)' },
  { id: 'PEP_ET', label: 'PEP/ET', group: '고급 (참고)' },
  { id: 'SV', label: 'SV', group: '고급 (참고)' },
  { id: 'CO', label: 'CO', group: '고급 (참고)' },
];

const UNITS: Record<string, string> = {
  D2_IVSd: 'mm', D2_LVPWd: 'mm', D2_LVwall: 'mm', M_IVSd: 'mm', M_LVPWd: 'mm',
  LA_len: 'mm', LVOT_grad: 'mmHg', SV: 'mL', CO: 'L/min', MV_EEp: '',
};

export const buildMeasurements = (input: CatInput): MeasurementRow[] => {
  const weight = num(input.weight);
  const e = num(input.MV_E);
  const a = num(input.MV_A);
  const ep = num(input.MV_Eprime);
  const ap = num(input.MV_Aprime);
  const pep = num(input.PEP);
  const et = num(input.ET);
  const lvotVel = num(input.LVOT_vel);
  const r = num(input.LVOT_len) / 2; // cm
  const vti = num(input.LVOT_VTI);
  const sv = r > 0 && vti > 0 ? Math.PI * r * r * vti : 0;

  const derived: Record<string, number> = {
    // 벽두께와 LA 지름은 mm로 통일해 표시
    M_IVSd: num(input.M_IVSd) * 10,
    M_LVPWd: num(input.M_LVPWd) * 10,
    LA_len: num(input.LA_len) * 10,
    MV_EA: a > 0 ? e / a : 0,
    MV_EAp: ap > 0 ? ep / ap : 0,
    MV_EEp: ep > 0 ? (e * 100) / ep : 0,
    LVOT_grad: lvotVel > 0 ? 4 * lvotVel * lvotVel : 0,
    PEP_ET: et > 0 ? pep / et : 0,
    SV: sv,
    CO: (sv * num(input.HR)) / 1000,
  };

  // 벽두께: 2D < 5 mm 정상(원문), M-mode는 관례값 / LA: 경도 확장 시작값(관례값)
  const mmRange: Record<string, { min?: number; max?: number; source: ThresholdSource }> = {
    D2_IVSd: { max: 5, source: 'consensus' }, D2_LVPWd: { max: 5, source: 'consensus' }, D2_LVwall: { max: 5, source: 'consensus' },
    M_IVSd: { max: 6, source: 'literature' }, M_LVPWd: { max: 6, source: 'literature' },
    LA_Ao: { max: 1.5, source: 'literature' }, LA_len: { max: 16, source: 'literature' },
  };

  return ROWS.map(({ id, label, group }) => {
    const raw = id in derived ? derived[id] : num((input as unknown as Record<string, string>)[id]);
    const ref = REFERENCE[id];
    const range = id === 'SV' ? svRange(weight) : id === 'CO' ? coRange(weight) : mmRange[id] ?? ref ?? null;
    return {
      id,
      label,
      group,
      measured: raw > 0 ? raw : null,
      min: range?.min,
      max: range?.max,
      unit: UNITS[id] ?? ref?.unit,
      source: mmRange[id]?.source ?? ref?.source,
    };
  });
};
