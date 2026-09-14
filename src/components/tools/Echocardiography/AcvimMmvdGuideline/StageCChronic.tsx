import React from 'react';
import RecBadge from './RecBadge';

const StageCChronic: React.FC = () => (
  <>
    <div className="acvim-scroll">
      <table className="acvim-tx">
        <thead>
          <tr><th style={{ width: '14%' }}>약물 · 항목</th><th style={{ width: '80%' }}>용법 및 요점</th><th style={{ width: '6%' }} className="cls">등급 · 근거</th></tr>
        </thead>
        <tbody>
          <tr><td className="drug">Furosemide</td><td>통상 2 mg/kg PO q12h, 또는 편안함 유지에 필요한 만큼</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Torsemide</td><td>입원 중 furosemide 관리가 어려웠던 환자에서 대체 — furosemide 용량의 1/10~1/20(약 5~10%), 대략 0.1-0.3 mg/kg q24h</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Pimobendan</td><td>0.25-0.3 mg/kg PO q12h 지속</td><td className="cls"><RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /></td></tr>
          <tr><td className="drug">ACEI</td><td>enalapril 또는 benazepril 0.5 mg/kg PO q12h 지속 또는 시작</td><td className="cls"><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></td></tr>
          <tr><td className="drug">Spironolactone</td><td>2.0 mg/kg PO q12-24h, 보조요법. 주된 이득은 aldosterone 길항</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Digoxin</td><td>0.0025-0.005 mg/kg PO q12h, 목표 혈중농도(투약 약 8시간 후) 0.8-1.5 ng/mL. <b>지속성 심방세동이 있을 때만</b> 추가하며 대개 diltiazem과 병용</td><td className="cls"><RecBadge cls="r2b" loe="e3" title="Class IIb · LOE: moderate" /></td></tr>
          <tr><td className="drug">Diltiazem</td><td>심방세동 동반 시 심실반응 조절. 해당 제형의 적은 용량에서 시작해 적정. Holter 평균 심박수를 정상에 가깝게, 최소한 125 bpm 미만으로</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr className="neg"><td className="drug">Beta blocker</td><td>활동성 CHF 증상(심인성 폐수종)이 있는 상태에서 <b>새로 시작하지 않음</b>. 이전부터 사용 중이면 대개 지속하되 저심박출·저체온·서맥 시 감량 고려(<RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" />)</td><td className="cls"><RecBadge cls="r4" loe="e2" title="Class IV · LOE: weak" /></td></tr>
          <tr className="neg"><td className="drug">Nitroglycerin</td><td>만성기에 일상적으로 사용하는 패널 없음</td><td className="cls"><RecBadge cls="r3" loe="e1" title="Class III · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">수술</td><td>합병증률이 낮은 센터에서는 Stage C도 승모판 성형술의 이득을 얻음</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">재택 관리</td><td>체중·식욕·호흡수·심박수 기록과 투약 순응도 지원. <b>안정 시 호흡수의 기저치 대비 상승이 임박한 악화를 가장 잘 예측</b></td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
        </tbody>
      </table>
    </div>

    <div className="acvim-two" style={{ marginTop: 14 }}>
      <div>
        <h3>모니터링</h3>
        <ul className="acvim-tight">
          <li>Furosemide 시작 후 <b>3~14일</b>에 creatinine, BUN, 전해질 측정</li>
          <li>ACEI 시작 후 <b>3~14일</b>에 creatinine, 전해질 측정. creatinine이 기저치 대비 <b>≥30%</b> 상승하면 급성신손상 우려</li>
          <li>저칼륨혈증은 torsemide 투여 동물에서 훨씬 흔함. 확인된 경우에만 칼륨 보충</li>
          <li>ACEI와 spironolactone 병용에도 고칼륨혈증은 비교적 드묾</li>
          <li>심부전이 진행하거나 부정맥이 있는 개는 혈청 magnesium 농도도 함께 확인하고, 저마그네슘혈증(hypomagnesemia)이 확인되면 보충 <RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></li>
        </ul>
      </div>
      <div>
        <h3>식이</h3>
        <ul className="acvim-tight">
          <li>유지 열량 <b>약 60 kcal/kg BW</b>. 데우기, 습식 혼합, 다양한 음식 제공으로 식욕 유도</li>
          <li>심장성 악액질(cardiac cachexia)은 예후가 나쁘고 치료보다 예방이 훨씬 쉬움</li>
          <li>심한 신부전이 동반되지 않는 한 저단백 식이 회피</li>
          <li>사료·간식·사람 음식·투약용 음식까지 포함해 나트륨 중등도 제한, 가공·염장 식품 회피</li>
          <li>매 내원 시 체형지수와 체중 기록</li>
          <li>식욕 저하, 근육 소실, 부정맥이 있으면 omega-3 보충 고려 <RecBadge cls="r2a" loe="e3" title="Class IIa · LOE: moderate" /></li>
        </ul>
      </div>
    </div>
  </>
);

export default StageCChronic;
