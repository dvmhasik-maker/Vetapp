import React from 'react';
import RecBadge from './RecBadge';

const StageABTreatment: React.FC = () => (
  <div className="acvim-three">
    <div>
      <h3>Stage A</h3>
      <ul className="acvim-tight">
        <li>약물치료 없음 <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>식이치료 없음 <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>호발 품종은 매년 청진</li>
        <li>6~8세 미만에 심잡음이나 역류가 확인되면 번식 제외 <RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></li>
      </ul>
    </div>
    <div>
      <h3>Stage B1</h3>
      <ul className="acvim-tight">
        <li>약물·식이 치료 모두 권고하지 않음 <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>6~12개월 간격 심초음파 재평가(불가 시 방사선). 대형견은 더 짧게 보는 패널도 있음 <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
      </ul>
      <div className="acvim-note">진행이 불확실하고, 재평가 간격 내 심부전 발생 가능성이 낮으며, 이 시기 약물 효과의 근거가 없습니다.</div>
    </div>
    <div>
      <h3>Stage B2</h3>
      <ul className="acvim-tight">
        <li><b>Pimobendan 0.25-0.3 mg/kg PO q12h</b> <RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /></li>
        <li>식이: 경도 나트륨 제한 + 기호성과 단백질·열량이 충분한 사료 <RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></li>
        <li>ACEI: 초진 시 B2이거나 추적에서 LA가 뚜렷이 커진 경우 — 패널 10명 중 5명만 권고 <RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></li>
        <li>심확대로 기관지가 눌려 생긴 것으로 판단되는 기침(폐수종 없음)에 진해제 <RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></li>
        <li>승모판 성형술: 합병증률이 낮은 센터 접근이 가능한 경우 <RecBadge cls="r2a" loe="e3" title="Class IIa · LOE: moderate" /></li>
      </ul>
      <h3>권고하지 않음</h3>
      <ul className="acvim-tight">
        <li>Beta blocker — 심확대 유무 무관, 일상적 사용 <RecBadge cls="r3" loe="e2" title="Class III · LOE: weak" /></li>
        <li>Spironolactone — 일상적 사용 <RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" /></li>
        <li>그 외 약물(amlodipine 등) <RecBadge cls="r3" loe="e1" title="Class III · LOE: expert opinion" /></li>
      </ul>
    </div>
  </div>
);

export default StageABTreatment;
