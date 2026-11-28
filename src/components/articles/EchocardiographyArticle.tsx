import React from 'react';
import ArticleLayout from './ArticleLayout';

const EchocardiographyArticle: React.FC = () => (
  <ArticleLayout
    title="소동물 심초음파 지표 해석 가이드"
    description="LA/Ao, LVIDd, FS, EPSS 등 핵심 지표의 정상 범위와 ACVIM MMVD·HCM 병기 결정 기준 완전 정리"
    toolPath="/echocardiography"
    toolName="심초음파 지표 계산"
  >
    <h2>1. 소동물 심초음파(Echocardiography)의 역할</h2>
    <p>
      심초음파는 심장의 구조와 기능을 실시간으로 평가할 수 있는 비침습적 영상 검사로, 소동물 심장 질환 진단에서 가장 핵심적인 도구입니다.
      단순한 심장 크기 측정을 넘어 <strong>심실 수축력, 판막 기능, 혈역학적 상태</strong>까지 종합적으로 평가할 수 있습니다.
    </p>
    <p>
      특히 개에서 가장 흔한 심장 질환인 <strong>점액종성 이첨판 질환(MMVD, Myxomatous Mitral Valve Disease)</strong>과
      고양이에서 흔한 <strong>비대성 심근증(HCM, Hypertrophic Cardiomyopathy)</strong>의 병기 결정과 치료 시작 시점 판단에 필수적입니다.
    </p>

    <h2>2. 주요 측정 지표와 정상 범위</h2>

    <h3>LA/Ao Ratio (좌심방/대동맥 비율)</h3>
    <p>
      좌심방(LA)과 대동맥(Ao) 직경의 비율로 <strong>좌심방 확장 여부</strong>를 평가하는 가장 중요한 단일 지표입니다.
      좌심방이 확장된다는 것은 심장이 보상 능력의 한계에 도달하고 있다는 의미입니다.
    </p>
    <ul>
      <li><strong>개 정상:</strong> 1.6 미만</li>
      <li><strong>개 경계:</strong> 1.6~1.8 (주의 관찰)</li>
      <li><strong>개 확장:</strong> 1.8 이상 (B2 단계 기준 중 하나)</li>
      <li><strong>고양이 정상:</strong> 1.5 미만</li>
      <li><strong>고양이 확장 등급:</strong> 경도 1.5~1.8 · 중등도 1.8~2.0 · 중증 2.0 이상 (중등도 이상 = Stage B2)</li>
    </ul>

    <h3>LVIDd Normalized (체중 표준화 좌심실 내경)</h3>
    <p>
      확장기 좌심실 내경을 체중으로 표준화한 값입니다. 개체 간 체격 차이를 보정하여 심실 확장을 공정하게 비교할 수 있습니다.
      ACVIM 2019 가이드라인에서 <strong>B2 단계 진입 기준</strong> 중 하나로 사용됩니다.
    </p>
    <ul>
      <li><strong>B2 기준:</strong> Normalized LVIDd ≥ 1.7 (개, 체중 보정 공식 적용)</li>
    </ul>

    <h3>FS (Fractional Shortening, 분획 단축률)</h3>
    <p>
      수축기와 이완기의 좌심실 내경 차이를 이완기 내경으로 나눈 비율로, <strong>심근 수축력</strong>을 나타냅니다.
    </p>
    <ul>
      <li><strong>개 정상:</strong> 25~45%</li>
      <li><strong>고양이:</strong> 30% 미만이면 수축기능 저하 (DCM·말기 HCM 감별)</li>
      <li><strong>25% 미만 (개):</strong> 수축력 저하 의심 → 확장성 심근증(DCM) 감별</li>
      <li><strong>45% 이상 (개):</strong> 동적 폐색이나 비대성 심근증(HCM) 감별 필요</li>
    </ul>

    <h3>EPSS (E-Point Septal Separation)</h3>
    <p>
      M-mode에서 승모판 전엽 E파 최대 개방점과 심실 중격 사이의 거리입니다.
      좌심실 수축 기능이 저하될수록 심실이 충분히 비워지지 않아 이 거리가 멀어집니다.
    </p>
    <ul>
      <li><strong>개 정상:</strong> 6 mm 미만</li>
      <li><strong>6 mm 이상:</strong> 수축 기능 저하 시사</li>
    </ul>

    <h3>VHS (Vertebral Heart Score)</h3>
    <p>
      흉부 방사선에서 심장 크기를 흉추 길이로 표준화한 지표입니다. 심초음파와 함께 사용하여 심비대를 보조적으로 평가합니다.
    </p>
    <ul>
      <li><strong>개 정상:</strong> 9.7 ± 0.5 (견종별 정상 범위 차이 있음)</li>
      <li><strong>B2 기준 보조:</strong> VHS &gt; 10.5 또는 VLAS &gt; 2.04 (품종별 기준 적용)</li>
    </ul>

    <h2>3. ACVIM 2019 MMVD 병기 분류 (개)</h2>
    <p>
      2019년 개정된 ACVIM 가이드라인은 개 MMVD를 아래와 같이 분류하며, 각 단계별로 치료 방침이 달라집니다.
    </p>
    <ul>
      <li><strong>Stage A:</strong> 심장 질환 발생 위험이 높은 견종 (카발리에 킹 찰스 스패니얼 등). 현재 심잡음 없음. 정기 검진 권장.</li>
      <li><strong>Stage B1:</strong> 승모판 역류에 의한 심잡음은 있으나, 영상 검사에서 심비대 소견 없음. 치료 불필요, 6~12개월마다 재검진.</li>
      <li>
        <strong>Stage B2:</strong> 심잡음 있고 심비대 기준 충족 (아래 3가지 중 2개 이상):
        <ul>
          <li>VHS &gt; 10.5 또는 VLAS &gt; 2.04</li>
          <li>LA/Ao ≥ 1.6</li>
          <li>Normalized LVIDd ≥ 1.7</li>
        </ul>
        이 단계부터 Pimobendan 투여 시작 (0.25 mg/kg BID). 최근 연구(EPIC trial)에서 심부전 발생 시간을 15개월 이상 지연시킴이 입증됨.
      </li>
      <li><strong>Stage C:</strong> 과거 또는 현재 울혈성 심부전 증상(폐수종, 복수 등) 동반. Pimobendan + Furosemide + ACE 억제제 병용.</li>
      <li><strong>Stage D:</strong> 표준 치료에 반응하지 않는 불응성 심부전. 용량 증량 또는 Spironolactone, Sildenafil 등 추가 약제 고려.</li>
    </ul>

    <h2>4. 고양이 심근병증 평가 (ACVIM 2020)</h2>
    <p>
      ACVIM 2020 컨센서스는 고양이 심근병증을 먼저 <strong>표현형</strong>으로 분류하고,
      표현형과 별개로 <strong>병기(A·B1·B2·C·D)</strong>를 매깁니다.
    </p>

    <h3>표현형 분류</h3>
    <ul>
      <li><strong>HCM:</strong> 확장되지 않은 좌심실에서 미만성 또는 국소성 벽두께 증가</li>
      <li><strong>RCM 심내막형:</strong> 중격과 자유벽을 잇는 심내막 반흔, 좌심방 또는 양심방 확장</li>
      <li><strong>RCM 심근형:</strong> 좌심실 크기·벽두께는 정상, 좌심방 또는 양심방 확장</li>
      <li><strong>DCM:</strong> 좌심실 확장과 수축기능 저하, 벽두께 정상 또는 감소</li>
      <li><strong>ARVC:</strong> 우심방·우심실의 심한 확장, 흔히 우심실 수축기능 저하 동반</li>
      <li><strong>비특이 표현형:</strong> 위 범주로 설명되지 않는 경우 — 형태와 기능을 상세히 기술</li>
    </ul>

    <h3>HCM 벽두께 기준 (이완기말, 2D)</h3>
    <ul>
      <li><strong>5 mm 미만:</strong> 정상</li>
      <li><strong>5~6 mm:</strong> 회색지대 — 체격·가족력·좌심방 크기 등을 함께 보고, 의심되면 6~12개월 뒤 재평가</li>
      <li><strong>6 mm 이상:</strong> 비대 (HCM)</li>
      <li><strong>9 mm 이상:</strong> 극심한 비대 — 심부전 위험 인자</li>
    </ul>
    <p>
      우측 흉골 장축·단축 2개 이상 영상에서 중격과 자유벽의 <strong>가장 두꺼운 부위</strong>를 측정합니다.
      2D와 M-mode 값은 서로 바꿔 쓸 수 없고, M-mode는 국소 비대를 놓칠 수 있어 2D 측정을 우선합니다.
    </p>

    <h3>병기 분류</h3>
    <ul>
      <li><strong>Stage A:</strong> 소인(호발 품종·가족력·유전자 변이)은 있으나 심근 질환 증거 없음</li>
      <li><strong>Stage B1:</strong> 무증상 심근병증, 좌심방 정상~경도 확장 — 대개 치료 없이 매년 재평가</li>
      <li><strong>Stage B2:</strong> 무증상 심근병증, 좌심방 중등도~중증 확장 — 혈전색전증 위험이 있으면 Clopidogrel(18.75 mg/cat PO q24h)</li>
      <li><strong>Stage C:</strong> 울혈성 심부전 또는 대동맥 혈전색전증(ATE)이 현재 있거나 과거에 있었음 — Furosemide 중심 치료</li>
      <li><strong>Stage D:</strong> 표준 치료에 불응하는 심부전</li>
    </ul>
    <p>
      벽두께는 표현형 진단 기준이고, <strong>병기는 좌심방 크기와 임상 병력</strong>으로 결정합니다.
      벽이 두껍다는 이유만으로 Stage C가 되지 않습니다.
    </p>

    <h3>심부전·혈전색전증 위험 인자</h3>
    <ul>
      <li>좌심방 중등도 이상 확장, 좌심방 단축률(LA FS) 12% 이하, 좌심이 박출 속도 0.2 m/s 미만</li>
      <li>SEC(자발 에코 대조, smoke) 또는 심장 내 혈전</li>
      <li>극심한 비대(9 mm 이상), 좌심실 수축기능 저하(FS 30% 미만), 제한성 이완기 충만(E/A &gt; 2)</li>
      <li>
        <strong>국소 벽 얇아짐·운동 저하 (경색·섬유화 부위):</strong> 좌심실 벽의 일부 구간이 주변보다 얇고 수축기에 잘 움직이지 않는 소견입니다.
        오래된 HCM에서 심근 일부가 경색·섬유화된 결과로, <strong>말기(end-stage) HCM</strong>을 시사하며 급사 위험 인자이기도 합니다.
      </li>
      <li>갤럽음, 부정맥, 실신 병력</li>
    </ul>

    <h3>좌심실 유출로 폐쇄 (DLVOTO)</h3>
    <p>
      승모판 전엽의 수축기 전방운동(SAM) 또는 LVOT 최고속도 2.5 m/s 이상이면 DLVOTO를 동반한 HCM(HOCM)으로 봅니다.
      고양이에서 DLVOTO 자체는 <strong>불량 예후 인자가 아니며</strong>, Atenolol은 심한 폐쇄에서 고려할 수 있지만 생존율 개선 근거는 없습니다.
    </p>

    <h3>최신 동향</h3>
    <p>
      2025년 FDA가 서방형 Sirolimus(Felycin-CA1)를 무증상 HCM 고양이의 심실비대 관리용으로 조건부 승인했습니다.
      0.3 mg/kg를 주 1회 경구 투여하며, 간질환·당뇨병이 있는 고양이에는 사용하지 않습니다.
    </p>
    <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
      ※ 좌심방 확장 등급, LA FS·좌심이 속도, 극심한 비대, FS, LVOT 속도의 수치는 ACVIM 2020 원문이 정성적으로만 제시해 문헌 관례값을 사용했습니다.
    </p>

    <div className="article-callout">
      <div className="article-callout-title">⚠️ 고양이 심부전의 특이성</div>
      <p>고양이는 폐수종 증상이 개와 다르게 나타납니다. 빈호흡(호흡수 &gt; 30회/분)과 개구 호흡이 주요 징후이며, 청진 소견이 경미하거나 없는 경우도 있습니다. 흉수를 동반한 경우 즉시 흉강천자가 필요합니다.</p>
    </div>

    <h2>5. 심초음파 측정의 한계와 주의사항</h2>
    <p>
      심초음파 수치는 측정자 간 변동성(Inter-observer variability)이 있으며, 동일 환자에서도 진정 상태, 호흡, 심박수에 따라 달라질 수 있습니다.
      단일 수치로 판단하기보다 <strong>여러 지표를 종합하고 시계열 추적</strong>하여 경향성을 평가하는 것이 중요합니다.
    </p>

    <div className="article-reference">
      <p>※ 참고 문헌</p>
      <p>· Keene BW, et al. ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs. J Vet Intern Med. 2019.</p>
      <p>· Luis Fuentes V, et al. ACVIM consensus statement guidelines for the classification, diagnosis, and management of cardiomyopathies in cats. J Vet Intern Med. 2020.</p>
      <p>· Boswood A, et al. Effect of Pimobendan in Dogs with Preclinical Myxomatous Mitral Valve Disease and Cardiomegaly (EPIC Study). J Vet Intern Med. 2016.</p>
    </div>
  </ArticleLayout>
);

export default EchocardiographyArticle;
