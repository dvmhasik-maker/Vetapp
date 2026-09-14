import React from 'react';
import RecBadge from './RecBadge';

const StageDTreatment: React.FC = () => (
  <>
    <div className="acvim-callout">
      Stage D로 판정하기 전에 <b>이뇨제 저항의 교정 가능한 원인</b>을 먼저 점검합니다 — 투약 미이행, 고나트륨 섭취, 장부종에 의한 흡수 지연, 신세뇨관 분비 장애(만성 신장질환·고령·NSAID 병용), 저단백혈증, 저혈압, 네프론 리모델링, 신경호르몬 활성화. 또한 필요한 항부정맥 치료(심방세동의 평균 일일 심박수 &lt;125/분)가 이미 시행 중이어야 합니다.
    </div>

    <h3>급성기 (입원)</h3>
    <div className="acvim-scroll">
      <table className="acvim-tx">
        <thead>
          <tr><th style={{ width: '14%' }}>약물 · 처치</th><th style={{ width: '80%' }}>용법</th><th style={{ width: '6%' }} className="cls">등급 · 근거</th></tr>
        </thead>
        <tbody>
          <tr><td className="drug">Furosemide</td><td>심한 신기능 저하(creatinine &gt;3 mg/dL)가 없으면 2 mg/kg IV bolus 후 추가 bolus 또는 CRI 0.66-1 mg/kg/h, 호흡곤란 완화 시까지 또는 최대 4시간</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Torsemide</td><td>0.1-0.2 mg/kg q12h-q24h(현재 furosemide 용량의 약 5~10%에 해당하는 등가 용량). 잦은 furosemide 분할 투여보다 RAAS 활성화가 적은 것으로 보임</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Nitroprusside<br />또는 Dobutamine</td><td>경구 후부하 감소나 강심 효과를 기다릴 수 없는 위중한 환자에서 CRI. 둘 다 1.0 μg/kg/min으로 시작해 15~30분마다 증량, 최대 약 10-15 μg/kg/min, 12~48시간 유지. 지속 ECG·혈압 감시</td><td className="cls"><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></td></tr>
          <tr><td className="drug">Hydralazine</td><td>0.5-2.0 mg/kg PO, 저용량에서 시작해 매시간 증량하며 적정</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Amlodipine</td><td>약 0.05-0.1 mg/kg PO. 최대 효과가 약 3시간 후에 나타나므로 더 천천히 적정</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Sildenafil</td><td>1-2 mg/kg PO q8h로 시작해 필요 시 적정. 임상적으로 의미 있는 폐성고혈압 동반 시</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Pimobendan</td><td>세 번째 0.3 mg/kg를 추가해 0.3 mg/kg PO q8h까지 증량 가능(허가 외 사용, 보호자 설명·동의 필요)</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">기계환기 · 천자</td><td>건삭 파열 등 급성 악화에서 좌심방이 급증한 역류량을 수용할 시간을 벌어 줌. 필요 시 복강·흉강천자</td><td className="cls"><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></td></tr>
        </tbody>
      </table>
    </div>
    <div className="acvim-note">후부하 감소제 사용 중 수축기혈압 &gt;85 mm Hg 또는 평균동맥압 &gt;60 mm Hg 유지. 투여 시작 후 <b>24~72시간 이내</b> creatinine 재평가. 중증 승모판 역류에서는 후부하 감소가 심박출량을 크게 늘리므로 효과적인 동맥확장제가 반드시 혈압을 떨어뜨리지는 않습니다.</div>

    <h3>만성기 (재택)</h3>
    <div className="acvim-scroll">
      <table className="acvim-tx">
        <thead>
          <tr><th style={{ width: '14%' }}>약물 · 항목</th><th style={{ width: '80%' }}>용법 및 요점</th><th style={{ width: '6%' }} className="cls">등급 · 근거</th></tr>
        </thead>
        <tbody>
          <tr><td className="drug">Furosemide<br />또는 Torsemide</td><td>신기능이 허용하는 범위에서 증량. 증량 후 12~48시간에 신장 지표 감시. 증량 방식(q8h 분할, 경구 1회를 SC로 대체, 유연한 SC 보충)은 패널마다 크게 달랐음</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Torsemide</td><td>시작 0.1-0.2 mg/kg PO(현재 furosemide 용량의 약 5~10%), 필요 시 약 0.6 mg/kg까지 q12h 분할</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Spironolactone</td><td>Stage C에서 시작하지 않았다면 이 단계에서 적응</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Hydrochlorothiazide</td><td>furosemide나 torsemide의 보조. 2~4일 간격 간헐 사용 포함. 급성 신기능 저하와 뚜렷한 전해질 이상 위험 경고</td><td className="cls"><RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Pimobendan</td><td>세 번째 0.3 mg/kg 추가(허가 외), 반복적 구조가 필요하면 그 이상</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Sildenafil</td><td>1-2 mg/kg PO q8h. 운동 관련 증상, 중등도~중증 폐성고혈압 소견이 있는 복수 관리</td><td className="cls"><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></td></tr>
          <tr><td className="drug">Digoxin</td><td>금기가 없는 심방세동 환자에 권고(<RecBadge cls="r2b" loe="e3" title="Class IIb · LOE: moderate" />). 일부 패널은 동율동인 Stage D 전반에도 권고(<RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" />)</td><td className="cls"><RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" /></td></tr>
          <tr className="neg"><td className="drug">Beta blocker</td><td>심방세동 심박수 조절 보조가 아니면 이 단계에서 새로 시작하지 않음. 기존 사용 중이면 중단하지 않되, 호흡곤란이 조절되지 않거나 서맥·저혈압 시 감량</td><td className="cls"><RecBadge cls="r4" loe="e1" title="Class IV · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">진해제 · 기관지확장제</td><td>만성적이고 난치성인 기침에 일부 패널이 사용(진해제 <RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" />, 기관지확장제 <RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" />)</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">식이</td><td>Stage C 권고를 모두 적용. 불응성 체액 저류가 있으면 식욕과 신기능을 해치지 않는 범위에서 나트륨을 더 제한</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
        </tbody>
      </table>
    </div>
    <div className="acvim-note">Stage D에서도 승모판 수술은 가능하고 여건이 되면 적응이 되지만, 주술기 사망률이 높고 전체 생존율은 더 낮게 보고되었습니다.</div>
  </>
);

export default StageDTreatment;
