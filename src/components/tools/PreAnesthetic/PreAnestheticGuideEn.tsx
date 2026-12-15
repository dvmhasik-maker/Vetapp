import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const PreAnestheticGuideEn: React.FC = () => (
  <div className="pa-guide">
    <section>
      <h4>1. How to use this tool</h4>
      <p>
        Enter patient details, underlying disease, bloodwork and vital signs to get a one-page report with a <strong>suggested ASA grade</strong>, risk-based <strong>protocol adjustments</strong>,
        recommended tests, fasting instructions and weight-based <strong>emergency drug doses</strong>. Blank lab fields are not assessed.
      </p>
    </section>

    <section>
      <h4>2. How the ASA grade is suggested</h4>
      <ul>
        <li>Each underlying disease and abnormal result is graded, and the <strong>highest grade</strong> is suggested, with the reasons listed.</li>
        <li>ASA classification involves clinical judgment, so you can <strong>override the final grade</strong> on the result screen; the report records the final grade.</li>
        <li>Emergency procedures get an <strong>E</strong> suffix.</li>
      </ul>
    </section>

    <section>
      <h4>3. Fasting (AAHA 2020)</h4>
      <ul>
        <li><strong>Healthy patients:</strong> fast food 4–6 h; free access to water</li>
        <li><strong>&lt; 8 weeks or &lt; 2 kg:</strong> fast ≤ 1–2 h, feed wet food before surgery, monitor glucose</li>
        <li><strong>Diabetic:</strong> fast 2–4 h; half the usual meal and half the insulin dose 2–4 h before anesthesia</li>
        <li><strong>History/risk of regurgitation:</strong> withhold water and food 6–12 h; consider 10–25% of the usual meal 4–6 h before induction</li>
        <li><strong>Emergency:</strong> proceed as soon as possible, stabilizing before induction</li>
      </ul>
      <p className="pa-guide-note">Brachycephalic patients are treated as at risk of regurgitation.</p>
    </section>

    <section>
      <h4>4. Emergency drug doses</h4>
      <p>
        Doses from the RECOVER 2024 CPR guidelines are calculated from body weight. Lidocaine is shown for dogs only and amiodarone for cats only.
        Volumes (mL) assume the listed concentrations — <strong>always check the concentration of your products</strong>.
      </p>
    </section>

    <GuideFAQ
      items={[
        {
          q: 'The reference ranges differ from our analyzer.',
          a: 'The tool uses general reference ranges. Ranges vary by laboratory and analyzer, so recheck borderline values against your own reference ranges.',
        },
        {
          q: 'What ASA grade does a brachycephalic dog get with respiratory disease set to "None"?',
          a: 'Brachycephaly itself is treated as upper airway risk and ASA II is suggested. If BOAS signs are evident, also select the respiratory disease severity.',
        },
        {
          q: 'Where do I get the heart disease stage?',
          a: 'Determine the ACVIM stage with the echocardiography tool, then select it under "Heart disease stage".',
        },
      ]}
    />

    <div className="pa-guide-ref">
      <p>※ Reference: Grubb T, et al. 2020 AAHA Anesthesia and Monitoring Guidelines for Dogs and Cats. J Am Anim Hosp Assoc. 2020.</p>
      <p>※ Reference: RECOVER Initiative. 2024 RECOVER Guidelines: Updated treatment recommendations for CPR in dogs and cats. J Vet Emerg Crit Care. 2024.</p>
    </div>

    <style>{`
      .pa-guide h4 { font-size: 1.1rem; color: #1e293b; margin: 1.5rem 0 0.75rem; font-weight: 700; }
      .pa-guide section:first-child h4 { margin-top: 0; }
      .pa-guide p, .pa-guide li { font-size: 0.92rem; color: #475569; line-height: 1.7; }
      .pa-guide ul { padding-left: 20px; margin: 0; }
      .pa-guide-note { font-size: 0.82rem !important; color: #64748b !important; margin-top: 6px; }
      .pa-guide-ref { margin-top: 1.5rem; }
      .pa-guide-ref p { font-size: 0.78rem; color: #94a3b8; font-style: italic; margin: 4px 0; }
    `}</style>
  </div>
);

export default PreAnestheticGuideEn;
