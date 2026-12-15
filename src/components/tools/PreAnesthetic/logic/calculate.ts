// 마취 전 평가 진입점 — 순수 함수
import type { PaInput, PaResult } from '../types';
import { ageLabel, isGeriatric, isPediatric, num } from './patient';
import { evaluateLabs, evaluateVitals } from './labs';
import { suggestAsa } from './asa';
import { protocolAdjustments } from './adjustments';
import { recommendedTests } from './tests';
import { fastingPlan } from './fasting';
import { defibrillation, emergencyDrugs } from './emergencyDrugs';
import { toEnglish } from './en';
import type { Lang } from '../../../../i18n/lang';

export const calculatePreAnesthetic = (input: PaInput, lang: Lang = 'ko'): PaResult => {
  const weight = num(input.weight);
  const labs = [...evaluateLabs(input), ...evaluateVitals(input)];
  const asa = suggestAsa(input, labs);

  const tags: string[] = [];
  if (input.emergency === 'yes') tags.push('응급');
  if (isPediatric(input)) tags.push('소아');
  if (isGeriatric(input)) tags.push('노령');
  if (input.brachy === 'yes') tags.push('단두종');
  if (input.regurgitation === 'yes') tags.push('역류 위험');
  if (num(input.bcs) >= 8) tags.push('비만');

  const result: PaResult = {
    species: input.species,
    name: input.name,
    breed: input.breed,
    ageLabel: ageLabel(input),
    weight,
    tags,
    asa,
    labs,
    adjustments: protocolAdjustments(input, labs),
    tests: recommendedTests(input, labs, asa.grade),
    fasting: fastingPlan(input),
    drugs: emergencyDrugs(input.species, weight),
    defib: defibrillation(weight),
    date: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'ko-KR'),
  };
  return lang === 'en' ? toEnglish(result) : result;
};
