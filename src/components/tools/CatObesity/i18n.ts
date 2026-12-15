// 고양이 비만도 계산기 문구 (ko / en)
import type { ObesityBanner, ObesityCategory } from './types';

type Cat = { label: string; banner: Omit<ObesityBanner, 'theme' | 'icon'> };

const ko = {
  seo: ['고양이비만도', '몸통 둘레와 뒷다리 길이만 입력하면 고양이의 체지방률(FBMI)을 계산해 저체중·정상체중·과체중을 바로 확인할 수 있습니다.'],
  title: '고양이 비만도(FBMI) 계산기',
  subtitle: '몸통 둘레·뒷다리 길이로 체지방률(FBMI)을 계산해 비만도를 평가합니다',
  saveImg: '분석 결과 리포트 이미지 저장',
  saveName: '고양이비만도',
  formTitle: '📏 체형 측정값 입력',
  chest: '① 몸통(가슴) 둘레', chestHint: '9번째 갈비뼈 위치의 둘레',
  leg: '② 뒷다리 길이', legHint: '무릎에서 뒷발꿈치까지',
  heroLabel: 'FBMI (체지방률)',
  heroEmpty: ['몸통 둘레와 뒷다리 길이를 입력하면', '결과가 이곳에 바로 표시됩니다.'],
  disclaimer: '※ FBMI(Feline Body Mass Index)는 참고용 스크리닝 지표이며, 최종 비만 진단 및 관리 방침은 신체충실지수(BCS) 등 다른 소견과 함께 수의사의 임상적 판단에 따릅니다.',
  categories: {
    under: { label: '저체중', banner: { label: '저체중 (FBMI < 15%)', actions: ['급여량 및 급여 횟수 재평가, 필요 시 증량', '갑상선기능항진증·만성 신장질환·흡수불량·기생충 등 저체중을 유발하는 기저질환 감별 검사 고려', '2~4주 후 체중 및 FBMI 재측정으로 추이 확인'], note: 'FBMI < 15% → 저체중 구간' } },
    normal: { label: '정상체중', banner: { label: '정상체중 (FBMI 15~30% 미만)', actions: ['현재 급여량 및 체중 유지', '정기적인 체중·체형 모니터링 권장'], note: 'FBMI 15% 이상 30% 미만 → 정상체중 구간' } },
    over: { label: '과체중', banner: { label: '과체중 (FBMI 30~42% 미만)', actions: ['체중 감량용 사료 및 급여량 조절 검토', '사냥 놀이 등으로 활동량 늘리기', '4주 간격으로 체중 및 FBMI 재측정 권장'], note: 'FBMI 30% 이상 42% 미만 → 과체중 구간' } },
    obese: { label: '비만', banner: { label: '비만 (FBMI ≥ 42%)', actions: ['목표 체중 설정 후 체중 감량 프로그램(전용 사료·급여량 산정) 시작', '당뇨병·관절질환·비뇨기질환 등 비만 관련 합병증 위험 적극 설명', '필요 시 기초 건강검진(혈액검사 등) 선행 권장', '2~4주 간격으로 체중 및 FBMI 재측정하며 감량 속도 모니터링'], note: 'FBMI ≥ 42% → 비만 구간' } },
  } as Record<ObesityCategory, Cat>,
};

const en: typeof ko = {
  seo: ['Cat Body Fat (FBMI) Calculator', 'Feline Body Mass Index (FBMI) calculator — estimate body fat percentage in cats from rib cage circumference and hind-limb length, and classify underweight, ideal, overweight or obese.'],
  title: 'Cat Body Fat (FBMI) Calculator',
  subtitle: 'Estimate body fat % from rib cage circumference and hind-limb length',
  saveImg: 'Save result report image',
  saveName: 'Cat-FBMI',
  formTitle: '📏 Body measurements',
  chest: '① Rib cage circumference', chestHint: 'At the level of the 9th rib',
  leg: '② Hind-limb length', legHint: 'From the stifle to the hock',
  heroLabel: 'FBMI (body fat %)',
  heroEmpty: ['Enter rib cage circumference and hind-limb length', 'to see the result here.'],
  disclaimer: '※ FBMI (Feline Body Mass Index) is a screening tool. Final assessment of obesity and its management should combine body condition score (BCS) and other findings, at the veterinarian’s discretion.',
  categories: {
    under: { label: 'Underweight', banner: { label: 'Underweight (FBMI < 15%)', actions: ['Reassess amount and frequency of feeding; increase if needed', 'Consider diagnostics for underlying causes of weight loss (hyperthyroidism, chronic kidney disease, malabsorption, parasites, etc.)', 'Recheck body weight and FBMI in 2–4 weeks'], note: 'FBMI < 15% → underweight' } },
    normal: { label: 'Ideal', banner: { label: 'Ideal weight (FBMI 15 to < 30%)', actions: ['Maintain current feeding amount and body weight', 'Monitor body weight and body condition regularly'], note: 'FBMI ≥ 15% and < 30% → ideal' } },
    over: { label: 'Overweight', banner: { label: 'Overweight (FBMI 30 to < 42%)', actions: ['Consider a weight-loss diet and adjust feeding amount', 'Increase activity, e.g. hunting-style play', 'Recheck body weight and FBMI every 4 weeks'], note: 'FBMI ≥ 30% and < 42% → overweight' } },
    obese: { label: 'Obese', banner: { label: 'Obese (FBMI ≥ 42%)', actions: ['Set a target weight and start a weight-loss program (therapeutic diet, calculated feeding amount)', 'Discuss obesity-related risks such as diabetes, joint disease and urinary disease', 'Consider a baseline health check (bloodwork) first', 'Recheck body weight and FBMI every 2–4 weeks and monitor the rate of weight loss'], note: 'FBMI ≥ 42% → obese' } },
  },
};

export const CAT_OBESITY_TEXT = { ko, en };
