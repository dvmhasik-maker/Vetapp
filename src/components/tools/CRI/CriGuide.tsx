import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const CriGuide: React.FC = () => (
  <div className="cri-guide">
    <section>
      <h4>1. 계산 방식</h4>
      <ul>
        <li><strong>수액 백 첨가:</strong> 백이 비는 시간(백 용량 ÷ 수액 속도) 동안 목표 용량이 들어가도록 백에 넣을 원액을 계산합니다. TLK처럼 진통제를 유지 수액에 섞을 때 씁니다. 수액 속도는 기본으로 유지 수액 속도(2024 AAHA/AAFP: 개 132 × BW<sup>0.75</sup>, 고양이 80 × BW<sup>0.75</sup> mL/일)가 채워지며, 탈수 교정·지속 손실이 있으면 직접 바꿔 입력하세요.</li>
        <li><strong>시린지 펌프:</strong> 희석 총량과 펌프 속도로 시린지가 비는 시간을 구하고, 그동안 들어갈 원액 양과 희석액 양을 계산합니다.</li>
        <li><strong>DKA 인슐린:</strong> regular insulin을 250 mL 생리식염수에 섞고(개 2.2 U/kg, 고양이 1.1 U/kg) 혈당에 따라 속도를 조절하는 방식입니다.</li>
      </ul>
    </section>

    <section>
      <h4>2. 사용 시 주의</h4>
      <ul>
        <li>수액 백 첨가 방식은 <strong>수액 속도를 바꾸면 약물 용량도 같이 바뀝니다.</strong> 승압·강심제처럼 용량을 따로 조절해야 하는 약물은 시린지 펌프로 별도 주입하세요.</li>
        <li>원액 농도는 흔한 시판 제제 기준입니다. 병원 제제의 농도가 다르면 직접 바꿔 주세요.</li>
        <li>직접 입력한 약물은 권장 범위를 입력해야 범위 경고가 동작합니다.</li>
      </ul>
    </section>

    <GuideFAQ
      items={[
        {
          q: '수액 계산기의 TLK는 어디로 갔나요?',
          a: '수액 계산기 결과 화면의 "CRI·TLK 계산기로 이동" 버튼을 누르면 체중·수액 속도·백 용량이 그대로 넘어오고, 기본으로 TLK 세 약물이 들어가 있습니다.',
        },
        {
          q: '약물 원액이 백 용량의 5%를 넘는다는 경고가 나옵니다.',
          a: '넣는 원액만큼 전체 부피가 늘어 실제 농도가 조금 낮아집니다. 정확도를 높이려면 넣을 원액과 같은 양의 수액을 먼저 빼고 약물을 넣으세요.',
        },
      ]}
    />

    <div className="cri-guide-ref">
      <p>※ 참고 문헌: Monteiro BP, et al. 2022 WSAVA guidelines for the recognition, assessment and treatment of pain. J Small Anim Pract. 2023;64:177–254.</p>
      <p>※ 참고 문헌: MSD Veterinary Manual — Assessment of Resuscitation Efforts in Animals; Regular Insulin CRI for DKA in Dogs and Cats.</p>
    </div>

    <style>{`
      .cri-guide h4 { font-size: 1.1rem; color: #1e293b; margin: 1.5rem 0 0.75rem; font-weight: 700; }
      .cri-guide section:first-child h4 { margin-top: 0; }
      .cri-guide li { font-size: 0.92rem; color: #475569; line-height: 1.7; word-break: keep-all; }
      .cri-guide ul { padding-left: 20px; margin: 0; }
      .cri-guide-ref { margin-top: 1.5rem; }
      .cri-guide-ref p { font-size: 0.78rem; color: #94a3b8; font-style: italic; margin: 4px 0; }
    `}</style>
  </div>
);

export default CriGuide;
