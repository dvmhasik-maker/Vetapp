import React from 'react';

export const HcmDiagnosis: React.FC = () => (
  <div className="acvim-two">
    <div>
      <h3>벽두께 기준 (이완기말)</h3>
      <ul className="acvim-tight">
        <li><b>&lt; 5 mm</b> 정상</li>
        <li><b>5–6 mm</b> 회색지대 — 체격, 가족력, LA/LV 형태·기능, DLVOTO, 조직 도플러 속도를 함께 해석. 의심되면 추후 재평가</li>
        <li><b>≥ 6 mm</b> 비대</li>
      </ul>
      <h3>측정 방법</h3>
      <ul className="acvim-tight">
        <li>우측 흉골 장축·단축 <b>2개 이상 영상</b>에서 중격과 자유벽의 <b>가장 두꺼운 부위</b> 측정</li>
        <li>최소 <b>3 심주기</b> 평균, 2D 프레임레이트 &gt; 40 Hz</li>
        <li>2D와 M-mode 값은 서로 바꿔 쓸 수 없음 (M-mode는 국소 비대를 놓칠 수 있음)</li>
      </ul>
    </div>
    <div>
      <h3>HCM 유사 소견(phenocopy) 배제</h3>
      <ul className="acvim-tight">
        <li><b>갑상선기능항진증</b> — 심한 LV 비대를 보이는 경우가 있음. T4 측정</li>
        <li><b>전신 고혈압</b> — 최대 85%에서 미만성·국소성 LV 비대. 혈압 측정</li>
        <li><b>일과성 심근비후(TMT)</b> — 스트레스·전신질환 후 수주~수개월 내 회복</li>
        <li>탈수에 의한 가성비대, 말단비대증, 림프종 등 침윤성 질환</li>
      </ul>
      <h3>DLVOTO</h3>
      <ul className="acvim-tight">
        <li>2D/M-mode의 SAM, 컬러 도플러 난류, 좌측 심첨 영상 CW 도플러로 LVOT 최고 압력차 추정</li>
        <li>고양이에서 DLVOTO는 <b>불량 예후 인자가 아님</b></li>
      </ul>
    </div>
  </div>
);

export const RiskFactors: React.FC = () => (
  <>
    <div className="acvim-two">
      <div>
        <h3>CHF·ATE 위험 인자</h3>
        <ul className="acvim-tight">
          <li>갤럽음, 부정맥</li>
          <li>좌심방 중등도~중증 확장</li>
          <li>좌심방 단축률(LA FS) 감소</li>
          <li>극심한 LV 비대</li>
          <li>LV 수축기능 저하</li>
          <li>SEC 또는 심장 내 혈전</li>
          <li>국소 벽 얇아짐·운동 저하 (경색·섬유화 부위)</li>
          <li>제한성 이완기 충만</li>
        </ul>
      </div>
      <div>
        <h3>급사 위험 인자</h3>
        <ul className="acvim-tight">
          <li>실신 병력</li>
          <li>심실성 부정맥</li>
          <li>좌심방 확장</li>
          <li>국소 LV 운동 저하</li>
        </ul>
        <h3>항혈전 요법 대상</h3>
        <ul className="acvim-tight">
          <li>좌심방 중등도~중증 확장, LA FS 감소, 좌심이 속도 감소, SEC → <b>clopidogrel</b></li>
        </ul>
      </div>
    </div>
    <div className="acvim-note">
      원문은 위험 인자를 정성적으로만 제시합니다. 이 도구는 LA FS ≤ 12%, LAA 속도 &lt; 0.2 m/s, 극심한 비대 ≥ 9 mm, FS &lt; 30%를 문헌 관례값으로 사용합니다.
    </div>
  </>
);
