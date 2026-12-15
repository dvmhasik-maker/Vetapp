import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const ObesityDosingGuide: React.FC = () => (
  <div className="ob-guide">
    <section>
      <h4>1. 두 가지 보정은 서로 다릅니다</h4>
      <div className="ob-guide-table-wrap">
        <table className="ob-guide-table">
          <thead>
            <tr><th></th><th>보정 체중</th><th>보정 BSA</th></tr>
          </thead>
          <tbody>
            <tr><th>단위</th><td>kg</td><td>m²</td></tr>
            <tr><th>계산</th><td>이상체중 그대로</td><td>이상체중을 BSA 공식에 넣은 값</td></tr>
            <tr><th>곱하는 용량</th><td>mg/kg, µg/kg</td><td>mg/m², µg/m²</td></tr>
            <tr><th>대상 약물</th><td>마취 유도제, 진정제, 오피오이드, 근이완제, 국소마취제</td><td>항암제, dexmedetomidine·medetomidine 라벨 용량(개), 대형견 면역억제 용량</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>두 값 모두 <strong>같은 이상체중</strong>에서 출발하지만, 약물의 용량 단위가 kg인지 m²인지에 따라 다른 값을 곱합니다. 결과 화면도 두 구역으로 나눠 표시합니다.</li>
        <li>같은 약이라도 단위에 따라 구역이 다릅니다. 예: dexmedetomidine 라벨 용량(µg/m², 개)은 BSA 구역, 임상 저용량(µg/kg)은 보정 체중 구역에 있습니다.</li>
      </ul>
    </section>

    <section>
      <h4>2. 계산식</h4>
      <ul>
        <li><strong>이상체중(보정 체중)</strong> = 현재 체중 × 100 ÷ (100 + (BCS − 5) × 10). BCS 5 이하는 실제 체중을 그대로 씁니다. 과거 적정 체중을 알면 직접 입력이 더 정확합니다.</li>
        <li><strong>BSA</strong> = K × 체중(g)<sup>2/3</sup> × 10<sup>−4</sup> (개 K = 10.1, 고양이 K = 10.0)</li>
        <li><strong>총 투여량</strong> = 보정 체중 또는 보정 BSA × 용량 × 감량(%) · <strong>부피</strong> = 총 투여량 ÷ 농도</li>
      </ul>
    </section>

    <section>
      <h4>3. 왜 이상체중을 쓰나요</h4>
      <ul>
        <li>지방 조직은 혈류와 대사가 적어 수용성 약물이 거의 분포하지 않습니다. 실제 체중으로 계산하면 혈중 농도가 높아져 과량이 되기 쉽습니다.</li>
        <li>마취 유도제처럼 지용성이어도 작용 시작은 뇌 등 혈류가 많은 조직에서 결정되므로 이상체중으로 시작해 <strong>효과를 보며 적정</strong>합니다.</li>
        <li>국소마취제는 실제 체중으로 계산하면 중독 위험이 커지므로 보정 체중을 기준으로 하세요. Lidocaine IV 볼루스는 개에서 Plumb's 기준 누적 최대량(8 mg/kg)을 함께 표시합니다. 고양이는 Plumb's에 누적 최대량 표기가 없고, 리도카인에 매우 민감하므로 신중히 사용하세요.</li>
        <li>Bupivacaine은 Plumb's에 별도의 최대량 표기가 없어 국소 침윤·복강내·경막외 용도별 용량으로 나눴습니다. 여러 용도를 함께 쓰면 합계가 커지지 않도록 주의하세요.</li>
      </ul>
    </section>

    <section>
      <h4>4. 사용 시 주의</h4>
      <ul>
        <li>BSA 용량은 소형견·고양이에서 상대적으로 과량이 되기 쉽습니다. 독소루비신은 15 kg 미만 개와 고양이에서 1 mg/kg을, prednisolone 면역억제 용량은 25 kg 미만 개에서 2 mg/kg/일을 자동 적용합니다.</li>
        <li>Dexmedetomidine·medetomidine의 µg/m² 용량은 <strong>개 제품 라벨</strong> 값입니다. 고양이는 µg/kg 용량을 사용하세요.</li>
        <li>수의학에서 비만 환자 용량 보정 근거는 주로 전문가 의견 수준입니다. 기본값은 대표적인 교과서·가이드라인 값이며, 투여 전 사용 중인 프로토콜과 최신 처방 자료로 확인하세요.</li>
      </ul>
    </section>

    <GuideFAQ
      items={[
        {
          q: '흡입마취제나 CRI 약물은 왜 없나요?',
          a: '흡입마취제는 MAC으로 조절해 체중 보정 대상이 아닙니다. CRI 약물은 CRI 계산기에서 체중 칸에 이 도구의 보정 체중을 넣어 계산하세요.',
        },
        {
          q: '저체중(BCS 1–4) 환자는 어떻게 계산되나요?',
          a: '보정하지 않고 실제 체중을 그대로 씁니다. 저체중 환자는 근육량 감소·저알부민혈증 등으로 약물 감수성이 높을 수 있어 감량 여부를 따로 판단하세요.',
        },
      ]}
    />

    <div className="ob-guide-ref">
      <p>※ 참고 문헌: Withrow & MacEwen's Small Animal Clinical Oncology, 6th ed. Elsevier; 2019.</p>
      <p>※ 참고 문헌: Swann JW, et al. ACVIM consensus statement on the treatment of immune-mediated hemolytic anemia in dogs. J Vet Intern Med. 2019;33:1141–1172.</p>
      <p>※ 참고 문헌: Grubb T, et al. 2020 AAHA Anesthesia and Monitoring Guidelines for Dogs and Cats. J Am Anim Hosp Assoc. 2020;56:59–82.</p>
      <p>※ 참고 문헌: Monteiro BP, et al. 2022 WSAVA guidelines for the recognition, assessment and treatment of pain. J Small Anim Pract. 2023;64:177–254.</p>
      <p>※ 참고 문헌: Budde JA, McCluskey DM, eds. Plumb's Veterinary Drug Handbook, 10th ed. Wiley-Blackwell; 2023. (Lidocaine p.758, Bupivacaine pp.145–146)</p>
      <p>※ 참고 문헌: Lumb & Jones' Veterinary Anesthesia and Analgesia, 6th ed. Wiley-Blackwell; 2024.</p>
      <p>※ 참고: Dexdomitor®, Domitor® 제품 라벨 (개 용량)</p>
    </div>

    <style>{`
      .ob-guide h4 { font-size: 1.1rem; color: #1e293b; margin: 1.5rem 0 0.75rem; font-weight: 700; }
      .ob-guide section:first-child h4 { margin-top: 0; }
      .ob-guide li { font-size: 0.92rem; color: #475569; line-height: 1.7; word-break: keep-all; }
      .ob-guide ul { padding-left: 20px; margin: 0; }
      .ob-guide-table-wrap { overflow-x: auto; margin-bottom: 12px; }
      .ob-guide-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
      .ob-guide-table th, .ob-guide-table td { border: 1px solid #e2e8f0; padding: 8px 10px; text-align: left; vertical-align: top; color: #334155; word-break: keep-all; }
      .ob-guide-table thead th { background: #f8fafc; color: #64748b; font-size: 0.8rem; }
      .ob-guide-table thead th:nth-child(2) { color: #0f766e; }
      .ob-guide-table thead th:nth-child(3) { color: #6d28d9; }
      .ob-guide-table tbody th { background: #f8fafc; color: #64748b; font-weight: 700; white-space: nowrap; }
      .ob-guide-ref { margin-top: 1.5rem; }
      .ob-guide-ref p { font-size: 0.78rem; color: #94a3b8; font-style: italic; margin: 4px 0; }
    `}</style>
  </div>
);

export default ObesityDosingGuide;
