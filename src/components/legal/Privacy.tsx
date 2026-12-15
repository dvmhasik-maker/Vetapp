import React from 'react';
import { ShieldCheck, Lock, Eye, Bell } from 'lucide-react';
import ToolNav from '../common/ToolNav';
import { useSEO } from '../common/useSEO';
import { useText } from '../../i18n/lang';

const TEXT = {
  ko: {
    seo: ['개인정보처리방침', 'VETAPP 개인정보처리방침 — 서버에 개인정보를 저장하지 않으며, 입력값은 브라우저에서만 처리됩니다.'],
    title: '개인정보처리방침',
    lead: 'VETAPP은 이용자의 개인정보를 소중하게 생각합니다.',
    intro: "본 VETAPP(이하 '서비스')은 이용자의 개인정보를 보호하고 관련 법령을 준수하기 위해 다음과 같은 방침을 가지고 있습니다.",
    sections: [
      ['1. 수집 항목 및 방법', "본 서비스는 원칙적으로 회원가입 없이 이용 가능합니다. 서버는 개인정보를 저장하지 않으며, 이용자가 입력하는 '환자 이름' 및 '체중' 등은 브라우저 내 휘발성 메모리에서만 일시적으로 처리됩니다."],
      ['2. 이용 목적', '제공되는 수의학적 계산 도구의 결과 산출 및 서비스 개선을 위한 통계적 분석 이외의 어떠한 목적이나 제3자 제공을 하지 않습니다.'],
      ['3. 데이터 저장 및 파기', '입력된 모든 데이터는 세션 종료와 함께 자동으로 삭제됩니다. 이미지 생성 데이터는 이용자의 기기에만 저장되며 서버로 전송되지 않습니다.'],
    ],
    ads: ['4. 구글 광고 및 쿠키 정책', '본 서비스는 구글 애드센스를 게재합니다. 구글은 쿠키를 사용하여 사용자의 방문 기록 기반으로 맞춤 광고를 제공하며, 사용자는 ', "'광고 설정' 페이지", '를 통해 개인화된 광고를 거부할 수 있습니다.'],
    footer: ['운영 책임자: VETAPP 기술 운영팀', '문의: yeouidoah@naver.com', '시행 일자: 2026년 5월 29일'],
  },
  en: {
    seo: ['Privacy Policy', 'VETAPP privacy policy — no personal data is stored on our servers; inputs are processed only in your browser.'],
    title: 'Privacy Policy',
    lead: 'VETAPP respects your privacy.',
    intro: 'VETAPP (the "Service") follows the policy below to protect user privacy and comply with applicable law.',
    sections: [
      ['1. Information collected', 'The Service can be used without registration. No personal data is stored on our servers; values you enter, such as patient name and body weight, are processed only temporarily in your browser memory.'],
      ['2. Purpose of use', 'Data is used only to produce calculation results and for aggregate statistics to improve the Service. It is not used for any other purpose or shared with third parties.'],
      ['3. Storage and deletion', 'All entered data is discarded when the session ends. Result images are saved only on your device and are never sent to a server.'],
    ],
    ads: ['4. Google advertising and cookies', 'The Service displays Google AdSense ads. Google uses cookies to show ads based on your visits; you can opt out of personalized advertising in ', 'Google Ads Settings', '.'],
    footer: ['Operator: VETAPP', 'Contact: yeouidoah@naver.com', 'Effective date: May 29, 2026'],
  },
};

const ICONS = [Lock, Eye, ShieldCheck];

const Privacy: React.FC = () => {
  const t = useText(TEXT);
  useSEO(t.seo[0], t.seo[1]);

  return (
    <div className="tool-page">
      <ToolNav />

      <div className="legal-header">
        <div className="legal-icon"><ShieldCheck size={48} className="text-green-500" /></div>
        <h1>{t.title}</h1>
        <p>{t.lead}</p>
      </div>

      <div className="tool-card-container">
        <div className="legal-prose">
          <p className="intro-text">{t.intro}</p>

          <div className="legal-grid">
            {t.sections.map(([title, body], i) => {
              const Icon = ICONS[i];
              return (
                <section className="legal-box" key={title}>
                  <div className="box-title">
                    <Icon size={18} />
                    <span>{title}</span>
                  </div>
                  <p>{body}</p>
                </section>
              );
            })}

            <section className="legal-box">
              <div className="box-title">
                <Bell size={18} />
                <span>{t.ads[0]}</span>
              </div>
              <p>
                {t.ads[1]}
                <strong>
                  <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>{t.ads[2]}</a>
                </strong>
                {t.ads[3]}
              </p>
            </section>
          </div>

          <div className="legal-footer">
            {t.footer.map(f => <p key={f}>{f}</p>)}
          </div>
        </div>
      </div>

      <style>{`
        .legal-header { text-align: center; padding: 2rem 0 3rem; }
        .legal-icon { margin-bottom: 1rem; display: flex; justify-content: center; }
        .legal-header h1 { font-size: 1.75rem; font-weight: 800; color: #0f172a; margin: 0; }
        .legal-header p { color: #64748b; margin-top: 0.5rem; font-weight: 500; }

        .intro-text { font-size: 1rem; color: #475569; margin-bottom: 2rem; text-align: center; line-height: 1.6; }

        .legal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .legal-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; }
        .box-title { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; color: #1e293b; font-weight: 700; }
        .legal-box p { font-size: 0.9rem; line-height: 1.6; color: #475569; margin: 0; }
        .legal-box strong { color: #10b981; }

        .legal-footer { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid #f1f5f9; color: #94a3b8; font-size: 0.8rem; text-align: center; }
        .legal-footer p { margin: 4px 0; }

        @media (max-width: 768px) {
          .legal-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Privacy;
