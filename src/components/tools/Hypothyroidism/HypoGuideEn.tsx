import React from 'react';
import { Activity, Thermometer, AlertCircle, Search } from 'lucide-react';
import GuideFAQ from '../../common/GuideFAQ';

const HypoGuideEn: React.FC = () => {
  return (
    <div className="hypo-guide-content">
      <section className="guide-section">
        <div className="section-title"><Activity size={20} className="text-blue-500" /> <h4>1. Understanding canine hypothyroidism</h4></div>
        <p>
          Canine hypothyroidism is mostly caused by destruction of the thyroid gland itself (lymphocytic thyroiditis or idiopathic atrophy), resulting in deficient thyroid hormone secretion.
          The reduced metabolic rate leads to weight gain, lethargy and skin disease (alopecia, hyperpigmentation).
        </p>
      </section>

      <section className="guide-section">
        <div className="section-title"><Search size={20} className="text-purple-500" /> <h4>2. Diagnostic protocol and combined tests</h4></div>
        <p>A single hormone test carries a high risk of misdiagnosis, so always interpret the following together with clinical signs.</p>
        <ul className="guide-list">
          <li><strong>Total T4 (TT4):</strong> used for screening, but can be low due to non-thyroidal illness (euthyroid sick syndrome).</li>
          <li><strong>Free T4 (by equilibrium dialysis):</strong> more diagnostic than TT4 and less affected by non-thyroidal illness.</li>
          <li><strong>TSH (thyrotropin):</strong> low T4 with high TSH is highly diagnostic, but TSH is normal in about 25–30% of hypothyroid dogs.</li>
          <li><strong>K-value:</strong> K = 0.7 × fT4 (pmol/L) − cholesterol (mmol/L); a low K-value supports hypothyroidism over non-thyroidal illness.</li>
        </ul>
      </section>

      <section className="guide-section warning-box">
        <div className="section-title"><AlertCircle size={20} className="text-amber-600" /> <h4>3. Caution: non-thyroidal illness (euthyroid sick syndrome)</h4></div>
        <p>
          <strong>The most common cause of misdiagnosis.</strong> Systemic illness and drugs such as glucocorticoids and phenobarbital can transiently lower thyroid hormone levels.
          Treat the underlying disease first, without supplementation, and then re-evaluate thyroid function.
        </p>
      </section>

      <section className="guide-section">
        <div className="section-title"><Thermometer size={20} className="text-indigo-500" /> <h4>4. Treatment and monitoring</h4></div>
        <ul className="guide-list">
          <li><strong>Treatment:</strong> levothyroxine (T4), typically starting at 0.02 mg/kg twice daily.</li>
          <li><strong>Monitoring:</strong> collect blood 4–6 hours post-pill (peak level).</li>
          <li><strong>Assessment:</strong> adjust the dose based on both hormone levels and owner-reported clinical response (activity, appetite, skin and coat).</li>
        </ul>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'Is hypothyroidism common in cats?',
            a: 'Unlike in dogs, naturally occurring hypothyroidism is very rare in cats. Most cases are iatrogenic, following treatment of hyperthyroidism (thyroidectomy, radioiodine), so the diagnostic approach differs.',
          },
          {
            q: 'Besides weight gain, what signs suggest hypothyroidism?',
            a: 'Lethargy, cold intolerance, bradycardia, neurologic signs (facial paralysis, vestibular signs) and reproductive problems. Skin signs alone are not diagnostic, so consider systemic signs too.',
          },
          {
            q: 'Is levothyroxine lifelong?',
            a: 'Usually yes, as the thyroid damage is irreversible. If low values were due to non-thyroidal illness, they may recover after the underlying disease is treated, so re-evaluation matters.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ Reference: Ettinger SJ, Feldman EC, Côté E, eds. Textbook of Veterinary Internal Medicine. Elsevier.</p>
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

export default HypoGuideEn;
