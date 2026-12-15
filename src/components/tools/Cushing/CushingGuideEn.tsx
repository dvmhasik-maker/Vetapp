import React from 'react';
import { AlertCircle, FileCheck, Info } from 'lucide-react';
import GuideFAQ from '../../common/GuideFAQ';

const CushingGuideEn: React.FC = () => {
  return (
    <div className="cushing-guide-content">
      <section className="guide-section">
        <div className="section-title"><Info size={20} className="text-blue-500" /> <h4>1. What is hyperadrenocorticism (Cushing's syndrome)?</h4></div>
        <p>
          Cushing's syndrome results from excessive cortisol secretion by the adrenal glands, causing systemic metabolic changes.
          The main causes are pituitary tumors (PDH, about 80–85%) and adrenal tumors (AT, about 15–20%).
          Typical signs include polyuria/polydipsia, a pot-bellied appearance, symmetric alopecia and thin skin.
        </p>
      </section>

      <section className="guide-section">
        <div className="section-title"><FileCheck size={20} className="text-purple-500" /> <h4>2. Diagnostic testing strategy</h4></div>
        <p>Always <strong>interpret test results together with clinical signs</strong>. Do not diagnose Cushing's from abnormal hormone results alone in a patient without signs.</p>
        <ul className="guide-list">
          <li><strong>LDDST:</strong> the most sensitive screening test; identifies inadequate cortisol suppression after dexamethasone.</li>
          <li><strong>ACTH stimulation test:</strong> the standard test for iatrogenic Cushing's and for monitoring trilostane therapy.</li>
          <li><strong>UCCR:</strong> very sensitive, so a normal result makes Cushing's very unlikely (useful to rule out).</li>
        </ul>
      </section>

      <section className="guide-section warning-box">
        <div className="section-title"><AlertCircle size={20} className="text-amber-600" /> <h4>3. Trilostane treatment and safety monitoring</h4></div>
        <p>Success is judged not only by cortisol concentrations but by <strong>owner-reported clinical improvement</strong>.</p>
        <ul className="guide-list">
          <li><strong>Monitoring:</strong> first recheck 2–4 weeks after starting; combine clinical signs (water intake, appetite) with blood results.</li>
          <li><strong>Serious adverse effects:</strong> if lethargy, inappetence or vomiting develop, stop trilostane immediately and check for hypoadrenocorticism (Addison's).</li>
        </ul>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'Is the LDDST reliable in stressed or sick dogs?',
            a: 'No. Stress, pain and other illnesses such as diabetes commonly cause false positives. Test when the dog has been stable for some days, and if results are equivocal, reinterpret with clinical signs or retest.',
          },
          {
            q: 'How soon does trilostane work?',
            a: 'Water intake and appetite usually start to improve within 2 weeks; the full response is assessed at the first ACTH stimulation test (2–4 weeks). If there is no improvement, reconsider the diagnosis before adjusting the dose.',
          },
          {
            q: 'How are adrenal tumors (AT) and PDH differentiated?',
            a: 'By combining the LDDST pattern, endogenous ACTH concentration, and adrenal size and symmetry on abdominal ultrasound. Abdominal CT may be added when needed.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ Reference: Behrend EN, et al. Diagnosis of spontaneous canine hyperadrenocorticism: 2012 ACVIM consensus statement (small animal). J Vet Intern Med. 2013;27:1292–1304.</p>
      </div>

      <style>{`
        .section-title { display: flex; align-items: center; gap: 10px; color: #1e293b; margin: 1.5rem 0 0.75rem; }
        .section-title h4 { font-size: 1.1rem; font-weight: 700; margin: 0; }
        .guide-section p { margin-bottom: 1rem; color: #475569; line-height: 1.6; }
        .guide-list { padding-left: 1.5rem; margin-bottom: 1.5rem; color: #475569; }
        .guide-list li { margin-bottom: 0.75rem; }
        .warning-box { background: #fffbeb; padding: 1.25rem; border-radius: 12px; border: 1px solid #fef3c7; }
        .guide-reference { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e2e8f0; font-size: 0.8rem; color: #94a3b8; font-style: italic; }
      `}</style>
    </div>
  );
};

export default CushingGuideEn;
