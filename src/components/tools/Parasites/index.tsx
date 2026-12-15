import React, { useState, useEffect } from 'react';
import { ShieldAlert, Info } from 'lucide-react';
import ToolNav from '../../common/ToolNav';
import { useLang, useText } from '../../../i18n/lang';
import { localizeParasite } from './data.en';
import ParasiteGuideEn from './ParasiteGuideEn';
import { useParasitesLogic } from './useParasitesLogic';
import { parasiteData } from './data';
import ToolArticleLink from '../../common/ToolArticleLink';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';
import ParasiteGuide from './ParasiteGuide';

const TEXT = {
  ko: {
    seo: ['기생충', '반려동물의 생활 환경과 기생충 노출 위험을 분석하여 적절한 구충제 처방과 관리 가이드를 확인하세요.'],
    title: '기생충 치료법 가이드', subtitle: 'CAPC·AHS·WAVD 가이드라인 종합 프로토콜', select: '📋 대상 기생충 선택',
    video: '현미경 영상 (Video)', micro: '현미경 소견', loading: '이미지 최적화 중...', error: '이미지를 불러올 수 없습니다.',
    blocked: '네트워크 환경에 의해 차단되었을 수 있습니다.', retry: '다시 시도', original: '원본 보기',
    sci: '학명:', dog: '🐶 개 (Canine)', cat: '🐱 고양이 (Feline)', site: '부위', treatment: '치료법',
    notice: '임상 위험성 관리 (Clinical Notice)', notices: ['고양이에게 개 전용 외부기생충약(퍼메트린 함유) 절대 금기.', '인수공통감염 유의: 접촉 시 위생 장갑 착용 권장.'],
  },
  en: {
    seo: ['Parasite Treatment Guide', 'Veterinary parasite treatment protocols for dogs and cats based on CAPC guidelines — Giardia, Tritrichomonas, whipworms, hookworms, roundworms, tapeworms, Demodex, Sarcoptes, ear mites, fleas, heartworm and ticks.'],
    title: 'Parasite Treatment Guide', subtitle: 'Treatment protocols based on CAPC, AHS and WAVD guidelines', select: '📋 Select a parasite',
    video: 'Microscopy video', micro: 'Microscopy', loading: 'Loading image...', error: 'The image could not be loaded.',
    blocked: 'It may be blocked by your network.', retry: 'Retry', original: 'Open original',
    sci: 'Scientific name:', dog: '🐶 Dog (Canine)', cat: '🐱 Cat (Feline)', site: 'Site', treatment: 'Treatment',
    notice: 'Clinical notice', notices: ['Never use canine ectoparasiticides containing permethrin on cats.', 'Zoonotic risk: wear gloves when handling.'],
  },
};

const ParasiteMedia: React.FC<{ url: string; videoUrl?: string; alt: string; description: string; magnification: string }> = ({ url, videoUrl, alt, description, magnification }) => {
  const t = useText(TEXT);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (videoUrl) {
      setStatus('success');
      return;
    }
    setStatus('loading');
    const timeout = setTimeout(() => {
      if (status === 'loading') setStatus('error');
    }, 10000);
    return () => clearTimeout(timeout);
  }, [url, videoUrl, retryCount]);

  return (
    <div className="microscope-image-container">
      <div className="microscope-image-header">
        <span className="magnification-badge">{magnification}</span>
        <span className="image-label">🔬 {videoUrl ? t.video : t.micro}</span>
      </div>
      <div className="image-wrapper">
        {videoUrl ? (
          <video 
            src={videoUrl}
            className="parasite-micro-img"
            autoPlay 
            loop 
            muted 
            playsInline
            controls
            style={{ width: '100%', maxHeight: '400px' }}
          />
        ) : (
          <>
            {status === 'loading' && <div className="image-loading-placeholder">{t.loading}</div>}
            {status === 'error' && (
              <div className="image-loading-placeholder error">
                {t.error}<br/>
                <small style={{fontSize: '0.7rem', color: '#94a3b8', marginTop: '5px'}}>{t.blocked}</small>
                <div style={{display: 'flex', gap: '8px', marginTop: '10px'}}>
                  <button onClick={() => setRetryCount(prev => prev + 1)} className="retry-btn">{t.retry}</button>
                  <a href={url} target="_blank" rel="noreferrer" className="retry-btn" style={{background: '#94a3b8', textDecoration: 'none'}}>{t.original}</a>
                </div>
              </div>
            )}
            <img 
              key={`${url}-${retryCount}`}
              src={url} 
              alt={alt} 
              className="parasite-micro-img"
              onLoad={() => setStatus('success')}
              onError={() => setStatus('error')}
              style={{ display: status === 'success' ? 'block' : 'none' }}
            />
          </>
        )}
      </div>
      <p className="image-desc">{description}</p>
    </div>
  );
};

const Parasites: React.FC = () => {
  const lang = useLang();
  const en = lang === 'en';
  const t = TEXT[lang];
  useSEO(t.seo[0], t.seo[1]);
  const {
    selectedParasite,
    resultRef,
    handleParasiteClick
  } = useParasitesLogic();

  const sortedData = [...parasiteData].sort((a, b) => (en ? a.en.localeCompare(b.en, 'en') : a.ko.localeCompare(b.ko, 'ko')));
  const sel = selectedParasite ? localizeParasite(selectedParasite, lang) : null;

  return (
    <div className="tool-page">
      <ToolNav />

      <div className="page-header-tool-white">
        <div className="icon">🔬</div>
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </div>

      {!en && <ToolArticleLink
        articlePath="/articles/parasites"
        description="심장사상충·지알디아·외부기생충의 임상 특징과 CAPC 기반 예방·치료 프로토콜을 정리한 가이드입니다."
      />}

      <div className="tool-content-standard">

        <div className="tool-card-container">
          <div className="tool-card-title">{t.select}</div>
          <div className="tag-grid-refined">
            {sortedData.map((p, idx) => (
              <button 
                key={idx}
                className={`refined-tag ${selectedParasite?.ko === p.ko ? 'active' : ''}`}
                onClick={() => handleParasiteClick(p)}
              >
                🦠 {en ? p.en : p.ko.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {sel && (
          <div className="result-outer-container" ref={resultRef}>
            <div className="result-header-area">
              <h2 className="main-result-title">
                🦠 {en ? sel.en : sel.ko}
              </h2>
              {!en && <p className="sub-result-title">{sel.en}</p>}
              <p className="sci-name">{t.sci} {sel.sci}</p>
            </div>

            {sel.image && (
              <ParasiteMedia 
                url={sel.image.url}
                videoUrl={sel.image.videoUrl}
                alt={en ? sel.en : sel.ko}
                description={sel.image.description}
                magnification={sel.image.magnification}
              />
            )}

            <div className="protocol-stack">
              <div className="protocol-box dog">
                <div className="protocol-label">
                  {t.dog}
                </div>
                <div className="protocol-content">
                  <div className="mini-label">{t.site}</div>
                  <p><b>{sel.dog.site}</b></p>
                  <div className="mini-label" style={{ marginTop: '12px' }}>{t.treatment}</div>
                  <div dangerouslySetInnerHTML={{ __html: sel.dog.treatment }} />
                </div>
              </div>

              <div className="protocol-box cat">
                <div className="protocol-label">
                  {t.cat}
                </div>
                <div className="protocol-content">
                  <div className="mini-label">{t.site}</div>
                  <p><b>{sel.cat.site}</b></p>
                  <div className="mini-label" style={{ marginTop: '12px' }}>{t.treatment}</div>
                  <div dangerouslySetInnerHTML={{ __html: sel.cat.treatment }} />
                </div>
              </div>
            </div>

            <div className="clinical-notice">
              <ShieldAlert size={20} className="notice-icon" />
              <div className="notice-text">
                <strong>{t.notice}</strong>
                <ul>
                  {t.notices.map(n => <li key={n}>{n}</li>)}
                </ul>
              </div>
            </div>
            
            <div className="footer-ref">
              <Info size={12} /> CAPC · AHS (2024) · WAVD (2020) Guidelines & Plumb's Handbook Reference.
            </div>
          </div>
        )}

        <AdSlot className="mt-8" />

        <ToolGuideSection reviewedDate="2026-09-08">
          {en ? <ParasiteGuideEn /> : <ParasiteGuide />}
        </ToolGuideSection>
      </div>

      <style>{`
        .tool-content-standard {
          margin: 0 auto;
        }
        .tag-grid-refined {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          gap: 10px;
        }
        .refined-tag {
          padding: 12px 8px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-size: 0.9rem;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          transition: all 0.2s;
        }
        .refined-tag:hover { border-color: #3498db; background: #fff; }
        .refined-tag.active {
          background: #3498db;
          color: white;
          border-color: #3498db;
          box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
        }

        .result-outer-container {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          padding: 24px;
          border: 1px solid rgba(0,0,0,0.05);
          margin-bottom: 2rem;
        }

        .result-header-area {
          text-align: center;
          margin-bottom: 24px;
          padding-bottom: 20px;
          border-bottom: 1px solid #f1f5f9;
        }
        .main-result-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 6px;
        }
        .sub-result-title { font-size: 1rem; color: var(--text-muted); font-weight: 600; margin-bottom: 4px; }
        .sci-name { font-size: 0.8rem; color: #94a3b8; font-style: italic; }

        .microscope-image-container {
          margin-bottom: 24px;
          background: #f8fafc;
          border-radius: 12px;
          padding: 16px;
          border: 1px solid #e2e8f0;
          text-align: center;
        }
        .microscope-image-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .magnification-badge {
          background: #3498db;
          color: white;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 700;
        }
        .image-label {
          font-size: 0.8rem;
          font-weight: 800;
          color: #64748b;
        }
        .image-wrapper {
          width: 100%;
          min-height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          margin-bottom: 12px;
          overflow: hidden;
        }
        .parasite-micro-img {
          max-width: 100%;
          max-height: 400px;
          object-fit: contain;
          display: block;
        }
        .image-loading-placeholder {
          font-size: 0.85rem;
          color: #94a3b8;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 10px;
          text-align: center;
          padding: 20px;
        }
        .image-loading-placeholder.error {
          color: #e11d48;
        }
        .retry-btn {
          padding: 6px 12px;
          background: #3498db;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 0.8rem;
          cursor: pointer;
        }
        .image-desc {
          font-size: 0.85rem;
          color: #475569;
          line-height: 1.5;
          text-align: left;
          padding-left: 4px;
          border-left: 3px solid #cbd5e1;
        }

        .protocol-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 24px;
        }
        .protocol-box {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #f1f5f9;
        }
        .protocol-label {
          padding: 12px 16px;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1rem;
        }
        .dog .protocol-label { background: #eff6ff; color: #1d4ed8; }
        .cat .protocol-label { background: #faf5ff; color: #7e22ce; }
        
        .protocol-content {
          padding: 16px;
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-main);
        }
        .mini-label {
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          color: #94a3b8;
          margin-bottom: 4px;
        }
        .protocol-content ul { margin: 8px 0 0 18px; }
        .protocol-content li { margin-bottom: 8px; }

        .clinical-notice {
          background: #fff1f2;
          border-radius: 12px;
          padding: 16px;
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }
        .notice-icon { color: #e11d48; flex-shrink: 0; }
        .notice-text { font-size: 0.85rem; color: #9f1239; }
        .notice-text strong { display: block; margin-bottom: 4px; font-weight: 800; }
        .notice-text ul { margin: 4px 0 0 16px; }

        .btn-save-refined {
          width: 100%;
          padding: 14px;
          background: #10b981;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background 0.2s;
        }
        .btn-save-refined:hover { background: #059669; }

        .footer-ref {
          margin-top: 20px;
          font-size: 0.7rem;
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }

        @media (max-width: 768px) {
          .tag-grid-refined { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
};

export default Parasites;
