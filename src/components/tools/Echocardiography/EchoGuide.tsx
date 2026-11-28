import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const EchoGuide: React.FC = () => {
  return (
    <div className="echo-guide-content">
      <section className="guide-section">
        <h4>1. 심초음파(Echocardiography)의 목적</h4>
        <p>
          심초음파는 심장의 구조와 기능을 비침습적으로 평가하는 가장 중요한 도구입니다. 심실의 크기, 벽의 두께, 수축력, 판막의 상태 등을 실시간으로 관찰하여 심장 질환의 유무와 단계를 결정합니다.
        </p>
      </section>

      <section className="guide-section">
        <h4>2. 주요 평가 지표</h4>
        <ul className="guide-list">
          <li><strong>LA/Ao Ratio:</strong> 대동맥 대비 좌심방의 크기. 좌심방 확장을 평가하는 핵심 지표입니다. (정상: 개 1.6 미만, 고양이 1.5 미만)</li>
          <li><strong>LVIDd (Normalized):</strong> 좌심실 확장기말 내경. 체중에 맞춰 표준화하여 심실 확장을 평가합니다.</li>
          <li><strong>FS (Fractional Shortening):</strong> 심실 중격과 후벽의 변화율을 통해 심장의 수축력을 평가합니다.</li>
          <li><strong>EPSS:</strong> 승모판 전엽과 심실 중격 사이의 거리. 좌심실 수축 기능 저하 시 이 거리가 멀어집니다.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>3. ACVIM 심부전 단계 (MMVD 기준)</h4>
        <ul className="guide-list">
          <li><strong>Stage A:</strong> 질환 위험군 (카발리에 킹 찰스 스패니얼 등 호발 견종).</li>
          <li><strong>Stage B1:</strong> 심잡음은 있으나 심비대 증거가 없음.</li>
          <li><strong>Stage B2:</strong> 심잡음과 심비대 증거가 있음 (치료 시작 시점).</li>
          <li><strong>Stage C:</strong> 과거 또는 현재 심부전 증상(폐수종 등)이 나타난 상태.</li>
          <li><strong>Stage D:</strong> 표준 치료에 반응하지 않는 말기 심부전.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>4. 고양이 심근병증 (ACVIM 2020 컨센서스)</h4>
        <p>
          고양이는 먼저 <strong>표현형</strong>(HCM, RCM, DCM, ARVC, 비특이 표현형)을 분류하고, 표현형과 무관하게 <strong>병기</strong>를 매깁니다.
        </p>
        <ul className="guide-list">
          <li><strong>HCM 벽두께:</strong> 이완기말 2D 측정 기준 5 mm 미만 정상, 5–6 mm 회색지대, 6 mm 이상 비대.</li>
          <li><strong>B1 / B2:</strong> 무증상 단계를 <strong>좌심방 크기</strong>로 구분합니다. 중등도 이상 확장이면 B2(CHF·ATE 고위험).</li>
          <li><strong>C / D:</strong> 초음파 수치가 아니라 CHF 또는 ATE의 <strong>임상 병력</strong>으로 결정합니다.</li>
          <li><strong>유사 소견 배제:</strong> LV 비대가 보이면 갑상선기능항진증, 전신 고혈압, 탈수, 일과성 심근비후 등을 먼저 배제합니다.</li>
        </ul>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'Stage B1과 B2를 나누는 기준이 헷갈립니다.',
            a: 'B2는 심잡음과 함께 좌심방/좌심실 확장의 방사선학적·초음파적 증거가 모두 있고, LA/Ao ≥ 1.6, 정규화 LVIDd ≥ 1.7 등 ACVIM 컨센서스의 구체적 수치 기준을 만족해야 합니다. 수치가 경계선에 있다면 단일 검사보다 추적 관찰을 통한 변화 추이가 더 중요합니다.',
          },
          {
            q: 'FS(단축률)만으로 심장 수축력을 판단해도 되나요?',
            a: 'FS는 전부하·후부하에 영향을 크게 받아 판막 질환이나 승모판 폐쇄부전이 있는 환자에서는 실제 심근 수축력보다 과대평가될 수 있습니다. EPSS, LV 벽 운동 등 다른 지표와 함께 종합적으로 해석해야 합니다.',
          },
          {
            q: '무증상 환자에서 B2 단계로 진단되면 바로 투약을 시작하나요?',
            a: 'EPIC 연구 결과에 따라 무증상 B2 단계에서도 피모벤단(Pimobendan) 투약이 심부전 발생을 지연시키는 것으로 알려져 있어, 진단 기준을 충족하면 증상 발현 전이라도 치료 시작을 고려합니다.',
          },
          {
            q: '고양이에서 벽두께가 7 mm 이상이면 Stage C인가요?',
            a: '아닙니다. 벽두께는 HCM 표현형을 진단하는 기준입니다. 무증상 고양이는 좌심방 크기에 따라 B1 또는 B2로 나뉘고, Stage C는 울혈성 심부전이나 대동맥 혈전색전증이 실제로 발생했을 때 붙입니다.',
          },
          {
            q: '고양이 HCM에서 항혈전제는 언제 시작하나요?',
            a: 'ACVIM 2020 컨센서스는 좌심방 중등도~중증 확장, 좌심방 기능(LA FS) 저하, 좌심이 혈류 속도 감소, SEC가 있으면 clopidogrel(18.75 mg/cat PO q24h)을 권장합니다. SEC가 없다고 해서 혈전 위험이 낮다고 볼 수는 없습니다.',
          },
          {
            q: '무증상 HCM 고양이에게 쓸 수 있는 약이 있나요?',
            a: '2025년 FDA가 서방형 sirolimus(Felycin-CA1)를 무증상 HCM 고양이의 심실비대 관리용으로 조건부 승인했습니다. 주 1회 투여하며 간질환·당뇨병 고양이에는 사용하지 않습니다. Atenolol은 심한 DLVOTO에서 고려할 수 있지만 생존율 개선 근거는 없습니다.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ 참고 문헌: Keene BW, et al. ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs. 2019.</p>
        <p>※ 참고 문헌: Luis Fuentes V, et al. ACVIM consensus statement guidelines for the classification, diagnosis, and management of cardiomyopathies in cats. J Vet Intern Med. 2020.</p>
      </div>

      <style>{`
        .echo-guide-content h4 {
          font-size: 1.1rem;
          color: #1e293b;
          margin: 1.5rem 0 0.75rem;
          font-weight: 700;
        }
        .echo-guide-content h4:first-child {
          margin-top: 0;
        }
        .guide-section p {
          margin-bottom: 1rem;
        }
        .guide-list {
          padding-left: 1.25rem;
          margin-bottom: 1.5rem;
        }
        .guide-list li {
          margin-bottom: 0.5rem;
          position: relative;
        }
        .guide-reference {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid #e2e8f0;
          font-size: 0.8rem;
          color: #94a3b8;
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default EchoGuide;
