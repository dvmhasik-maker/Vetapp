import React from 'react';
import RecBadge from './RecBadge';

const StageCDiagnosis: React.FC = () => (
  <div className="acvim-two">
    <div>
      <ul className="acvim-tight">
        <li>전형적 소견: 좌심부전 — 빈호흡, 불안정, 호흡곤란, 기침</li>
        <li>기침하는 개에서 전형적 좌심첨부 역류성 잡음이 들려도 증상의 원인이 CHF라고 단정할 수 없음. 이 연령대는 만성 기관지질환 유병률이 높음</li>
        <li>최소 검사: 흉부 방사선, 가급적 심초음파, PCV, 총단백, creatinine, BUN, 전해질, 요비중 <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>신기능 저하는 중요한 동반질환</li>
      </ul>
    </div>
    <div>
      <ul className="acvim-tight">
        <li>Doppler 심초음파: 폐성고혈압, 후천성 심방중격결손, 심방 파열이나 종양에 의한 심낭삼출 확인. 치료 전 <b>저속 E파</b>는 좌심부전에 반대되는 소견이며, C·D의 대부분은 고속 조기충만파를 보임</li>
        <li>NT-proBNP: 증상이 있는데 수치가 정상 또는 정상에 가까우면 심부전이 원인이 아닐 가능성이 큼 <RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></li>
        <li>CHF 치료를 시작할 예정이면 혈압, CBC, 혈청화학, 요검사로 기초 자료 완성 <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
      </ul>
    </div>
  </div>
);

export default StageCDiagnosis;
