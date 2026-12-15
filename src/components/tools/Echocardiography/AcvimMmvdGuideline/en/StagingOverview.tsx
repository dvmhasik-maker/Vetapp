import React from 'react';
import RecBadge from '../RecBadge';

const StagingOverview: React.FC = () => (
  <>
    <div className="acvim-stages">
      <div className="acvim-stg a">
        <div className="acvim-stg-nm">Stage A</div>
        <p>At-risk breed without structural abnormality. No murmur.</p>
      </div>
      <div className="acvim-stg b1">
        <div className="acvim-stg-nm">Stage B1</div>
        <p>Asymptomatic. No remodeling, or remodeling below the threshold for treatment.</p>
      </div>
      <div className="acvim-stg b2">
        <div className="acvim-stg-nm">Stage B2</div>
        <p>Asymptomatic, but LA and LV enlargement meet the criteria. Start treatment before signs develop.</p>
      </div>
      <div className="acvim-stg c">
        <div className="acvim-stg-nm">Stage C</div>
        <p>Current or past signs of heart failure that respond to standard therapy. Remains C after signs resolve.</p>
      </div>
      <div className="acvim-stg d">
        <div className="acvim-stg-nm">Stage D</div>
        <p>Refractory to standard therapy. Requires more than 8 mg/kg/day of furosemide.</p>
      </div>
    </div>
    <div className="acvim-note">Reclassification from stage C to B occurs only in the exceptional case of successful surgical valve repair.</div>

    <h3>How to read the badges</h3>
    <div className="acvim-gradekey">
      <div className="col">
        <div className="ttl">Bar color — class of recommendation (should it be done?)</div>
        <div className="row"><RecBadge cls="r1" loe="e4" title="Class I" /> <b>I</b> <span className="cap">benefit &gt;&gt;&gt; risk — strongly recommended</span></div>
        <div className="row"><RecBadge cls="r2a" loe="e4" title="Class IIa" /> <b>IIa</b> <span className="cap">benefit &gt;&gt; risk — generally recommended</span></div>
        <div className="row"><RecBadge cls="r2b" loe="e4" title="Class IIb" /> <b>IIb</b> <span className="cap">benefit &gt; risk — optional</span></div>
        <div className="row"><RecBadge cls="r3" loe="e4" title="Class III" /> <b>III</b> <span className="cap">benefit = risk — generally not done</span></div>
        <div className="row"><RecBadge cls="r4" loe="e4" title="Class IV" /> <b>IV</b> <span className="cap">risk &gt;&gt; benefit — contraindicated</span></div>
      </div>
      <div className="col">
        <div className="ttl">Bar fill — level of evidence (how well proven?)</div>
        <div className="row"><RecBadge cls="r1" loe="e4" title="LOE: strong" /> <b>strong</b> <span className="cap">randomized controlled trials or better</span></div>
        <div className="row"><RecBadge cls="r1" loe="e3" title="LOE: moderate" /> <b>moderate</b> <span className="cap">well-designed non-randomized/observational studies</span></div>
        <div className="row"><RecBadge cls="r1" loe="e2" title="LOE: weak" /> <b>weak</b> <span className="cap">limited studies, case reports</span></div>
        <div className="row"><RecBadge cls="r1" loe="e1" title="LOE: expert opinion" /> <b>expert opinion</b> <span className="cap">based on panel experience — weakest</span></div>
      </div>
    </div>
    <div className="acvim-note">
      The two axes are independent. An <b>empty bar with a blue dashed border</b>, like <RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" />, means the panel strongly recommends it but there is no clinical trial evidence — this applies to most acute stage C treatments.
    </div>
  </>
);

export default StagingOverview;
