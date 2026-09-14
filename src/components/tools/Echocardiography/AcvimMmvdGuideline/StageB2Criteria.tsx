import React from 'react';
import RecBadge from './RecBadge';

const StageB2Criteria: React.FC = () => (
  <div className="acvim-crit">
    <div>
      <h3>네 가지 기준 (이상적으로 모두 충족 후 투약 시작)</h3>
      <ul className="acvim-tight">
        <li>심잡음 강도 <b>≥3/6</b></li>
        <li>심초음파 <b>LA : Ao ≥1.6</b> — 우측 단축상, 확장기 초기</li>
        <li>체중 보정 <b>LVIDDN ≥1.7</b></li>
        <li>품종 보정 방사선 <b>VHS &gt;10.5</b></li>
      </ul>
      <div className="acvim-callout">
        네 가지 중 <b>좌심방·좌심실 확대의 심초음파 근거</b>가 가장 신뢰할 수 있는 판단 기준입니다. 치료는 평생에 걸친 결정이므로 기준 충족을 확인한 뒤 시작합니다.
      </div>
      <h3>심초음파가 불가능할 때</h3>
      <ul className="acvim-tight">
        <li>명확한 심비대: 일반 품종 기준 <b>VHS ≥11.5</b>, 또는 품종별 정상치가 있으면 그에 상응하는 품종 보정 VHS <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>또는 심확대의 가속적 경시 변화</li>
        <li><b>VLAS ≥3</b>이면 Stage B2일 가능성이 높음 <RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></li>
      </ul>
    </div>
    <div>
      <h3>Stage B 공통 진단 절차</h3>
      <ul className="acvim-tight">
        <li>흉부 방사선 — 전 환자. 무증상 시기의 기준 영상 확보가 이후 기침 감별에 유리 <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>혈압 측정 — 전 환자 <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>심초음파 — 숙련자 시행. 장축 비율(LV/Ao, LA/Ao, LA/LV) 유용 <RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /></li>
      </ul>
    </div>
  </div>
);

export default StageB2Criteria;
