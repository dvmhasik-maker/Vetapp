import React from 'react';

export const StagingOverview: React.FC = () => (
  <>
    <div className="acvim-stages">
      <div className="acvim-stg a">
        <div className="acvim-stg-nm">Stage A</div>
        <p>심근병증 소인(품종·가족력·유전자 변이)은 있으나 심근 질환 증거 없음</p>
      </div>
      <div className="acvim-stg b1">
        <div className="acvim-stg-nm">Stage B1</div>
        <p>무증상 심근병증. 좌심방 정상~경도 확장 — CHF·ATE 위험 낮음</p>
      </div>
      <div className="acvim-stg b2">
        <div className="acvim-stg-nm">Stage B2</div>
        <p>무증상 심근병증. 좌심방 중등도~중증 확장 — CHF·ATE 위험 높음</p>
      </div>
      <div className="acvim-stg c">
        <div className="acvim-stg-nm">Stage C</div>
        <p>CHF 또는 ATE가 현재 있거나 과거에 있었음. 치료로 소실돼도 C 유지</p>
      </div>
      <div className="acvim-stg d">
        <div className="acvim-stg-nm">Stage D</div>
        <p>표준 치료에 불응하는 CHF</p>
      </div>
    </div>
    <div className="acvim-callout">
      병기는 <b>표현형과 무관</b>하게 적용합니다. B1·B2는 <b>좌심방 크기</b>로 나누며, 좌심방이 클수록 CHF·ATE 위험이 높습니다.
      벽두께는 표현형 진단 기준이지 병기 기준이 아닙니다.
    </div>
    <div className="acvim-note">
      원문은 좌심방 확장을 "경도 / 중등도~중증"으로만 표현합니다. 이 도구는 LA:Ao 1.5 / 1.8 / 2.0, LA 지름 16 / 18 / 20 mm를 문헌 관례값으로 사용합니다.
    </div>
  </>
);

export const PhenotypeTable: React.FC = () => (
  <div className="acvim-scroll">
    <table className="acvim-tx">
      <thead>
        <tr><th style={{ width: '22%' }}>표현형</th><th>정의 (ACVIM 2020 Table 3)</th></tr>
      </thead>
      <tbody>
        <tr><td className="drug">HCM</td><td>확장되지 않은 LV에서 미만성 또는 국소성 벽두께 증가</td></tr>
        <tr><td className="drug">RCM 심내막형</td><td>뚜렷한 심내막 반흔(대개 중격–자유벽 가교) → 고정성 중간 LV 폐쇄 가능, 흔히 심첨부 얇아짐·동맥류. LA 또는 양심방 확장</td></tr>
        <tr><td className="drug">RCM 심근형</td><td>LV 크기·벽두께 정상, LA 또는 양심방 확장</td></tr>
        <tr><td className="drug">DCM</td><td>진행성 심실 확장을 동반한 LV 수축기능 저하, 벽두께 정상 또는 감소, 심방 확장</td></tr>
        <tr><td className="drug">ARVC</td><td>심한 RA·RV 확장, 흔히 RV 수축기능 저하와 RV 벽 얇아짐. 좌심도 침범 가능</td></tr>
        <tr><td className="drug">비특이 표현형</td><td>위 범주로 설명되지 않는 심근병증 — 형태와 기능을 상세히 기술</td></tr>
      </tbody>
    </table>
  </div>
);
