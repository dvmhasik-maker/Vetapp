import React from 'react';
import { FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import ToolNav from '../common/ToolNav';
import { useSEO } from '../common/useSEO';
import { useText } from '../../i18n/lang';

const TEXT = {
  ko: {
    seo: ['이용약관', 'VETAPP 이용약관 — 수의사의 임상 판단을 돕는 참고용 도구이며, 최종 처방 책임은 담당 수의사에게 있습니다.'],
    title: '이용약관',
    lead: 'VETAPP 서비스 이용을 위한 기본 수칙입니다.',
    a1: ['제1조', '목적', "본 약관은 VETAPP(이하 '서비스')이 제공하는 수의학 임상 지원 도구 및 관련 서비스의 이용 조건 및 절차를 규정함을 목적으로 합니다."],
    a2: ['제2조', '면책 조항 및 서비스의 성격'],
    points: [
      ['본 서비스는 수의사의 임상적 판단을 돕기 위한 ', '보조적인 참고 도구', '입니다.'],
      ['서비스의 결과는 공인된 학술 가이드라인을 기반으로 하나, 최종적인 처방 및 치료 책임은 이용자인 ', '담당 수의사', '에게 있습니다.'],
    ],
    liability: '서비스 이용으로 발생할 수 있는 직간접적인 의료적 결정에 대해 본 서비스 운영팀은 어떠한 법적 책임도 지지 않습니다.',
    a3: ['제3조', '이용자의 의무 및 준수 사항', '이용자는 본 서비스를 오직 수의학적 임상 및 학술적 목적으로만 사용해야 합니다. 서비스 시스템에 과도한 부하를 주거나 데이터를 무단 추출하는 행위는 금지됩니다.'],
    a4: ['제4조', '운영 및 연락처', '서비스의 기능은 최신 의학 정보 반영을 위해 예고 없이 업데이트될 수 있습니다. 본 약관과 관련한 문의사항은 ', '으로 연락 주시기 바랍니다.'],
    date: '시행 일자: 2026년 5월 29일',
  },
  en: {
    seo: ['Terms of Use', 'VETAPP terms of use — a reference tool to support veterinary clinical judgment; final prescribing responsibility rests with the attending veterinarian.'],
    title: 'Terms of Use',
    lead: 'Basic terms for using VETAPP.',
    a1: ['Article 1', 'Purpose', 'These terms set out the conditions and procedures for using the veterinary clinical support tools and related services provided by VETAPP (the "Service").'],
    a2: ['Article 2', 'Disclaimer and nature of the Service'],
    points: [
      ['The Service is a ', 'supplementary reference tool', ' to support the clinical judgment of veterinarians.'],
      ['Results are based on recognized guidelines and references, but final prescribing and treatment decisions are the responsibility of the ', 'attending veterinarian', '.'],
    ],
    liability: 'The operators of the Service accept no legal liability for any direct or indirect medical decisions made using the Service.',
    a3: ['Article 3', 'User obligations', 'The Service may be used only for veterinary clinical and educational purposes. Placing excessive load on the Service or extracting its data without permission is prohibited.'],
    a4: ['Article 4', 'Operation and contact', 'Features may be updated without notice to reflect current medical information. For questions about these terms, contact ', '.'],
    date: 'Effective date: May 29, 2026',
  },
};

const Terms: React.FC = () => {
  const t = useText(TEXT);
  useSEO(t.seo[0], t.seo[1]);

  return (
    <div className="tool-page">
      <ToolNav />

      <div className="legal-header">
        <div className="legal-icon"><FileText size={48} className="text-slate-400" /></div>
        <h1>{t.title}</h1>
        <p>{t.lead}</p>
      </div>

      <div className="tool-card-container">
        <div className="terms-content">
          <section className="terms-section">
            <div className="terms-badge">{t.a1[0]}</div>
            <h3>{t.a1[1]}</h3>
            <p>{t.a1[2]}</p>
          </section>

          <section className="terms-section highlight">
            <div className="terms-badge">{t.a2[0]}</div>
            <h3>{t.a2[1]}</h3>
            <div className="terms-points">
              {t.points.map(([a, b, c]) => (
                <div className="point" key={b}>
                  <CheckCircle2 size={16} />
                  <span>{a}<strong>{b}</strong>{c}</span>
                </div>
              ))}
              <div className="point">
                <AlertCircle size={16} className="text-amber-500" />
                <span>{t.liability}</span>
              </div>
            </div>
          </section>

          <section className="terms-section">
            <div className="terms-badge">{t.a3[0]}</div>
            <h3>{t.a3[1]}</h3>
            <p>{t.a3[2]}</p>
          </section>

          <section className="terms-section">
            <div className="terms-badge">{t.a4[0]}</div>
            <h3>{t.a4[1]}</h3>
            <p>{t.a4[2]}<strong>yeouidoah@naver.com</strong>{t.a4[3]}</p>
          </section>

          <div className="terms-date">{t.date}</div>
        </div>
      </div>

      <style>{`
        .legal-header { text-align: center; padding: 2rem 0 3rem; }
        .legal-icon { margin-bottom: 1rem; display: flex; justify-content: center; }
        .legal-header h1 { font-size: 1.75rem; font-weight: 800; color: #0f172a; margin: 0; }
        .legal-header p { color: #64748b; margin-top: 0.5rem; font-weight: 500; }

        .terms-section { padding: 1.5rem; border-bottom: 1px solid #f1f5f9; }
        .terms-section:last-of-type { border-bottom: none; }
        .terms-section.highlight { background: #f8fafc; border-radius: 12px; border-bottom: none; margin: 1rem 0; }
        
        .terms-badge { 
          display: inline-block;
          font-size: 0.65rem; font-weight: 800; color: #3b82f6;
          background: #eff6ff; padding: 2px 8px; border-radius: 4px;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }

        .terms-section h3 { font-size: 1.05rem; font-weight: 700; color: #1e293b; margin: 0 0 0.75rem; }
        .terms-section p { font-size: 0.9rem; line-height: 1.7; color: #475569; margin: 0; }

        .terms-points { display: flex; flex-direction: column; gap: 10px; margin-top: 0.5rem; }
        .point { display: flex; gap: 10px; font-size: 0.85rem; color: #475569; line-height: 1.5; }
        .point svg { flex-shrink: 0; margin-top: 2px; color: #10b981; }
        .point strong { color: #0f172a; }

        .terms-date { margin-top: 3rem; text-align: center; color: #94a3b8; font-size: 0.8rem; font-style: italic; }

        @media (max-width: 640px) {
          .terms-section { padding: 1.25rem 1rem; }
        }
      `}</style>
    </div>
  );
};

export default Terms;
