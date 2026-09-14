import React from 'react';
import RecBadge from './RecBadge';

const StageCAcute: React.FC = () => (
  <div className="acvim-scroll">
    <table className="acvim-tx">
      <thead>
        <tr><th style={{ width: '14%' }}>약물 · 처치</th><th style={{ width: '80%' }}>용법</th><th style={{ width: '6%' }} className="cls">등급 · 근거</th></tr>
      </thead>
      <tbody>
        <tr><td className="drug">Furosemide</td><td>2 mg/kg IV 또는 IM → 호흡수·호흡노력이 뚜렷이 개선되거나 4시간에 걸쳐 총 8 mg/kg에 도달할 때까지 매시간 2 mg/kg IV 또는 IM</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">Furosemide CRI</td><td>초기 bolus 후 0.66-1 mg/kg/hour — 거품 배출을 동반한 심한 호흡곤란, 방사선상 white-out, bolus 후 2시간 내 호흡 개선 실패 시</td><td className="cls"><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></td></tr>
        <tr><td className="drug">Pimobendan</td><td>0.25-0.3 mg/kg PO q12h</td><td className="cls"><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></td></tr>
        <tr><td className="drug">산소</td><td>온·습도 조절 산소장 또는 비강 카테터</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">천자</td><td>환기를 저해하거나 호흡곤란을 유발하는 삼출에 대해 복강·흉강천자</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">진정</td><td>Butorphanol 0.2-0.25 mg/kg IM 또는 IV(가장 흔히 사용) · Buprenorphine 0.0075-0.01 mg/kg + Acepromazine 0.01-0.03 mg/kg IV, IM 또는 SC · morphine, hydrocodone도 제시됨. 혈압과 호흡반응 감시 필요</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">Dobutamine</td><td>2.5-10 μg/kg/min CRI, 2.5 μg/kg/min에서 시작해 점증. 지속 ECG 감시, 빈맥이나 이소성 박동 시 감량</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">Sodium nitroprusside</td><td>1-15 μg/kg/min IV CRI, 최대 48시간. 불가 시 경구 동맥확장제(hydralazine, amlodipine) 적정</td><td className="cls"><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></td></tr>
        <tr><td className="drug">ACEI</td><td>enalapril 또는 benazepril 0.5 mg/kg PO q12h. furosemide·pimobendan 병용 시 급성기 근거는 불명확</td><td className="cls"><RecBadge cls="r2b" loe="e2" title="Class IIb · LOE: weak" /></td></tr>
        <tr><td className="drug">Nitroglycerin</td><td>연고 약 1/2 inch per 10 kg BW, 제모 부위 도포, 입원 첫 24~36시간. 일부는 12시간 도포·12시간 휴약, 일부는 사용하지 않음</td><td className="cls"><RecBadge cls="r2b" loe="e2" title="Class IIb · LOE: weak" /></td></tr>
        <tr><td className="drug">간호</td><td>이뇨 시작 후 물 자유 급여 · 환경 온습도 유지 · 머리를 높이고 진정 환자는 흉와위</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
      </tbody>
    </table>
  </div>
);

export default StageCAcute;
