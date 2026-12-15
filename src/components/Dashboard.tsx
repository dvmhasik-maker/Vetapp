import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Bug,
  Utensils,
  Droplets,
  Activity,
  Heart,
  AlertTriangle,
  Layers,
  ShieldAlert,
  ChevronDown,
  Info,
  Monitor,
  BookOpen,
  ChevronRight,
  Ruler,
  Cat,
  Syringe,
  FlaskConical,
  Scale
} from 'lucide-react';
import { useState } from 'react';
import AdSlot from './common/AdSlot';
import { useSEO } from './common/useSEO';
import LangSwitch from './common/LangSwitch';
import { useLang, toLangPath } from '../i18n/lang';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  /** 영어 버전이 있는 도구만 */
  en?: { name: string; description: string };
}

const tools: Tool[] = [
  {
    id: 'hypothyroidism',
    name: '갑기저',
    description: '갑상선기능저하증 진단 및 관리 지원',
    icon: <Layers size={28} />,
    path: '/hypothyroidism',
    en: { name: 'Hypothyroidism', description: 'Canine hypothyroidism diagnosis and levothyroxine monitoring' }
  },
  {
    id: 'parasites',
    name: '기생충',
    description: '내외부 기생충 감염 치료 프로토콜',
    icon: <Bug size={28} />,
    path: '/parasites',
    en: { name: 'Parasites', description: 'CAPC-based treatment protocols for internal and external parasites' }
  },
  {
    id: 'food-amount',
    name: '사료량',
    description: '반려동물의 체중 및 상태별 권장 사료량 계산',
    icon: <Utensils size={28} />,
    path: '/food-amount',
    en: { name: 'Food Amount', description: 'Daily feeding amount from RER/DER for Royal Canin, Hill\'s and Natural Balance' }
  },
  {
    id: 'fluid-therapy',
    name: '수액',
    description: '탈수 정도 및 체중에 따른 정밀 수액 속도 계산',
    icon: <Droplets size={28} />,
    path: '/fluid-therapy',
    en: { name: 'Fluid Therapy', description: 'Fluid rate from maintenance, dehydration and ongoing losses, with KCl supplementation' }
  },
  {
    id: 'neurological',
    name: '신경증상',
    description: '신경계 이상 부위 확인 및 감별 진단 보조',
    icon: <Activity size={28} />,
    path: '/neurological',
    en: { name: 'Neurolocalization', description: 'Rank likely lesion location from neurologic exam findings' }
  },
  {
    id: 'echocardiography',
    name: '심초음파',
    description: '심장 크기 및 기능을 평가하기 위한 지표 계산',
    icon: <Heart size={28} />,
    path: '/echocardiography',
    en: { name: 'Echocardiography', description: 'Echo indices with ACVIM MMVD staging and feline cardiomyopathy' }
  },
  {
    id: 'poisoning',
    name: '중독',
    description: '섭취한 독성 물질별 위험성 및 응급 처치 가이드',
    icon: <AlertTriangle size={28} />,
    path: '/poisoning',
    en: { name: 'Toxicology', description: 'Toxic doses, signs and treatment for common toxins' }
  },
  {
    id: 'cushing',
    name: '쿠싱',
    description: '부신피질기능항진증 진단 점수 및 관리 모니터링',
    icon: <Stethoscope size={28} />,
    path: '/cushing',
    en: { name: 'Cushing\'s', description: 'Trilostane monitoring with ACTH stimulation and pre-pill cortisol' }
  },
  {
    id: 'atopy',
    name: '아토피',
    description: '견종별 아토피 호발 부위 및 임상 특징 정보',
    icon: <ShieldAlert size={28} />,
    path: '/atopy',
    en: { name: 'Atopic Dermatitis', description: 'Breed-specific predilection sites of canine atopic dermatitis' }
  },
  {
    id: 'heart-size-xray',
    name: '심장크기평가',
    description: '흉부 방사선 사진 랜드마크 클릭으로 VHS·VLAS 자동 측정',
    icon: <Ruler size={28} />,
    path: '/heart-size-xray',
    en: { name: 'VHS · VLAS', description: 'Measure VHS and VLAS by clicking landmarks on radiographs' }
  },
  {
    id: 'cat-obesity',
    name: '고양이비만도',
    description: '몸통 둘레·뒷다리 길이로 계산하는 고양이 체지방률(FBMI)',
    icon: <Cat size={28} />,
    path: '/cat-obesity',
    en: { name: 'Cat Body Fat', description: 'Feline body fat percentage (FBMI) from simple measurements' }
  },
  {
    id: 'pre-anesthetic',
    name: '마취전평가',
    description: 'ASA 등급·프로토콜 조정·금식 기준·응급약 용량 정리',
    icon: <Syringe size={28} />,
    path: '/pre-anesthetic',
    en: { name: 'Pre-Anesthetic', description: 'ASA grade, protocol adjustments, fasting and emergency drug doses' }
  },
  {
    id: 'cri',
    name: 'CRI',
    description: 'TLK 수액 첨가·시린지 펌프 희석·DKA 인슐린 CRI 계산',
    icon: <FlaskConical size={28} />,
    path: '/cri',
    en: { name: 'CRI', description: 'Fluid bag additives (TLK), syringe pump dilution and DKA insulin CRI' }
  },
  {
    id: 'obesity-dosing',
    name: '비만보정용량',
    description: 'BCS 이상체중 기준 보정 BSA(mg/m²)·보정 체중(mg/kg) 약물 용량',
    icon: <Scale size={28} />,
    path: '/obesity-dosing',
    en: { name: 'Obesity Dosing', description: 'Corrected BSA (mg/m²) and corrected weight (mg/kg) doses for obese patients' }
  },
];

const Dashboard: React.FC = () => {
  const [showInfo, setShowInfo] = useState(false);
  const en = useLang() === 'en';
  useSEO(
    en ? 'Veterinary Clinical Calculators' : '스마트 수의 임상',
    en
      ? 'VETAPP provides free clinical calculators for veterinarians — fluid therapy, CRI, echocardiography, pre-anesthetic assessment, toxicology, drug dosing and more for dogs and cats, based on current guidelines.'
      : 'VETAPP은 수의사를 위한 정밀 수액 계산, 쿠싱 증후군 진단 보조, 심초음파 지표 산출 등 임상 현장에 최적화된 스마트 도구를 제공합니다. 최신 학술 가이드라인을 기반으로 진료의 효율성을 높이세요.',
  );
  const toolList = en
    ? tools.filter(t => t.en).map(t => ({ ...t, name: t.en!.name, description: t.en!.description, path: toLangPath(t.path, 'en') })).sort((a, b) => a.name.localeCompare(b.name, 'en'))
    : [...tools].sort((a, b) => a.name.localeCompare(b.name, 'ko'));

  return (
    <div className="dashboard-container">
      <header className="main-header">
        <div className="header-content">
          <h1 className="brand-logo">VET<span>APP</span></h1>
          <p className="brand-tagline">{en ? 'Smart clinical tools for veterinarians' : '수의사를 위한 스마트 임상 지원 플랫폼'}</p>
          <div className="dash-lang"><LangSwitch /></div>
        </div>
      </header>

      <main className="main-content">
        <div className="tool-grid">
          {toolList.map((tool) => (
            <Link key={tool.id} to={tool.path} className="tool-card">
              <div className="tool-icon-wrapper">
                {tool.icon}
              </div>
              <div className="tool-info">
                <h3>{tool.name}</h3>
                {en && <p className="dash-tool-desc">{tool.description}</p>}
              </div>
            </Link>
          ))}
        </div>

        <AdSlot className="mid-ad" />

        {/* PC Access & Shortcut Section (한국어만) */}
        {!en && <div className="pc-access-section">
          <div className="pc-access-card">
            <div className="pc-access-info">
              <Monitor className="pc-icon" size={24} />
              <div>
                <h4>💻 큰 화면에서 더 편하게 보세요!</h4>
                <p>PC 브라우저(Chrome, Edge 등)에서도 동일하게 이용 가능합니다.</p>
              </div>
            </div>
            <div className="pc-access-btns">
              <div className="pc-url-display">
                <span className="url-label">웹 접속 주소</span>
                <span className="url-divider"></span>
                <code className="url-text">https://vetapp-b1i.pages.dev/</code>
              </div>
            </div>
          </div>
        </div>}

        {/* Articles Section (한국어만) */}
        {!en && <section className="articles-section">
          <div className="articles-section-header">
            <BookOpen size={20} className="articles-icon" />
            <div>
              <h2>수의학 임상 가이드</h2>
              <p>최신 가이드라인 기반의 질환별 심화 학습 자료</p>
            </div>
            <Link to="/articles" className="articles-view-all">
              전체 보기 <ChevronRight size={16} />
            </Link>
          </div>
          <div className="articles-preview-grid">
            {[
              { path: '/articles/fluid-therapy', title: '수액 요법 완전 가이드', tag: '내과' },
              { path: '/articles/cushing', title: '쿠싱 증후군 진단·치료', tag: '내분비' },
              { path: '/articles/atopy', title: '아토피 피부염 관리 전략', tag: '피부과' },
              { path: '/articles/echocardiography', title: '심초음파 지표 해석', tag: '심장' },
              { path: '/articles/heart-size-xray', title: '심장크기평가(VHS·VLAS)', tag: '영상진단' },
            ].map((a) => (
              <Link key={a.path} to={a.path} className="article-preview-card">
                <span className="article-preview-tag">{a.tag}</span>
                <span className="article-preview-title">{a.title}</span>
              </Link>
            ))}
          </div>
        </section>}

        {en && (
          <section className="dashboard-info-section en-info">
            <h2>About VETAPP</h2>
            <p>
              VETAPP is a free clinical support tool for veterinarians. It speeds up the repetitive calculations of daily practice and
              shows the guideline behind each result — 2024 AAHA/AAFP fluid therapy, WSAVA pain management, ACVIM consensus
              statements and standard drug references.
            </p>
            <p>
              Inputs are processed only in your browser and are not stored on a server. Results are for reference; the final clinical
              decision rests with the attending veterinarian.
            </p>
          </section>
        )}

        {/* SEO & Info Section - Collapsible to avoid blocking UX */}
        {!en && <section className="dashboard-info-section">
          <button 
            onClick={() => setShowInfo(!showInfo)} 
            className={`info-toggle-btn ${showInfo ? 'active' : ''}`}
          >
            <Info size={18} />
            <span>VETAPP 서비스 상세 안내 및 활용 가이드</span>
            <ChevronDown size={18} className={`arrow-icon ${showInfo ? 'rotated' : ''}`} />
          </button>
          
          <div className={`info-content-wrapper ${showInfo ? 'show' : ''}`}>
            <div className="info-content-inner">
              <div className="info-grid">
                <div className="info-card">
                  <h4>💡 VETAPP은 어떤 서비스인가요?</h4>
                  <p>
                    VETAPP은 바쁜 임상 현장에서 수의사 선생님들이 반복적으로 수행하는 복잡한 계산과 
                    최신 가이드라인 확인 과정을 효율화하기 위해 개발된 <strong>수의학 전문 임상 지원 플랫폼</strong>입니다.
                  </p>
                  <p>
                    모든 도구는 AAHA, ISFM, WSAVA 등 공신력 있는 수의학회와 최신 교과서(Ettinger, Nelson 등)의 
                    데이터를 기반으로 설계되었으며, 단순 수치 계산을 넘어 진단 알고리즘을 보조하는 기능을 제공합니다.
                  </p>
                </div>
                
                <div className="info-card">
                  <h4>🛠 주요 기능 및 활용 분야</h4>
                  <ul>
                    <li><strong>정밀 수액 요법:</strong> 환자의 탈수율, 보전량, 지속 소실량을 고려한 단계별 수액 속도 자동 계산</li>
                    <li><strong>내분비 진단 보조:</strong> 쿠싱(HAC), 갑기저(HypoT4)의 복잡한 진단 수치와 프로토콜 가이드 제공</li>
                    <li><strong>심장 평가 도구:</strong> 심초음파 지표(VHS, VLAS 등)를 입력하여 즉각적인 심장 크기 및 기능 평가 지원</li>
                    <li><strong>응급 및 중독 관리:</strong> 섭취 독성 물질에 따른 위험 용량 및 처치 프로토콜 즉시 확인</li>
                  </ul>
                </div>
                
                <div className="info-card wide">
                  <h4>✅ 구글 애드센스 준수 및 사용자 환경 최적화</h4>
                  <p>
                    저희는 Google 게시자 정책을 준수하며, 사용자에게 가치 있는 고유 콘텐츠를 제공하기 위해 노력하고 있습니다. 
                    본 플랫폼의 모든 계산 로직은 자체 검증을 거친 독창적인 코드로 구현되었으며, 
                    단순한 정보 나열이 아닌 실제 진료 환경에서 '해결책'을 주는 도구로서의 가치를 최우선으로 합니다.
                  </p>
                  <p>
                    반응형 웹 설계를 통해 PC는 물론 모바일 환경에서도 최적화된 경험을 제공하며, 
                    개인정보를 서버에 저장하지 않는 보안 방침을 고수하여 안심하고 사용하실 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>}

        <AdSlot className="bottom-ad" />
      </main>

      <footer className="main-footer">
        <div className="footer-content">
          {en ? (
            <div className="footer-links">
              <Link to="/en/privacy">Privacy Policy</Link>
              <Link to="/en/terms">Terms of Use</Link>
              <Link to="/" hrefLang="ko">한국어</Link>
            </div>
          ) : (
          <div className="footer-links">
            <Link to="/about">서비스 소개</Link>
            <Link to="/articles">수의학 가이드</Link>
            <Link to="/privacy">개인정보처리방침</Link>
            <Link to="/terms">이용약관</Link>
            <Link to="/contact">문의하기</Link>
          </div>
          )}
          <div className="footer-info">
            <p>&copy; 2026 VETAPP. All rights reserved.</p>
            <p className="disclaimer">{en ? 'Information provided by this service is for reference only. Final medical decisions must be made by a veterinarian using professional judgment.' : '본 서비스에서 제공하는 정보는 참고용이며, 최종적인 의학적 결정은 수의사의 전문적 판단하에 이루어져야 합니다.'}</p>
          </div>
        </div>
      </footer>

      <style>{`
        .dash-lang { margin-top: 10px; }
        .dash-tool-desc { font-size: 0.75rem; color: #64748b; margin: 4px 0 0; line-height: 1.4; }
        .en-info { margin-top: 2rem; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 1.25rem 1.5rem; }
        .en-info h2 { font-size: 1rem; font-weight: 800; color: #0f172a; margin: 0 0 0.5rem; }
        .en-info p { font-size: 0.88rem; color: #475569; line-height: 1.65; margin: 0 0 0.5rem; }
        /* 중간 광고슬롯: 미게재 시 빈 공간 최소화 */
        .mid-ad {
          min-height: 0 !important;
          margin-top: 1rem !important;
          margin-bottom: 0 !important;
        }
        .articles-section {
          margin-top: 2.5rem;
          margin-bottom: 0;
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 1.25rem 1.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }
        .articles-section-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 1rem;
        }
        .articles-icon { color: #3b82f6; flex-shrink: 0; }
        .articles-section-header h2 {
          font-size: 1rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 2px;
        }
        .articles-section-header p {
          font-size: 0.8rem;
          color: #64748b;
          margin: 0;
        }
        .articles-view-all {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #3b82f6;
          text-decoration: none;
          flex-shrink: 0;
          white-space: nowrap;
        }
        /* 모바일: 2열 / PC: 5열 */
        .articles-preview-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.6rem;
        }
        @media (min-width: 1024px) {
          .articles-preview-grid {
            grid-template-columns: repeat(5, 1fr);
            gap: 0.75rem;
          }
          .articles-section { padding: 1.5rem 2rem; }
        }
        .article-preview-card {
          display: flex;
          flex-direction: column;
          gap: 5px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 0.75rem 1rem;
          text-decoration: none;
          transition: all 0.15s;
        }
        .article-preview-card:hover {
          background: #eff6ff;
          border-color: #bfdbfe;
        }
        .article-preview-tag {
          font-size: 0.72rem;
          font-weight: 800;
          color: #3b82f6;
        }
        .article-preview-title {
          font-size: 0.85rem;
          font-weight: 700;
          color: #1e293b;
          line-height: 1.4;
          word-break: keep-all;
        }
        .pc-access-section {
          margin-top: 2rem;
          margin-bottom: 0;
        }
        
        .pc-access-card {
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          border: 1px solid #bae6fd;
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          box-shadow: 0 4px 12px rgba(14, 165, 233, 0.08);
        }
        
        .pc-access-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .pc-icon {
          color: #0ea5e9;
          flex-shrink: 0;
        }
        
        .pc-access-info h4 {
          margin: 0 0 0.25rem 0;
          font-size: 1.05rem;
          color: #0369a1;
          font-weight: 800;
        }
        
        .pc-access-info p {
          margin: 0;
          font-size: 0.9rem;
          color: #0c4a6e;
          opacity: 0.8;
        }
        
        .pc-access-btns {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex-grow: 1;
        }
        
        .pc-url-display {
          background: #fff;
          border: 1.5px solid #bae6fd;
          border-radius: 12px;
          padding: 0.85rem 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.02);
        }
        
        .url-label {
          font-size: 0.85rem;
          font-weight: 800;
          color: #0369a1;
          letter-spacing: -0.01em;
        }
        
        .url-divider {
          width: 1px;
          height: 14px;
          background: #bae6fd;
        }
        
        .url-text {
          font-size: 0.95rem;
          color: #0ea5e9;
          font-weight: 700;
          font-family: 'JetBrains Mono', 'Cascadia Code', monospace;
          line-height: 1;
          display: flex;
          align-items: center;
          padding-top: 1px; /* 미세한 수직 위치 조정 */
        }
        
        @media (max-width: 768px) {
          .pc-access-card {
            flex-direction: column;
            text-align: center;
            padding: 1.5rem;
            gap: 1.25rem;
          }
          
          .pc-url-display {
            flex-direction: column;
            gap: 8px;
            padding: 1rem;
          }

          .url-divider {
            width: 40px;
            height: 1px;
          }
          
          .pc-access-info {
            flex-direction: column;
            gap: 0.75rem;
          }
          
          .pc-access-btns {
            width: 100%;
          }
        }

        .dashboard-info-section {
          margin: 0 0 2rem 0;
          background: #fff;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        
        .info-toggle-btn {
          width: 100%;
          padding: 1.25rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 12px;
          background: none;
          border: none;
          cursor: pointer;
          color: #475569;
          font-weight: 700;
          font-size: 1rem;
          transition: all 0.2s;
        }
        
        .info-toggle-btn:hover {
          background: #f8fafc;
          color: #3b82f6;
        }
        
        .info-toggle-btn.active {
          border-bottom: 1px solid #f1f5f9;
        }
        
        .arrow-icon {
          margin-left: auto;
          transition: transform 0.3s ease;
        }
        
        .arrow-icon.rotated {
          transform: rotate(180deg);
        }
        
        .info-content-wrapper {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease-out;
          background: #f8fafc;
        }
        
        .info-content-wrapper.show {
          max-height: 1000px;
        }
        
        .info-content-inner {
          padding: 2rem;
        }
        
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        
        .info-card h4 {
          font-size: 1.1rem;
          color: #0f172a;
          margin-bottom: 1rem;
          font-weight: 800;
        }
        
        .info-card p {
          font-size: 0.95rem;
          color: #475569;
          line-height: 1.7;
          margin-bottom: 1rem;
        }
        
        .info-card ul {
          list-style: none;
          padding: 0;
        }
        
        .info-card ul li {
          position: relative;
          padding-left: 1.25rem;
          margin-bottom: 0.75rem;
          font-size: 0.9rem;
          color: #475569;
          line-height: 1.6;
        }
        
        .info-card ul li::before {
          content: "•";
          position: absolute;
          left: 0;
          color: #3b82f6;
          font-weight: bold;
        }
        
        .info-card.wide {
          grid-column: span 2;
          padding-top: 1.5rem;
          border-top: 1px dashed #cbd5e1;
        }
        
        @media (max-width: 768px) {
          .info-grid { grid-template-columns: 1fr; }
          .info-card.wide { grid-column: span 1; }
          .info-content-inner { padding: 1.5rem; }
          .info-toggle-btn { font-size: 0.9rem; padding: 1rem; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
