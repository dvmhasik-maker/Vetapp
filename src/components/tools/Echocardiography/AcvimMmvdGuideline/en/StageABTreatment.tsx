import React from 'react';
import RecBadge from '../RecBadge';

const StageABTreatment: React.FC = () => (
  <div className="acvim-three">
    <div>
      <h3>Stage A</h3>
      <ul className="acvim-tight">
        <li>No drug therapy <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>No dietary therapy <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>Annual auscultation of predisposed breeds</li>
        <li>Remove from breeding if a murmur or regurgitation is found before 6–8 years of age <RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></li>
      </ul>
    </div>
    <div>
      <h3>Stage B1</h3>
      <ul className="acvim-tight">
        <li>Neither drug nor dietary therapy is recommended <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>Re-evaluate by echocardiography (or radiographs) every 6–12 months; some panelists recheck large dogs more often <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
      </ul>
      <div className="acvim-note">Progression is uncertain, heart failure within the recheck interval is unlikely, and there is no evidence that drugs help at this stage.</div>
    </div>
    <div>
      <h3>Stage B2</h3>
      <ul className="acvim-tight">
        <li><b>Pimobendan 0.25–0.3 mg/kg PO q12h</b> <RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /></li>
        <li>Diet: mild sodium restriction with a palatable diet adequate in protein and calories <RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></li>
        <li>ACEI: if B2 at first visit or if LA enlarges clearly on follow-up — recommended by only 5 of 10 panelists <RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></li>
        <li>Antitussives for cough judged to result from bronchial compression by cardiomegaly (no pulmonary edema) <RecBadge cls="r2a" loe="e1" title="Class IIa · LOE: expert opinion" /></li>
        <li>Mitral valve repair: where a center with low complication rates is accessible <RecBadge cls="r2a" loe="e3" title="Class IIa · LOE: moderate" /></li>
      </ul>
      <h3>Not recommended</h3>
      <ul className="acvim-tight">
        <li>Beta blockers — routine use, with or without cardiomegaly <RecBadge cls="r3" loe="e2" title="Class III · LOE: weak" /></li>
        <li>Spironolactone — routine use <RecBadge cls="r2b" loe="e1" title="Class IIb · LOE: expert opinion" /></li>
        <li>Other drugs (amlodipine, etc.) <RecBadge cls="r3" loe="e1" title="Class III · LOE: expert opinion" /></li>
      </ul>
    </div>
  </div>
);

export default StageABTreatment;
