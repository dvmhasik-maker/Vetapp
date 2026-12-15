// 사료량 계산기 문구 (ko / en)
const ko = {
  seo: ['사료량', '환자의 RER과 DER을 산출하고, 사료의 칼로리 함량을 기반으로 최적의 하루 급여량을 정확하게 계산합니다.'],
  title: '사료량 계산기', subtitle: '임상 영양학 기반 정밀 급여 시뮬레이터',
  profile: '1. 반려동물 프로필', dog: '강아지', cat: '고양이', name: '이름', namePh: '예: 보리, 나비', age: '나이', agePh: '예: 2세', weight: '체중 (kg)',
  clinical: '2. 임상 상태 및 사료 정보', status: '임상 상태 (Status Factor)', brand: '사료 제조사', product: '사료 제품명', productPh: '제품명을 검색하세요 (한글/영문)',
  brands: { natural_balance: '내추럴발란스 (Natural Balance)', healmedix: '닥터 힐메딕스 (Dr. Healmedix)', royal_canin: '로얄캐닌 (Royal Canin)', velixer: '벨릭서 (Velixer)', hills: '힐스 (Hill\'s)' } as Record<string, string>,
  brandShort: { natural_balance: '내추럴발란스', healmedix: '닥터 힐메딕스', royal_canin: '로얄캐닌', velixer: '벨릭서', hills: '힐스' } as Record<string, string>,
  brandIds: ['natural_balance', 'healmedix', 'royal_canin', 'velixer', 'hills'],
  calc: '급여 가이드라인 생성하기',
  readyTitle: '급여 설계 준비 완료', readyDesc: ['환자 정보를 입력하고 버튼을 누르면', '정밀 급여량이 산출됩니다.'],
  solution: '맞춤 급여 솔루션', der: ['일일 필요 열량', '(DER)'], density: ['사료 에너지', '밀도'], daily: ['일일 권장', '급여량'],
  profileSum: '프로필 요약', factor: '적용 계수', rer: 'RER (기초대사량)', selected: '선택 제품',
  warning: '본 결과는 참고 수치입니다. 반려동물의 실제 체중 변화에 따라 급여량을 조절해 주세요.',
  save: '설계표 이미지로 저장', saveName: '정밀급여설계', noResult: '검색 결과가 없습니다.',
  needWeight: '반려동물의 체중을 정확하게 입력해 주십시오.', needProduct: '유효한 사료 제품을 선택해 주십시오.', saveError: '리포트 이미지 저장 중 시스템 오류가 발생했습니다.',
  petDefault: '반려동물', speciesLabel: { dog: '개(Canine)', cat: '고양이(Feline)' }, ageNone: '미입력',
  unit: { '캔': '캔', '파우치': '파우치', '병': '병', '컵': '컵' } as Record<string, string>,
  unitLabel: (u: string) => `${u} 환산`, unitSub: (u: string, g: number) => `1${u} ${g}g 기준`,
  cupLabel: '계량컵 환산', cupSub: '종이컵(약 75g) 기준', cupValue: (n: string) => `약 ${n} 컵`,
  and: '과 ', dateLocale: 'ko-KR',
  statuses: {
    dog: ['비만', '비만 경향', '중성화 수술', '운동량 없음', '가벼운 운동', '적당한 운동', '심한 운동', '성견 체중의 50%이하 (성장기 자견)', '성견 체중의 50~80% (성장기 자견)', '성견 체중의 80%이상 (성장기 자견)'],
    cat: ['비만', '비만 경향', '중성화 수술', '운동량 없음', '가벼운 운동', '적당한 운동', '심한 운동', '성묘 체중의 50%이하 (성장기 자묘)', '성묘 체중의 50~80% (성장기 자묘)', '성묘 체중의 80%이상 (성장기 자묘)'],
  },
};

const en: typeof ko = {
  seo: ['Dog & Cat Food Calculator', 'Daily food amount calculator for dogs and cats — calculate RER and DER, then grams per day for Royal Canin, Hill\'s and Natural Balance diets.'],
  title: 'Food Amount Calculator', subtitle: 'RER/DER-based daily feeding amount',
  profile: '1. Patient profile', dog: 'Dog', cat: 'Cat', name: 'Name', namePh: 'e.g. Max, Luna', age: 'Age', agePh: 'e.g. 2 y', weight: 'Body weight (kg)',
  clinical: '2. Life stage and diet', status: 'Life stage / status (factor)', brand: 'Manufacturer', product: 'Diet', productPh: 'Search products',
  brands: { natural_balance: 'Natural Balance', royal_canin: 'Royal Canin', hills: 'Hill\'s' },
  brandShort: { natural_balance: 'Natural Balance', royal_canin: 'Royal Canin', hills: 'Hill\'s' },
  brandIds: ['natural_balance', 'royal_canin', 'hills'],
  calc: 'Calculate feeding amount',
  readyTitle: 'Ready', readyDesc: ['Enter the patient details and press the button', 'to calculate the daily amount.'],
  solution: '— feeding plan', der: ['Daily energy', 'requirement (DER)'], density: ['Energy', 'density'], daily: ['Daily', 'amount'],
  profileSum: 'Profile', factor: 'Factor applied', rer: 'RER (resting energy)', selected: 'Diet',
  warning: 'These are reference values. Adjust the amount according to changes in body weight.',
  save: 'Save feeding plan image', saveName: 'FeedingPlan', noResult: 'No matching products.',
  needWeight: 'Please enter a valid body weight.', needProduct: 'Please select a diet.', saveError: 'An error occurred while saving the image.',
  petDefault: 'Patient', speciesLabel: { dog: 'Dog', cat: 'Cat' }, ageNone: 'age not entered',
  unit: { '캔': 'can', '파우치': 'pouch', '병': 'jar', '컵': 'cup' },
  unitLabel: u => `In ${u}s`, unitSub: (u, g) => `1 ${u} = ${g} g`,
  cupLabel: 'In cups', cupSub: 'Assuming ~75 g per cup (varies by kibble)', cupValue: n => `about ${n} cups`,
  and: ' ', dateLocale: 'en-US',
  statuses: {
    dog: ['Obese (weight loss)', 'Obese-prone', 'Neutered adult', 'Inactive', 'Light activity', 'Moderate activity', 'Heavy work', 'Growth: < 50% of adult weight', 'Growth: 50–80% of adult weight', 'Growth: > 80% of adult weight'],
    cat: ['Obese (weight loss)', 'Obese-prone', 'Neutered adult', 'Inactive', 'Light activity', 'Moderate activity', 'Very active', 'Growth: < 50% of adult weight', 'Growth: 50–80% of adult weight', 'Growth: > 80% of adult weight'],
  },
};

export const FOOD_TEXT = { ko, en };
