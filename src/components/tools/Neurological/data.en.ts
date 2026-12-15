// 영어 화면용 신경학적 증상 문구 — 키는 data.ts의 id
import type { Lang } from '../../../i18n/lang';

const EN: Record<string, string> = {
  '의식_이상': 'Altered mentation\n(Stupor/Coma/Depression)',
  '눈_왼쪽위협반사소실': 'Left menace response absent/reduced\n(Menace Response Deficit)',
  '눈_오른쪽위협반사소실': 'Right menace response absent/reduced\n(Menace Response Deficit)',
  '눈_왼쪽PLR구심성소실': 'Left eye: direct PLR absent, indirect normal\n(Afferent Defect - CN II)',
  '눈_오른쪽PLR구심성소실': 'Right eye: direct PLR absent, indirect normal\n(Afferent Defect - CN II)',
  '눈_왼쪽PLR원심성소실': 'Left eye: direct and indirect PLR absent\n(Efferent Defect - CN III)',
  '눈_오른쪽PLR원심성소실': 'Right eye: direct and indirect PLR absent\n(Efferent Defect - CN III)',
  '눈_수직안진': 'Vertical nystagmus',
  '눈_체위성안진_방향전환': 'Nystagmus that changes direction with head position\n(Positional, Direction-Changing)',
  '눈_왼쪽안진': 'Nystagmus with fast phase to the left\n(Horizontal/Rotary)',
  '눈_오른쪽안진': 'Nystagmus with fast phase to the right\n(Horizontal/Rotary)',
  '자세_왼쪽머리돌림': 'Head turn to the left',
  '자세_오른쪽머리돌림': 'Head turn to the right',
  '자세_왼쪽기운목': 'Head tilt to the left (ear down)',
  '자세_오른쪽기운목': 'Head tilt to the right (ear down)',
  '자세_왼쪽안면비대칭': 'Left facial droop (eyelid/lip/ear)\n(Facial Asymmetry)',
  '자세_오른쪽안면비대칭': 'Right facial droop (eyelid/lip/ear)\n(Facial Asymmetry)',
  '자세_머리프레싱': 'Head pressing',
  '자세_사지신전강직_의식저하': 'Extensor rigidity of all limbs + stupor/coma\n(Decerebrate Rigidity)',
  '자세_후궁반장_전지강직': 'Opisthotonus + thoracic limb rigidity, conscious\n(Decerebellate Rigidity)',
  '자세_쉬프셔링턴': 'Rigid thoracic limbs with pelvic limb paralysis\n(Schiff-Sherrington)',
  '자세_사지벌어짐': 'Wide-based stance',
  '자세_평지자세': 'Plantigrade posture (hocks touching the ground)',
  '걸음_왼쪽선회_좁게': 'Tight circling to the left\n(Vestibular)',
  '걸음_오른쪽선회_좁게': 'Tight circling to the right\n(Vestibular)',
  '걸음_왼쪽선회_넓게': 'Wide circling to the left\n(Forebrain)',
  '걸음_오른쪽선회_넓게': 'Wide circling to the right\n(Forebrain)',
  '걸음_왼쪽전정실조': 'Vestibular ataxia, leaning/falling to the left',
  '걸음_오른쪽전정실조': 'Vestibular ataxia, leaning/falling to the right',
  '걸음_사지마비': 'Tetraparesis/tetraplegia',
  '걸음_의도전율': 'Intention tremor',
  '걸음_소뇌성실조': 'Cerebellar ataxia (hypermetria/swaying)',
  '걸음_후지마비': 'Paraparesis/paraplegia',
  '걸음_일어섬_어려움': 'Difficulty standing',
  '걸음_뻣뻣_과장': 'Stiff, stilted gait',
  '반응_왼쪽앞다리CP소실': 'Left thoracic limb proprioceptive deficit',
  '반응_오른쪽앞다리CP소실': 'Right thoracic limb proprioceptive deficit',
  '반응_왼쪽뒷다리CP소실': 'Left pelvic limb proprioceptive deficit',
  '반응_오른쪽뒷다리CP소실': 'Right pelvic limb proprioceptive deficit',
  '반응_왼쪽도약지연': 'Left hopping delayed/scuffing\n(Hopping Deficit - C6-T2)',
  '반응_오른쪽도약지연': 'Right hopping delayed/scuffing\n(Hopping Deficit - C6-T2)',
  '반응_왼쪽도약과잉': 'Left hopping hypermetria\n(Cerebellar)',
  '반응_오른쪽도약과잉': 'Right hopping hypermetria\n(Cerebellar)',
  '반응_사지전체CP소실': 'Proprioceptive deficits in all limbs',
  '기타_발작': 'Seizures',
  '기타_편측무시': 'Hemi-inattention (hemineglect)',
  '기타_호흡곤란': 'Respiratory distress',
  '기타_심장이상': 'Cardiac rhythm / autonomic abnormality',
  '기타_연하곤란': 'Dysphagia',
  '기타_호너': "Suspected Horner's syndrome",
  '기타_요정체': 'Urinary retention\n(UMN Bladder)',
  '기타_요실금': 'Urinary incontinence\n(LMN Bladder)',
  '기타_변실금': 'Fecal incontinence',
};

const REGION_EN: Record<string, string> = {
  '전뇌': 'forebrain', '뇌간': 'brainstem', '소뇌': 'cerebellum', '골격근': 'skeletal muscle',
};

export const symptomText = (id: string, ko: string, lang: Lang) => (lang === 'en' ? EN[id] ?? ko : ko);

/** '좌측 전뇌' → 'Left forebrain' */
export const regionLabel = (name: string, lang: Lang) => {
  if (lang === 'ko') return name;
  const [side, region] = name.split(' ');
  const s = side === '좌측' ? 'Left' : side === '우측' ? 'Right' : side;
  return `${s} ${REGION_EN[region] ?? region}`;
};
