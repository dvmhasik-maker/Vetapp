import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const PreAnestheticGuide: React.FC = () => (
  <div className="pa-guide">
    <section>
      <h4>1. 이 도구의 사용법</h4>
      <p>
        환자 정보, 기저 질환, 혈액검사, 활력징후를 입력하면 <strong>ASA 등급 제안</strong>, 위험 요소별 <strong>프로토콜 조정</strong>,
        권장 검사, 금식 안내, 체중별 <strong>응급약 용량</strong>을 한 장의 리포트로 정리합니다. 비워둔 검사 항목은 평가하지 않습니다.
      </p>
    </section>

    <section>
      <h4>2. ASA 등급 제안 방식</h4>
      <ul>
        <li>입력한 기저 질환과 검사 이상마다 등급을 매기고, <strong>가장 높은 등급</strong>을 제안합니다. 근거 목록이 함께 표시됩니다.</li>
        <li>ASA는 임상적 판단이 들어가는 분류이므로 결과 화면에서 <strong>최종 등급을 직접 바꿀 수</strong> 있습니다. 리포트에는 최종 등급이 기록됩니다.</li>
        <li>응급 시술이면 등급 뒤에 <strong>E</strong>가 붙습니다.</li>
      </ul>
    </section>

    <section>
      <h4>3. 금식 기준 (AAHA 2020)</h4>
      <ul>
        <li><strong>건강한 환자:</strong> 음식 4–6시간 금식, 물은 자유 급수</li>
        <li><strong>8주 미만 또는 2 kg 미만:</strong> 금식 1–2시간 이내, 수술 전 습식 사료 급여, 혈당 모니터링</li>
        <li><strong>당뇨:</strong> 음식 2–4시간 금식, 마취 2–4시간 전 평소 식사 1/2과 인슐린 1/2 용량</li>
        <li><strong>역류 병력·위험:</strong> 물·음식 6–12시간 제한, 유도 4–6시간 전 평소 양의 10–25% 급여 고려</li>
        <li><strong>응급:</strong> 가능한 한 빨리 진행하되 유도 전 안정화</li>
      </ul>
      <p className="pa-guide-note">단두종은 역류 위험군으로 분류해 안내합니다.</p>
    </section>

    <section>
      <h4>4. 응급약 용량</h4>
      <p>
        RECOVER 2024 CPR 가이드라인 기준 용량을 체중으로 계산합니다. lidocaine은 개에서만, amiodarone은 고양이에서만 표시됩니다.
        주입량(mL)은 표에 적힌 농도 기준이므로 <strong>병원에서 쓰는 제제의 농도를 꼭 확인</strong>하세요.
      </p>
    </section>

    <GuideFAQ
      items={[
        {
          q: '혈액검사 참고범위가 우리 병원 기계와 다릅니다.',
          a: '이 도구의 참고범위는 일반적인 값입니다. 검사기관·장비마다 범위가 다르므로 경계 근처 값은 병원 장비의 참고범위로 다시 확인하세요.',
        },
        {
          q: '단두종인데 호흡기 질환을 "없음"으로 하면 ASA가 어떻게 되나요?',
          a: '단두종 자체를 상부 기도 저항 위험으로 보고 ASA II를 제안합니다. 단두종 기도 증후군(BOAS) 증상이 뚜렷하면 호흡기 질환 정도를 함께 선택하세요.',
        },
        {
          q: '심장 질환 병기는 어디서 확인하나요?',
          a: '심초음파 도구에서 ACVIM 병기를 확인한 뒤 이 도구의 "심장 질환 병기"에 선택하면 됩니다. 새로 발견된 심잡음이 있다면 마취 전 심장 평가를 권장합니다.',
        },
      ]}
    />

    <div className="pa-guide-ref">
      <p>※ 참고 문헌: Grubb T, et al. 2020 AAHA Anesthesia and Monitoring Guidelines for Dogs and Cats. J Am Anim Hosp Assoc. 2020.</p>
      <p>※ 참고 문헌: RECOVER Initiative. 2024 RECOVER Guidelines: Updated treatment recommendations for CPR in dogs and cats. J Vet Emerg Crit Care. 2024.</p>
    </div>

    <style>{`
      .pa-guide h4 { font-size: 1.1rem; color: #1e293b; margin: 1.5rem 0 0.75rem; font-weight: 700; }
      .pa-guide section:first-child h4 { margin-top: 0; }
      .pa-guide p, .pa-guide li { font-size: 0.92rem; color: #475569; line-height: 1.7; word-break: keep-all; }
      .pa-guide ul { padding-left: 20px; margin: 0; }
      .pa-guide-note { font-size: 0.82rem !important; color: #64748b !important; margin-top: 6px; }
      .pa-guide-ref { margin-top: 1.5rem; }
      .pa-guide-ref p { font-size: 0.78rem; color: #94a3b8; font-style: italic; margin: 4px 0; }
    `}</style>
  </div>
);

export default PreAnestheticGuide;
