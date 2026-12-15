import React from 'react';
import RecBadge from '../RecBadge';

const StageCDiagnosis: React.FC = () => (
  <div className="acvim-two">
    <div>
      <ul className="acvim-tight">
        <li>Typical findings: left-sided heart failure — tachypnea, restlessness, dyspnea, cough</li>
        <li>A typical left apical regurgitant murmur in a coughing dog does not prove CHF is the cause; chronic airway disease is common in this age group</li>
        <li>Minimum database: thoracic radiographs, preferably echocardiography, PCV, total protein, creatinine, BUN, electrolytes, urine specific gravity <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>Reduced renal function is an important comorbidity</li>
      </ul>
    </div>
    <div>
      <ul className="acvim-tight">
        <li>Doppler echocardiography: identifies pulmonary hypertension, acquired atrial septal defects, and pericardial effusion from atrial rupture or neoplasia. A <b>low-velocity E wave</b> before treatment argues against left-sided CHF; most stage C/D dogs have high-velocity early filling</li>
        <li>NT-proBNP: a normal or near-normal value in a dog with signs makes heart failure an unlikely cause <RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></li>
        <li>Before starting CHF treatment, complete the baseline with blood pressure, CBC, serum chemistry and urinalysis <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
      </ul>
    </div>
  </div>
);

export default StageCDiagnosis;
