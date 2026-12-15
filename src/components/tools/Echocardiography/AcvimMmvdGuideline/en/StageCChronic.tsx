import React from 'react';
import RecBadge from '../RecBadge';

const StageCChronic: React.FC = () => (
  <>
    <div className="acvim-scroll">
      <table className="acvim-tx">
        <thead>
          <tr><th style={{ width: '14%' }}>Drug · item</th><th style={{ width: '80%' }}>Dosage and key points</th><th style={{ width: '6%' }} className="cls">Class · LOE</th></tr>
        </thead>
        <tbody>
          <tr><td className="drug">Furosemide</td><td>Usually 2 mg/kg PO q12h, or as needed to maintain comfort</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Torsemide</td><td>Alternative for patients that were difficult to manage on furosemide in hospital — 1/10 to 1/20 (about 5–10%) of the furosemide dose, roughly 0.1–0.3 mg/kg q24h</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Pimobendan</td><td>Continue 0.25–0.3 mg/kg PO q12h</td><td className="cls"><RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /></td></tr>
          <tr><td className="drug">ACEI</td><td>Continue or start enalapril or benazepril 0.5 mg/kg PO q12h</td><td className="cls"><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></td></tr>
          <tr><td className="drug">Spironolactone</td><td>2.0 mg/kg PO q12–24h as adjunctive therapy; the main benefit is aldosterone antagonism</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Digoxin</td><td>0.0025–0.005 mg/kg PO q12h, target serum concentration (about 8 hours post-dose) 0.8–1.5 ng/mL. Add <b>only with persistent atrial fibrillation</b>, usually with diltiazem</td><td className="cls"><RecBadge cls="r2b" loe="e3" title="Class IIb · LOE: moderate" /></td></tr>
          <tr><td className="drug">Diltiazem</td><td>Ventricular rate control in atrial fibrillation. Start at the low end of the dose for the formulation and titrate. Aim for a Holter mean heart rate near normal, at least below 125 bpm</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr className="neg"><td className="drug">Beta blockers</td><td><b>Do not start</b> while active signs of CHF (cardiogenic pulmonary edema) are present. If already in use, usually continue, but consider reducing for low output, hypothermia or bradycardia (<RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" />)</td><td className="cls"><RecBadge cls="r4" loe="e2" title="Class IV · LOE: weak" /></td></tr>
          <tr className="neg"><td className="drug">Nitroglycerin</td><td>No panelists use it routinely in the chronic setting</td><td className="cls"><RecBadge cls="r3" loe="e1" title="Class III · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Surgery</td><td>At centers with low complication rates, stage C dogs also benefit from mitral valve repair</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Home care</td><td>Record body weight, appetite, respiratory and heart rate, and support medication compliance. <b>An increase in resting respiratory rate above baseline best predicts impending decompensation</b></td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
        </tbody>
      </table>
    </div>

    <div className="acvim-two" style={{ marginTop: 14 }}>
      <div>
        <h3>Monitoring</h3>
        <ul className="acvim-tight">
          <li>Check creatinine, BUN and electrolytes <b>3–14 days</b> after starting furosemide</li>
          <li>Check creatinine and electrolytes <b>3–14 days</b> after starting an ACEI. A rise in creatinine of <b>≥ 30%</b> from baseline raises concern for acute kidney injury</li>
          <li>Hypokalemia is much more common with torsemide. Supplement potassium only when documented</li>
          <li>Hyperkalemia is relatively uncommon even with ACEI plus spironolactone</li>
          <li>In dogs with progressive heart failure or arrhythmias, also check serum magnesium and supplement if hypomagnesemia is documented <RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></li>
        </ul>
      </div>
      <div>
        <h3>Diet</h3>
        <ul className="acvim-tight">
          <li>Maintenance energy <b>about 60 kcal/kg BW</b>. Encourage appetite by warming food, mixing in wet food and offering variety</li>
          <li>Cardiac cachexia carries a poor prognosis and is far easier to prevent than treat</li>
          <li>Avoid protein restriction unless there is severe concurrent kidney disease</li>
          <li>Moderate sodium restriction across food, treats, table food and pill vehicles; avoid processed and cured foods</li>
          <li>Record body condition score and body weight at every visit</li>
          <li>Consider omega-3 supplementation for inappetence, muscle loss or arrhythmias <RecBadge cls="r2a" loe="e3" title="Class IIa · LOE: moderate" /></li>
        </ul>
      </div>
    </div>
  </>
);

export default StageCChronic;
