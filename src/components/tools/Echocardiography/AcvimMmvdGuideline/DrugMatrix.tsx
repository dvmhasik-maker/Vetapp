import React from 'react';
import RecBadge from './RecBadge';

const DrugMatrix: React.FC = () => (
  <>
    <div className="acvim-scroll">
      <table className="acvim-mx">
        <thead>
          <tr>
            <th className="lft" style={{ width: '15%' }}>약물</th>
            <th className="lft" style={{ width: '30%' }}>용량</th>
            <th style={{ width: '11%' }}>B1</th>
            <th style={{ width: '14%' }}>B2</th>
            <th style={{ width: '15%' }}>C</th>
            <th style={{ width: '15%' }}>D</th>
          </tr>
        </thead>
        <tbody>
          <tr className="grp"><td colSpan={6}>기본 약물</td></tr>
          <tr>
            <td className="drug">Pimobendan</td>
            <td className="dose">0.25-0.3 mg/kg PO q12h</td>
            <td className="m"><span className="n">✕</span></td>
            <td className="m"><span className="y">●</span><small><RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /></small></td>
            <td className="m"><span className="y">●</span><small><RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /> (만성)</small></td>
            <td className="m"><span className="y">●</span><small>0.3 mg/kg q8h까지 증량 가능(허가 외)</small></td>
          </tr>
          <tr>
            <td className="drug">Furosemide</td>
            <td className="dose">급성 2 mg/kg IV·IM 매시간, 4시간 총 8 mg/kg까지<br />만성 2 mg/kg PO q12h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="n">✕</span><small>CHF 치료제</small></td>
            <td className="m"><span className="y">●</span><small>CRI 0.66-1 mg/kg/h</small></td>
            <td className="m"><span className="y">●</span><small>8 mg/kg/day 초과 = D</small></td>
          </tr>
          <tr>
            <td className="drug">Torsemide</td>
            <td className="dose">furosemide 용량의 5~10%<br />약 0.1-0.3 mg/kg q24h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>furosemide 조절 실패 시 대체</small></td>
            <td className="m"><span className="y">●</span><small>0.1-0.2 시작, 약 0.6 mg/kg까지 q12h 분할</small></td>
          </tr>
          <tr>
            <td className="drug">ACEI<br />(enalapril·benazepril)</td>
            <td className="dose">0.5 mg/kg PO q12h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>패널 10명 중 5명, <RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></small></td>
            <td className="m"><span className="y">●</span><small><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></small></td>
            <td className="m"><span className="y">●</span><small>지속</small></td>
          </tr>
          <tr>
            <td className="drug">Spironolactone</td>
            <td className="dose">2.0 mg/kg PO q12-24h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="n">✕</span><small>일상적 사용 비권고</small></td>
            <td className="m"><span className="y">●</span><small><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></small></td>
            <td className="m"><span className="y">●</span><small>미시작 시 이 단계에서 적응</small></td>
          </tr>

          <tr className="grp"><td colSpan={6}>부정맥 · 심박수 조절</td></tr>
          <tr>
            <td className="drug">Diltiazem</td>
            <td className="dose">적은 용량에서 시작해 적정<br />목표 평균 심박수 &lt;125 bpm</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>심방세동 동반 시</small></td>
            <td className="m"><span className="p">○</span><small>심방세동 동반 시</small></td>
          </tr>
          <tr>
            <td className="drug">Digoxin</td>
            <td className="dose">0.0025-0.005 mg/kg PO q12h<br />목표 0.8-1.5 ng/mL (투약 8시간 후)</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>지속성 심방세동에 한해, diltiazem 병용</small></td>
            <td className="m"><span className="p">○</span><small>심방세동에 권고, 일부는 동율동에도</small></td>
          </tr>
          <tr className="neg">
            <td className="drug">Beta blocker</td>
            <td className="dose">—</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="n">✕</span><small><RecBadge cls="r3" loe="e2" title="Class III · LOE: weak" /></small></td>
            <td className="m"><span className="n">✕</span><small>IV, 신규 시작 금기. 기존 사용은 대개 유지</small></td>
            <td className="m"><span className="n">✕</span><small>IV, 심방세동 심박수 조절 보조만 예외</small></td>
          </tr>

          <tr className="grp"><td colSpan={6}>급성기 · 중증 환자</td></tr>
          <tr>
            <td className="drug">Dobutamine</td>
            <td className="dose">2.5-10 μg/kg/min CRI (2.5에서 시작)<br />D에서는 1.0에서 시작해 10-15까지</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>표준치료 반응 불량 시</small></td>
            <td className="m"><span className="p">○</span><small><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></small></td>
          </tr>
          <tr>
            <td className="drug">Sodium nitroprusside</td>
            <td className="dose">1-15 μg/kg/min IV CRI, 최대 48시간</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>반응 나쁜 폐수종</small></td>
            <td className="m"><span className="p">○</span><small><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></small></td>
          </tr>
          <tr>
            <td className="drug">Hydralazine</td>
            <td className="dose">0.5-2.0 mg/kg PO, 매시간 증량하며 적정</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>nitroprusside 불가 시</small></td>
            <td className="m"><span className="p">○</span><small>추가 후부하 감소</small></td>
          </tr>
          <tr>
            <td className="drug">Amlodipine</td>
            <td className="dose">약 0.05-0.1 mg/kg PO, 천천히 적정</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>nitroprusside 불가 시</small></td>
            <td className="m"><span className="p">○</span><small>추가 후부하 감소</small></td>
          </tr>
          <tr>
            <td className="drug">Nitroglycerin</td>
            <td className="dose">연고 약 1/2 inch per 10 kg BW</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>급성 24~36시간<br /><span className="n">✕</span> 만성기 비사용</small></td>
            <td className="m"><span className="z">–</span></td>
          </tr>

          <tr className="grp"><td colSpan={6}>보조 약물</td></tr>
          <tr>
            <td className="drug">Sildenafil</td>
            <td className="dose">1-2 mg/kg PO q8h로 시작, 필요 시 적정</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>폐성고혈압 동반 시, <RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></small></td>
          </tr>
          <tr>
            <td className="drug">Hydrochlorothiazide</td>
            <td className="dose">2~4일 간격 간헐 사용 포함</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>급성 신기능 저하·전해질 이상 주의</small></td>
          </tr>
          <tr>
            <td className="drug">진해제</td>
            <td className="dose">—</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>폐수종 없는 압박성 기침</small></td>
            <td className="m"><span className="p">○</span><small>일부 환자</small></td>
            <td className="m"><span className="p">○</span><small>난치성 기침</small></td>
          </tr>
          <tr>
            <td className="drug">기관지확장제</td>
            <td className="dose">—</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>일부 환자</small></td>
            <td className="m"><span className="p">○</span><small>난치성 기침</small></td>
          </tr>
          <tr>
            <td className="drug">식이</td>
            <td className="dose">유지 열량 약 60 kcal/kg BW (Stage C)</td>
            <td className="m"><span className="n">✕</span><small>식이치료 비권고</small></td>
            <td className="m"><span className="y">●</span><small>경도 나트륨 제한</small></td>
            <td className="m"><span className="y">●</span><small>중등도 나트륨 제한, 악액질 예방</small></td>
            <td className="m"><span className="y">●</span><small>C 권고 + 나트륨 추가 제한</small></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div className="acvim-legend">
      <span><b style={{ color: '#2f7a6f' }}>●</b> 권고</span>
      <span><b style={{ color: '#b07a1f' }}>○</b> 조건부 또는 일부 패널만 권고</span>
      <span><b style={{ color: '#a4493a' }}>✕</b> 권고하지 않음 또는 금기</span>
      <span><b style={{ color: '#b6bfc6' }}>–</b> 해당 단계에서 다루지 않음</span>
    </div>
    <div className="acvim-note">Stage C·D는 급성기(입원)와 만성기(재택)를 합쳐 표시했습니다. 세부 조건은 앞의 단계별 표를 확인하십시오.</div>
  </>
);

export default DrugMatrix;
