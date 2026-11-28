// 고양이 심초음파 분석 진입점 — 순수 함수 (UI·상태와 분리)
import type { CatInput } from '../types';
import type { CatAnalysis } from './types';
import { assessLa, assessWall } from './structure';
import { classifyPhenotype } from './phenotype';
import { collectRiskFactors, isAteHighRisk } from './riskFactors';
import { determineStage } from './staging';
import { assessDiastolic } from './diastolic';
import { checkPhenocopies } from './phenocopy';
import { buildMeasurements } from './measurements';

export const calculateCat = (input: CatInput): CatAnalysis => {
  const wall = assessWall(input);
  const la = assessLa(input);
  const phenotype = classifyPhenotype(input, wall, la);
  const riskFactors = collectRiskFactors(input, wall, la);
  const ateHighRisk = isAteHighRisk(input, riskFactors);
  const stage = determineStage(input, la, phenotype, riskFactors, ateHighRisk);

  const flags: string[] = [];
  if (input.SAM === '있음') flags.push('SAM (승모판 전엽 수축기 전방운동)');
  if (input.LVOT_turb === '있음') flags.push('LVOT turbulence');
  if (input.PA_turb === '있음') flags.push('PV turbulence — 동적 RVOT 폐쇄(DRVOTO) 감별, 고양이에서 흔하고 대개 양성');

  const showPhenocopy = wall.category === 'hypertrophy' || wall.category === 'equivocal';

  return {
    wall,
    la,
    phenotype,
    stage,
    riskFactors,
    ateHighRisk,
    phenocopies: showPhenocopy ? checkPhenocopies(input) : [],
    diastolic: assessDiastolic(input),
    measurements: buildMeasurements(input),
    flags,
  };
};
