// 심장크기평가(VHS·VLAS) 문구 (ko / en)
import type { MainPointKey, Step } from './types';

const ko = {
  seo: ['심장크기평가', '강아지와 고양이의 흉부 외측상 방사선 사진 위에서 랜드마크를 클릭해 VHS(척추심장크기)와 VLAS(척추좌심방크기)를 자동으로 계산합니다.'],
  title: '심장크기평가 (흉부 방사선)', subtitle: '흉부 X-ray 랜드마크 클릭으로 VHS·VLAS 자동 계산',
  dog: '🐶 강아지', cat: '🐱 고양이', saveImg: '분석 방사선 사진 저장', saveName: '분석방사선사진',
  points: { carina: 'Carina', apex: '심첨', saStart: '단축 시작', saEnd: '단축 끝', laBorder: 'LA 후벽' } as Record<MainPointKey, string>,
  perpendicular: '✓ 수직', aligned: '✓ 일직선',
  unlock: '화면 고정 해제', lock: '화면 고정', zoomIn: '확대', zoomOut: '축소', fit: '화면에 맞추기', imgAlt: '흉부 방사선',
  verdict: { normal: '정상', cardiomegaly: '심장비대', catRef: '참고용 (표준 기준 제한적)', catRefShort: '참고용', mild: '경도 확장 의심', mildShort: '경도 확장', laEnlarged: '좌심방 확장 의심', laShort: '좌심방 확장' },
  steps: {
    adjust: ['① 화면 위치 조정', '마우스 휠(또는 손가락 핀치)로 확대하고, 드래그로 원하는 위치로 이동하세요. 위치를 다 잡으셨으면 아래 버튼을 눌러 화면을 고정하고 측정을 시작하세요.'],
    carina: ['② Carina (기관 분기부)', '기관분기부(Carina)의 아래쪽 가장자리 지점을 클릭하세요.'],
    apex: ['③ 심첨 (Apex)', '심장의 가장 아래쪽 꼭짓점을 클릭하세요. (장축 L 완성)'],
    shortAxis: ['④ 단축 (Short Axis)', '심장 최대 폭 지점에서 반대쪽까지 마우스/손가락으로 드래그하세요. 장축(L)과 수직에 가까워지면 선이 초록색으로 바뀌며 정확히 수직으로 스냅됩니다.'],
    laBorder: ['⑤ 좌심방 후벽 (VLAS)', '후대정맥(Caudal vena cava)이 심장 그림자와 만나는 교차점을 클릭하여 Carina에서 교차점까지의 선을 완성하세요.'],
    vertebrae: ['⑥ 흉추 경계 클릭', 'T4번 흉추의 앞쪽(머리쪽) 경계를 먼저 클릭하세요. 그다음부터는 뒤쪽(꼬리쪽)으로 이어지는 다음 척추(T5, T6…)의 앞쪽 경계를 순서대로 계속 클릭하세요. 두 번째 점부터는 기준선과 일직선에 가까우면 초록색으로 표시되며 자동으로 정렬됩니다.'],
    done: ['측정 완료', '결과가 계산되었습니다. 점을 드래그해 수정하면 다시 계산할 수 있습니다.'],
  } as Record<Step, [string, string]>,
  uploadTitle: '방사선 사진 업로드', uploadDesc: '흉부 외측상 방사선 사진(JPG/PNG)을 드래그하거나 클릭해서 업로드하세요.', chooseImg: '이미지 선택',
  stepTitle: '측정 단계', nextClick: (n: number) => `T${n}번 앞쪽 경계`, nextClickLabel: '다음 클릭 지점:', clickedCount: '클릭한 척추 경계:', countUnit: '개',
  enough: ' — 충분히 커버됨, 계산 가능', notEnough: ' — 아직 부족, 계속 클릭하세요',
  confirm: '위치 확정하고 측정 시작', skipVlas: 'VLAS 생략하고 척추 측정으로', undo: '실행 취소', reset: '처음부터 다시', recalc: '다시 계산하기', calc: '계산하기',
  resultTitle: '📊 심장 크기 측정 결과', species: '종:', speciesName: { dog: '강아지', cat: '고양이' }, date: '측정일:',
  colItem: '항목', colValue: '측정값 (척추 단위)', colInterp: '해석',
  detail: (l: string, s: string, n: number) => `장축(L) 환산: ${l}개 척추 · 단축(S) 환산: ${s}개 척추 · 척추 기준점 ${n}개 사용`,
  disclaimer: '※ 본 측정값은 참고용 스크리닝 도구이며, 견종별 정상범위 편차가 존재할 수 있습니다. 최종 진단은 수의사의 전문적 판단하에 결정되어야 합니다.',
};

const en: typeof ko = {
  seo: ['VHS & VLAS Calculator', 'Vertebral heart scale (VHS) and vertebral left atrial size (VLAS) calculator for dogs and cats — click landmarks on a lateral thoracic radiograph to measure heart size automatically.'],
  title: 'Heart Size on Radiographs (VHS · VLAS)', subtitle: 'Click landmarks on a lateral thoracic radiograph to calculate VHS and VLAS',
  dog: '🐶 Dog', cat: '🐱 Cat', saveImg: 'Save annotated radiograph', saveName: 'VHS-radiograph',
  points: { carina: 'Carina', apex: 'Apex', saStart: 'Short axis start', saEnd: 'Short axis end', laBorder: 'LA border' },
  perpendicular: '✓ Perpendicular', aligned: '✓ Aligned',
  unlock: 'Unlock view', lock: 'Lock view', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit to view', imgAlt: 'Thoracic radiograph',
  verdict: { normal: 'Normal', cardiomegaly: 'Cardiomegaly', catRef: 'Reference only (limited feline standard)', catRefShort: 'Reference only', mild: 'Mild enlargement suspected', mildShort: 'Mild enlargement', laEnlarged: 'Left atrial enlargement suspected', laShort: 'LA enlargement' },
  steps: {
    adjust: ['① Position the image', 'Zoom with the mouse wheel (or pinch) and drag to position the image. When ready, lock the view below to start measuring.'],
    carina: ['② Carina', 'Click the ventral margin of the carina (tracheal bifurcation).'],
    apex: ['③ Apex', 'Click the most ventral point of the cardiac apex (completes the long axis L).'],
    shortAxis: ['④ Short axis', 'Drag across the widest part of the heart. When the line is close to perpendicular to the long axis, it turns green and snaps to exactly 90°.'],
    laBorder: ['⑤ Left atrial border (VLAS)', 'Click where the caudal vena cava intersects the caudal border of the cardiac silhouette to complete the line from the carina.'],
    vertebrae: ['⑥ Vertebral borders', 'First click the cranial edge of T4, then continue clicking the cranial edges of the following vertebrae (T5, T6…). From the second point, points close to the reference line turn green and align automatically.'],
    done: ['Measurement complete', 'The result has been calculated. Drag any point to adjust and recalculate.'],
  },
  uploadTitle: 'Upload radiograph', uploadDesc: 'Drag and drop or click to upload a lateral thoracic radiograph (JPG/PNG).', chooseImg: 'Choose image',
  stepTitle: 'Measurement steps', nextClick: n => `cranial edge of T${n}`, nextClickLabel: 'Next click:', clickedCount: 'Vertebral borders placed:', countUnit: '',
  enough: ' — enough coverage, ready to calculate', notEnough: ' — not enough yet, keep clicking',
  confirm: 'Lock position and start', skipVlas: 'Skip VLAS and go to vertebrae', undo: 'Undo', reset: 'Start over', recalc: 'Recalculate', calc: 'Calculate',
  resultTitle: '📊 Heart size result', species: 'Species:', speciesName: { dog: 'Dog', cat: 'Cat' }, date: 'Date:',
  colItem: 'Index', colValue: 'Value (vertebrae)', colInterp: 'Interpretation',
  detail: (l, s, n) => `Long axis (L): ${l} vertebrae · short axis (S): ${s} vertebrae · ${n} vertebral landmarks used`,
  disclaimer: '※ These measurements are a screening reference; normal ranges vary by breed. The final diagnosis rests with the veterinarian’s professional judgment.',
};

export const HSX_TEXT = { ko, en };
