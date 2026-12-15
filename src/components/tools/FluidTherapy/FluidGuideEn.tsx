import React from 'react';
import { AlertTriangle, Info, ClipboardList, FlaskConical } from 'lucide-react';
import GuideFAQ from '../../common/GuideFAQ';

const FluidGuideEn: React.FC = () => (
  <div className="fluid-guide-content">
    <section className="guide-section">
      <div className="section-title"><Info size={20} /> <h4>1. Principles of fluid therapy</h4></div>
      <p>
        Fluid therapy is more than replacing lost water. Its goals are to <strong>restore and maintain perfusion</strong>,
        <strong> correct electrolyte and acid–base disturbances</strong>, and <strong>replace ongoing losses</strong>.
        Fluid type and rate should be tailored to each patient and reassessed frequently.
      </p>
    </section>

    <section className="guide-section">
      <div className="section-title"><ClipboardList size={20} /> <h4>2. How this calculator works</h4></div>
      <ul className="guide-list">
        <li><strong>Maintenance:</strong> 2024 AAHA/AAFP — dogs 132 × BW(kg)<sup>0.75</sup> mL/day, cats 80 × BW(kg)<sup>0.75</sup> mL/day.</li>
        <li><strong>Dehydration deficit:</strong> BW(kg) × dehydration (%) × 10 = mL (i.e. BW × fraction × 1000).<br />
          <span className="text-sm text-slate-500">Usually replaced over 12–24 hours, more slowly in patients with cardiac or renal disease.</span>
        </li>
        <li><strong>Ongoing losses:</strong> measured or estimated losses from vomiting, diarrhea, polyuria, drains, etc.</li>
        <li><strong>Hourly rate</strong> = (maintenance + deficit + ongoing losses) ÷ 24. Bag duration = bag volume ÷ hourly rate.</li>
      </ul>
    </section>

    <section className="guide-section">
      <div className="section-title"><FlaskConical size={20} /> <h4>3. Potassium supplementation</h4></div>
      <ul className="guide-list">
        <li>Target K⁺ concentration by serum K⁺: ≥ 3.5 mEq/L none · 3.0–3.4 → 20 mEq/L · 2.5–2.9 → 30 mEq/L · 2.0–2.4 → 40 mEq/L · &lt; 2.0 → 60 mEq/L.</li>
        <li>Volumes are calculated for KCl 2 mEq/mL. LRS already contains 4 mEq/L K⁺ (2 mEq per 500 mL), which is subtracted.</li>
        <li><strong>Never exceed 0.5 mEq/kg/h.</strong> The calculator warns when the current fluid rate would exceed this limit.</li>
      </ul>
    </section>

    <section className="guide-section warning-box">
      <div className="section-title"><AlertTriangle size={20} className="text-amber-600" /> <h4>4. Fluid overload and monitoring</h4></div>
      <p>
        Patients with heart failure, kidney disease or hypoalbuminemia are at risk of fluid overload such as <strong>pulmonary edema</strong>.
      </p>
      <ul className="guide-list">
        <li><strong>Weigh daily:</strong> rapid weight gain suggests fluid retention.</li>
        <li><strong>Monitor respiratory rate and effort:</strong> an increasing rate can be an early sign of pulmonary edema.</li>
        <li><strong>Check clinical signs:</strong> serous nasal discharge, chemosis, cough.</li>
      </ul>
    </section>

    <GuideFAQ
      items={[
        {
          q: 'How should I adjust the rate for patients with heart or kidney disease?',
          a: 'Start more conservatively than standard maintenance (e.g. 60–80% of maintenance) and reassess body weight, respiratory rate and auscultation frequently.',
        },
        {
          q: 'Must the deficit be corrected within 24 hours?',
          a: 'Acute dehydration is usually corrected over 12–24 hours. Chronic dehydration, or patients with reduced cardiac or renal function, are safer corrected more slowly (24–48 hours).',
        },
        {
          q: 'Which fluid should I choose?',
          a: "Isotonic crystalloids (e.g. Lactated Ringer's) are used for most resuscitation and maintenance. Consider colloids or blood products for severe hypoalbuminemia or major blood loss, and adjust the fluid type for electrolyte disorders such as hyperkalemia.",
        },
      ]}
    />

    <div className="guide-reference">
      <p>※ Reference: Pardo M, et al. 2024 AAHA Fluid Therapy Guidelines for Dogs and Cats. J Am Anim Hosp Assoc. 2024;60(4):131–163.</p>
    </div>

    <style>{`
      .section-title { display: flex; align-items: center; gap: 10px; color: #1e293b; margin: 1.5rem 0 0.75rem; }
      .section-title h4 { font-size: 1.1rem; font-weight: 700; margin: 0; }
      .guide-section p { margin-bottom: 1rem; color: #475569; line-height: 1.6; }
      .guide-list { padding-left: 1.5rem; margin-bottom: 1.5rem; color: #475569; }
      .guide-list li { margin-bottom: 0.75rem; }
      .warning-box { background: #fffbeb; padding: 1.25rem; border-radius: 12px; border: 1px solid #fef3c7; }
      .text-sm { font-size: 0.85rem; }
      .text-slate-500 { color: #64748b; }
      .guide-reference { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e2e8f0; font-size: 0.8rem; color: #94a3b8; font-style: italic; }
    `}</style>
  </div>
);

export default FluidGuideEn;
