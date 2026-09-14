import React from 'react';
import RecBadge from './RecBadge';

const StagingOverview: React.FC = () => (
  <>
    <div className="acvim-stages">
      <div className="acvim-stg a">
        <div className="acvim-stg-nm">Stage A</div>
        <p>위험 품종이나 구조적 이상 없음. 심잡음이 들리지 않는 상태</p>
      </div>
      <div className="acvim-stg b1">
        <div className="acvim-stg-nm">Stage B1</div>
        <p>무증상. 리모델링이 없거나, 있어도 치료 개시 기준에 미달</p>
      </div>
      <div className="acvim-stg b2">
        <div className="acvim-stg-nm">Stage B2</div>
        <p>무증상이나 LA·LV 확대가 기준을 충족. 증상 발현 전 투약 시작</p>
      </div>
      <div className="acvim-stg c">
        <div className="acvim-stg-nm">Stage C</div>
        <p>심부전 증상이 현재 또는 과거에 있었고 표준치료에 반응. 증상 소실 후에도 C 유지</p>
      </div>
      <div className="acvim-stg d">
        <div className="acvim-stg-nm">Stage D</div>
        <p>표준치료 불응. furosemide 총 8 mg/kg/day 초과가 필요한 상태</p>
      </div>
    </div>
    <div className="acvim-note">수술로 판막이 성공적으로 교정된 예외적 경우에만 Stage C → B로 재분류합니다.</div>

    <h3>표기 읽는 법</h3>
    <div className="acvim-gradekey">
      <div className="col">
        <div className="ttl">막대 색 — 권고 등급 (해야 하는가)</div>
        <div className="row"><RecBadge cls="r1" loe="e4" title="Class I" /> <b>I</b> <span className="cap">이득 &gt;&gt;&gt; 위험 — 강하게 권고</span></div>
        <div className="row"><RecBadge cls="r2a" loe="e4" title="Class IIa" /> <b>IIa</b> <span className="cap">이득 &gt;&gt; 위험 — 대체로 권고</span></div>
        <div className="row"><RecBadge cls="r2b" loe="e4" title="Class IIb" /> <b>IIb</b> <span className="cap">이득 &gt; 위험 — 선택적</span></div>
        <div className="row"><RecBadge cls="r3" loe="e4" title="Class III" /> <b>III</b> <span className="cap">이득 = 위험 — 대개 시행하지 않음</span></div>
        <div className="row"><RecBadge cls="r4" loe="e4" title="Class IV" /> <b>IV</b> <span className="cap">위험 &gt;&gt; 이득 — 금기</span></div>
      </div>
      <div className="col">
        <div className="ttl">막대 채움 — 근거 수준 (얼마나 입증되었는가)</div>
        <div className="row"><RecBadge cls="r1" loe="e4" title="LOE: strong" /> <b>strong</b> <span className="cap">무작위 대조시험 이상</span></div>
        <div className="row"><RecBadge cls="r1" loe="e3" title="LOE: moderate" /> <b>moderate</b> <span className="cap">잘 설계된 비무작위·관찰 연구</span></div>
        <div className="row"><RecBadge cls="r1" loe="e2" title="LOE: weak" /> <b>weak</b> <span className="cap">제한이 있는 연구, 증례 보고</span></div>
        <div className="row"><RecBadge cls="r1" loe="e1" title="LOE: expert opinion" /> <b>expert opinion</b> <span className="cap">패널 경험에 근거, 가장 약함</span></div>
      </div>
    </div>
    <div className="acvim-note">
      두 축은 서로 독립적입니다. <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /> 처럼 <b>파란 테두리에 속이 비어 있는</b> 막대는, 패널이 강하게 권고하되 임상시험 근거는 없다는 뜻입니다. Stage C 급성기 처치 대부분이 여기 해당합니다.
    </div>
  </>
);

export default StagingOverview;
