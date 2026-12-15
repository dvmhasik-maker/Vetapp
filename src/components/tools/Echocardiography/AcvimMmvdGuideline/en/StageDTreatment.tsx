import React from 'react';
import RecBadge from '../RecBadge';

const StageDTreatment: React.FC = () => (
  <>
    <div className="acvim-callout">
      Before classifying a dog as stage D, first check for <b>correctable causes of diuretic resistance</b> — non-compliance, high sodium intake, delayed absorption from intestinal edema, impaired tubular secretion (chronic kidney disease, old age, concurrent NSAIDs), hypoproteinemia, hypotension, nephron remodeling and neurohormonal activation. Any necessary antiarrhythmic therapy (mean daily heart rate &lt; 125/min in atrial fibrillation) should already be in place.
    </div>

    <h3>Acute (hospital)</h3>
    <div className="acvim-scroll">
      <table className="acvim-tx">
        <thead>
          <tr><th style={{ width: '14%' }}>Drug · treatment</th><th style={{ width: '80%' }}>Dosage</th><th style={{ width: '6%' }} className="cls">Class · LOE</th></tr>
        </thead>
        <tbody>
          <tr><td className="drug">Furosemide</td><td>Without severe renal dysfunction (creatinine &gt; 3 mg/dL): 2 mg/kg IV bolus, then additional boluses or a CRI of 0.66–1 mg/kg/h until dyspnea resolves or for up to 4 hours</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Torsemide</td><td>0.1–0.2 mg/kg q12–24h (equivalent to about 5–10% of the current furosemide dose). Appears to activate RAAS less than frequent divided furosemide doses</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Nitroprusside<br />or dobutamine</td><td>CRI in critical patients who cannot wait for oral afterload reduction or inotropic effect. Both start at 1.0 μg/kg/min, increasing every 15–30 min up to about 10–15 μg/kg/min, for 12–48 hours. Continuous ECG and blood pressure monitoring</td><td className="cls"><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></td></tr>
          <tr><td className="drug">Hydralazine</td><td>0.5–2.0 mg/kg PO, starting low and titrating up hourly</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Amlodipine</td><td>About 0.05–0.1 mg/kg PO. Peak effect at about 3 hours, so titrate more slowly</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Sildenafil</td><td>Start at 1–2 mg/kg PO q8h and titrate as needed, for clinically relevant pulmonary hypertension</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Pimobendan</td><td>May add a third 0.3 mg/kg dose, up to 0.3 mg/kg PO q8h (off-label; requires owner informed consent)</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Ventilation · centesis</td><td>In acute decompensation such as chordal rupture, mechanical ventilation buys time for the LA to accommodate the sudden increase in regurgitant volume. Abdominocentesis or thoracocentesis as needed</td><td className="cls"><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></td></tr>
        </tbody>
      </table>
    </div>
    <div className="acvim-note">During afterload reduction, maintain systolic BP &gt; 85 mm Hg or mean arterial pressure &gt; 60 mm Hg. Recheck creatinine <b>within 24–72 hours</b> of starting. In severe mitral regurgitation, afterload reduction greatly increases forward output, so an effective arterial dilator does not necessarily lower blood pressure.</div>

    <h3>Chronic (home)</h3>
    <div className="acvim-scroll">
      <table className="acvim-tx">
        <thead>
          <tr><th style={{ width: '14%' }}>Drug · item</th><th style={{ width: '80%' }}>Dosage and key points</th><th style={{ width: '6%' }} className="cls">Class · LOE</th></tr>
        </thead>
        <tbody>
          <tr><td className="drug">Furosemide<br />or torsemide</td><td>Increase as renal function allows. Monitor renal values 12–48 hours after an increase. Panelists varied widely in how they increased the dose (q8h division, replacing one oral dose with SC, flexible SC supplementation)</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Torsemide</td><td>Start at 0.1–0.2 mg/kg PO (about 5–10% of the current furosemide dose), up to about 0.6 mg/kg divided q12h as needed</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Spironolactone</td><td>Indicated at this stage if not already started in stage C</td><td className="cls"><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></td></tr>
          <tr><td className="drug">Hydrochlorothiazide</td><td>Adjunct to furosemide or torsemide, including intermittent use every 2–4 days. Warning: risk of acute kidney injury and marked electrolyte abnormalities</td><td className="cls"><RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Pimobendan</td><td>Add a third 0.3 mg/kg dose (off-label), or more if repeated rescue is needed</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Sildenafil</td><td>1–2 mg/kg PO q8h for exercise-related signs or ascites with moderate-to-severe pulmonary hypertension</td><td className="cls"><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></td></tr>
          <tr><td className="drug">Digoxin</td><td>Recommended for atrial fibrillation without contraindications (<RecBadge cls="r2b" loe="e3" title="Class IIb · LOE: moderate" />). Some panelists also recommend it for stage D in sinus rhythm (<RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" />)</td><td className="cls"><RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" /></td></tr>
          <tr className="neg"><td className="drug">Beta blockers</td><td>Do not start at this stage unless as an adjunct for rate control in atrial fibrillation. If already in use, do not stop, but reduce for uncontrolled dyspnea, bradycardia or hypotension</td><td className="cls"><RecBadge cls="r4" loe="e1" title="Class IV · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Antitussives · bronchodilators</td><td>Used by some panelists for chronic, refractory cough (antitussives <RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" />, bronchodilators <RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" />)</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
          <tr><td className="drug">Diet</td><td>Apply all stage C recommendations. With refractory fluid retention, restrict sodium further as long as appetite and renal function are not compromised</td><td className="cls"><RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></td></tr>
        </tbody>
      </table>
    </div>
    <div className="acvim-note">Mitral valve surgery remains possible and indicated in stage D where available, but perioperative mortality is higher and overall survival has been reported to be lower.</div>
  </>
);

export default StageDTreatment;
