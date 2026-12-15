// 영어 화면용 아토피 견종 데이터 — id는 data.ts와 동일
import type { AtopyBreed } from './types';
import type { Lang } from '../../../i18n/lang';
import { atopyGeneralStats } from './data';

type BreedText = Pick<AtopyBreed, 'sites' | 'features' | 'tips'>;

const EN: Record<string, BreedText> = {
  maltese: {
    sites: 'Ear canal (63%), paws (35%), perineum (53%), periocular (34%)',
    features: [
      'The most common breed among Korean atopic patients (20.5%), but the increase in prevalence versus the registered population (OR 0.90) was not significant.',
      'No breed "signature" pattern — a typical cAD distribution.',
      'Otitis externa (63%) and paw lesions (35%) are common.',
    ],
    tips: ['Assess all typical atopic predilection sites rather than a breed-specific pattern.', 'Tailor management to each dog’s lesion distribution.'],
  },
  shihtzu: {
    sites: 'Ventral abdomen (51%), axillae (43%), ventral neck (40%), cubital flexor',
    features: [
      'Significantly higher prevalence of atopy versus the registered population (OR 1.78).',
      'Ventral lesions (51%) are highly characteristic.',
      'Lesions concentrate on the ventral body — ventral neck, axillae, abdomen and groin.',
      'Cubital flexor lesions are significantly more frequent than in other breeds.',
    ],
    tips: ['Focus examination on ventral areas: neck folds, axillae and abdomen.', 'Managing secondary infection in skin folds is essential.'],
  },
  poodle: {
    sites: 'Ear canal (68%), perineum (62%), paws (40%), ventral abdomen (40%)',
    features: [
      'About 15.1% of Korean atopic patients, with frequent otitis externa (68%).',
      'The increase in prevalence versus the registered population (OR 0.83) was not significant.',
      'Periocular lesions (44%) are relatively more frequent than in other breeds.',
    ],
    tips: ['Watch the face (periocular) and perineum in addition to the ears.', 'Follow standard cAD management.'],
  },
  bichon: {
    sites: 'Ear canal (52%), paws (48%), perineum (56%), periocular (41%)',
    features: [
      'The increase in prevalence versus the registered population (OR 1.34) was not statistically significant.',
      'No characteristic site pattern — a typical cAD distribution.',
      'Paw (48%) and perineal (56%) lesions are the main findings.',
    ],
    tips: ['Apply a whole-body atopy assessment.', 'Maintain skin hygiene together with coat care.'],
  },
  pomeranian: {
    sites: 'Ear canal (50%), perineum (45%), ventral abdomen (41%), paws (23%)',
    features: [
      'No increase in prevalence versus the registered population (OR 0.57).',
      'Abdominal (41%) and ear canal (50%) lesions are most common.',
      'Paw lesions tend to be less frequent than in other breeds.',
    ],
    tips: ['Check the abdomen and ears regularly.', 'Adapt the treatment plan to each dog’s signs.'],
  },
  yorkshire: {
    sites: 'Ear canal (55%), perineum (55%), ventral abdomen (45%), paws (36%)',
    features: [
      'The increase in prevalence (OR 0.54) was not significant.',
      'Ear canal and perineal lesions are most common, at 55% each.',
    ],
    tips: ['Focus on ear and perineal hygiene.', 'Follow the general atopy assessment approach.'],
  },
  cocker: {
    sites: 'Ear canal (68%), perineum (76%), paws (52%), perioral (36%)',
    features: [
      'A high-risk breed with markedly higher prevalence versus the registered population (OR 5.22).',
      'High lesion frequencies in the perineum (76%) and ear canal (68%).',
      'Characterized by high overall involvement rather than a site "signature".',
    ],
    tips: ['As a high-risk breed, early diagnosis and proactive whole-body management are recommended.', 'Monitor closely for recurrent otitis externa and perineal dermatitis.'],
  },
  frenchbulldog: {
    sites: 'Paws (91%), ear canal (82%), lip folds (64%), tail fold (27%)',
    features: [
      'Significantly higher prevalence of atopy versus the registered population (OR 4.07).',
      'A characteristic pattern of lesions concentrated in skin folds.',
      'Lip fold (64%) and tail fold (27%) lesions are highly significant compared with other breeds.',
      'The highest paw lesion frequency (91%) in the study.',
    ],
    tips: ['Prioritize hygiene of lip and tail folds and management of interdigital dermatitis.', 'Moisture control in folds and prevention of secondary infection are key.'],
  },
  dachshund: {
    sites: 'Dorsal thorax (71%), dorsolumbar (43%), ear canal (57%), paws (71%)',
    features: [
      'Unlike typical cAD, dorsal thorax lesions (71%) are highly characteristic.',
      'Dorsolumbar lesion distribution is significantly higher than in other breeds.',
      'Signs may appear at sites that are not typical for atopy.',
    ],
    tips: ['Always examine the skin of the back and lumbar region.', 'Predominantly dorsal lesions may be mistaken for other dermatoses — strongly consider cAD.'],
  },
};

export const localizeBreed = (b: AtopyBreed, lang: Lang): AtopyBreed => (lang === 'en' && EN[b.id] ? { ...b, ...EN[b.id] } : b);

export const atopyGeneralStatsEn: typeof atopyGeneralStats = {
  title: 'Prevalence of atopic dermatitis in small-to-medium breed dogs in Korea (N = 331)',
  meanAge: '93% of the study dogs were small-to-medium breeds (< 25 kg)',
  genderRatio: '9 breeds analyzed in detail, incl. Maltese, Poodle, Shih Tzu, Bichon',
  rankings: [
    { site: 'Ear canal (medial pinna)', rate: 'about 41–82%' },
    { site: 'Paws', rate: 'about 23–91%' },
    { site: 'Perineum', rate: 'about 45–82%' },
    { site: 'Ventral trunk', rate: 'about 18–51%' },
    { site: 'Axillae', rate: 'about 5–45%' },
  ],
  reference: atopyGeneralStats.reference,
};
