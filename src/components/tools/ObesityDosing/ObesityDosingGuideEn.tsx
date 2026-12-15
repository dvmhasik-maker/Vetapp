import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const ObesityDosingGuideEn: React.FC = () => (
  <div className="ob-guide">
    <section>
      <h4>1. Two different corrections</h4>
      <div className="ob-guide-table-wrap">
        <table className="ob-guide-table">
          <thead>
            <tr><th></th><th>Corrected weight</th><th>Corrected BSA</th></tr>
          </thead>
          <tbody>
            <tr><th>Unit</th><td>kg</td><td>m²</td></tr>
            <tr><th>Derived from</th><td>Ideal body weight itself</td><td>Ideal body weight entered into the BSA formula</td></tr>
            <tr><th>Multiplies</th><td>mg/kg, µg/kg doses</td><td>mg/m², µg/m² doses</td></tr>
            <tr><th>Drugs</th><td>Induction agents, sedatives, opioids, neuromuscular blockers, local anesthetics</td><td>Chemotherapy, dexmedetomidine/medetomidine label doses (dogs), immunosuppressive doses in large dogs</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>Both start from the <strong>same ideal body weight</strong>; which one is used depends on whether the dose is expressed per kg or per m². The results are shown in two separate sections.</li>
        <li>The same drug can appear in both sections depending on the unit — e.g. the dexmedetomidine label dose (µg/m², dogs) is BSA-based, while the lower clinical dose (µg/kg) is weight-based.</li>
      </ul>
    </section>

    <section>
      <h4>2. Formulas</h4>
      <ul>
        <li><strong>Ideal (corrected) weight</strong> = current weight × 100 ÷ (100 + (BCS − 5) × 10). At BCS ≤ 5 the actual weight is used. A known previous lean weight is more accurate.</li>
        <li><strong>BSA</strong> = K × body weight (g)<sup>2/3</sup> × 10<sup>−4</sup> (dogs K = 10.1, cats K = 10.0)</li>
        <li><strong>Total dose</strong> = corrected weight or corrected BSA × dose × reduction (%) · <strong>Volume</strong> = total dose ÷ concentration</li>
      </ul>
    </section>

    <section>
      <h4>3. Why use ideal body weight?</h4>
      <ul>
        <li>Adipose tissue has low blood flow and metabolic activity, so hydrophilic drugs distribute poorly into it. Dosing on actual weight raises plasma concentrations and risks overdose.</li>
        <li>Even for lipophilic induction agents, onset is determined by highly perfused tissues such as the brain — start from ideal weight and <strong>titrate to effect</strong>.</li>
        <li>Dosing local anesthetics on actual weight increases the risk of toxicity. The lidocaine IV bolus shows the canine cumulative maximum (8 mg/kg) from Plumb's. No feline cumulative maximum is listed; cats are very sensitive to lidocaine.</li>
        <li>Plumb's gives no single maximum for bupivacaine, so doses are listed by route (infiltration, intraperitoneal, epidural). Watch the total when combining routes.</li>
      </ul>
    </section>

    <section>
      <h4>4. Cautions</h4>
      <ul>
        <li>BSA-based doses tend to be relatively high in small dogs and cats. The calculator automatically switches doxorubicin to 1 mg/kg for dogs &lt; 15 kg and cats, and immunosuppressive prednisolone to 2 mg/kg/day for dogs &lt; 25 kg.</li>
        <li>The µg/m² doses of dexmedetomidine and medetomidine are <strong>canine product label</strong> doses. Use µg/kg dosing in cats.</li>
        <li>Evidence for dose correction in obese veterinary patients is largely expert opinion. Defaults are typical textbook/guideline values — always confirm against your protocol and current drug references before administration.</li>
      </ul>
    </section>

    <GuideFAQ
      items={[
        {
          q: 'Why are inhalant anesthetics and CRI drugs not included?',
          a: 'Inhalants are titrated by MAC, not body weight. For CRI drugs, enter the corrected weight from this tool as the body weight in the CRI calculator.',
        },
        {
          q: 'How are underweight patients (BCS 1–4) handled?',
          a: 'No correction is applied; actual body weight is used. Underweight patients may be more sensitive to drugs (reduced muscle mass, hypoalbuminemia), so consider dose reduction separately.',
        },
      ]}
    />

    <div className="ob-guide-ref">
      <p>※ Reference: Vail DM, Thamm DH, Liptak JM, eds. Withrow & MacEwen's Small Animal Clinical Oncology, 6th ed. Elsevier; 2019.</p>
      <p>※ Reference: Swann JW, et al. ACVIM consensus statement on the treatment of immune-mediated hemolytic anemia in dogs. J Vet Intern Med. 2019;33:1141–1172.</p>
      <p>※ Reference: Grubb T, et al. 2020 AAHA Anesthesia and Monitoring Guidelines for Dogs and Cats. J Am Anim Hosp Assoc. 2020;56:59–82.</p>
      <p>※ Reference: Monteiro BP, et al. 2022 WSAVA guidelines for the recognition, assessment and treatment of pain. J Small Anim Pract. 2023;64:177–254.</p>
      <p>※ Reference: Budde JA, McCluskey DM, eds. Plumb's Veterinary Drug Handbook, 10th ed. Wiley-Blackwell; 2023. (Lidocaine p.758, Bupivacaine pp.145–146)</p>
      <p>※ Reference: Lumb & Jones' Veterinary Anesthesia and Analgesia, 6th ed. Wiley-Blackwell; 2024.</p>
      <p>※ Dexdomitor®, Domitor® product labels (canine doses)</p>
    </div>

    <style>{`
      .ob-guide h4 { font-size: 1.1rem; color: #1e293b; margin: 1.5rem 0 0.75rem; font-weight: 700; }
      .ob-guide section:first-child h4 { margin-top: 0; }
      .ob-guide li { font-size: 0.92rem; color: #475569; line-height: 1.7; }
      .ob-guide ul { padding-left: 20px; margin: 0; }
      .ob-guide-table-wrap { overflow-x: auto; margin-bottom: 12px; }
      .ob-guide-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
      .ob-guide-table th, .ob-guide-table td { border: 1px solid #e2e8f0; padding: 8px 10px; text-align: left; vertical-align: top; color: #334155; }
      .ob-guide-table thead th { background: #f8fafc; color: #64748b; font-size: 0.8rem; }
      .ob-guide-table thead th:nth-child(2) { color: #0f766e; }
      .ob-guide-table thead th:nth-child(3) { color: #6d28d9; }
      .ob-guide-table tbody th { background: #f8fafc; color: #64748b; font-weight: 700; white-space: nowrap; }
      .ob-guide-ref { margin-top: 1.5rem; }
      .ob-guide-ref p { font-size: 0.78rem; color: #94a3b8; font-style: italic; margin: 4px 0; }
    `}</style>
  </div>
);

export default ObesityDosingGuideEn;
