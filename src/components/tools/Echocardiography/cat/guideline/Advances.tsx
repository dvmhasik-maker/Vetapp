import React from 'react';

/** 컨센서스(2020) 이후 동향 */
const Advances: React.FC = () => (
  <>
    <div className="acvim-two">
      <div>
        <h3>Sirolimus 서방정 (Felycin-CA1)</h3>
        <ul className="acvim-tight">
          <li>2025년 3월 FDA <b>조건부 승인</b> — 무증상 HCM 고양이의 심실비대 관리. 고양이 HCM에 승인된 첫 약물</li>
          <li>목표 용량 <b>0.3 mg/kg PO 주 1회</b></li>
          <li>기존 간질환·당뇨병 고양이에는 사용하지 않음</li>
          <li>근거: RAPACAT 위약 대조 연구(무증상 HCM 43마리) — LV 비대 진행 억제</li>
        </ul>
      </div>
      <div>
        <h3>심근 미오신 억제제 (aficamten 등)</h3>
        <ul className="acvim-tight">
          <li><b>전임상 단계</b> — 실험용 고양이 모델에서 LVOT 압력차와 DLVOTO 빈도 감소</li>
          <li>용량 의존적 LV 수축기능 저하가 관찰되어 안전성 확인 필요</li>
          <li>자연 발생 HCM 고양이에서 장기 투여 연구는 아직 없음</li>
        </ul>
        <h3>보조 검사</h3>
        <ul className="acvim-tight">
          <li>NT-proBNP: 선별에 도움이 되지만 개체별 중증도 분류에는 사용할 수 없음</li>
          <li>유전자 검사: MYBPC3 변이 (메인쿤 A31P, 랙돌 R820W) — Stage A 판정에 활용</li>
        </ul>
      </div>
    </div>
    <div className="acvim-note">컨센서스(2020) 이후 자료이므로 원문 권고 등급이 없습니다. 임상 적용 시 최신 문헌을 함께 확인하세요.</div>
  </>
);

export default Advances;
