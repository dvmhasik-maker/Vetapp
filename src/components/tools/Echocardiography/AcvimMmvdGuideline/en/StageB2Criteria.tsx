import React from 'react';
import RecBadge from '../RecBadge';

const StageB2Criteria: React.FC = () => (
  <div className="acvim-crit">
    <div>
      <h3>Four criteria (ideally all met before starting treatment)</h3>
      <ul className="acvim-tight">
        <li>Murmur intensity <b>≥ 3/6</b></li>
        <li>Echocardiographic <b>LA:Ao ≥ 1.6</b> — right parasternal short axis, early diastole</li>
        <li>Body-weight-normalized <b>LVIDDN ≥ 1.7</b></li>
        <li>Breed-adjusted radiographic <b>VHS &gt; 10.5</b></li>
      </ul>
      <div className="acvim-callout">
        Of the four, <b>echocardiographic evidence of LA and LV enlargement</b> is the most reliable. Treatment is a lifelong decision, so start only after confirming the criteria are met.
      </div>
      <h3>When echocardiography is not available</h3>
      <ul className="acvim-tight">
        <li>Clear cardiomegaly: <b>VHS ≥ 11.5</b> for a typical breed, or the equivalent breed-adjusted VHS where breed reference values exist <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>Or accelerating increase in heart size on serial radiographs</li>
        <li><b>VLAS ≥ 3</b> makes stage B2 likely <RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></li>
      </ul>
    </div>
    <div>
      <h3>Diagnostic workup for stage B</h3>
      <ul className="acvim-tight">
        <li>Thoracic radiographs — all patients. A baseline obtained while asymptomatic helps later evaluation of cough <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>Blood pressure — all patients <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></li>
        <li>Echocardiography — by an experienced operator. Long-axis ratios (LV/Ao, LA/Ao, LA/LV) are useful <RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /></li>
      </ul>
    </div>
  </div>
);

export default StageB2Criteria;
