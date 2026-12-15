import React from 'react';
import RecBadge from '../RecBadge';

const DrugMatrix: React.FC = () => (
  <>
    <div className="acvim-scroll">
      <table className="acvim-mx">
        <thead>
          <tr>
            <th className="lft" style={{ width: '15%' }}>Drug</th>
            <th className="lft" style={{ width: '30%' }}>Dose</th>
            <th style={{ width: '11%' }}>B1</th>
            <th style={{ width: '14%' }}>B2</th>
            <th style={{ width: '15%' }}>C</th>
            <th style={{ width: '15%' }}>D</th>
          </tr>
        </thead>
        <tbody>
          <tr className="grp"><td colSpan={6}>Core drugs</td></tr>
          <tr>
            <td className="drug">Pimobendan</td>
            <td className="dose">0.25-0.3 mg/kg PO q12h</td>
            <td className="m"><span className="n">✕</span></td>
            <td className="m"><span className="y">●</span><small><RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /></small></td>
            <td className="m"><span className="y">●</span><small><RecBadge cls="r1" loe="e4" title="Class I · LOE: strong" /> (chronic)</small></td>
            <td className="m"><span className="y">●</span><small>May increase to 0.3 mg/kg q8h (off-label)</small></td>
          </tr>
          <tr>
            <td className="drug">Furosemide</td>
            <td className="dose">Acute 2 mg/kg IV/IM hourly, up to 8 mg/kg total over 4 h<br />Chronic 2 mg/kg PO q12h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="n">✕</span><small>CHF drug</small></td>
            <td className="m"><span className="y">●</span><small>CRI 0.66-1 mg/kg/h</small></td>
            <td className="m"><span className="y">●</span><small>&gt; 8 mg/kg/day = stage D</small></td>
          </tr>
          <tr>
            <td className="drug">Torsemide</td>
            <td className="dose">5–10% of the furosemide dose<br />about 0.1–0.3 mg/kg q24h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>Alternative if furosemide fails</small></td>
            <td className="m"><span className="y">●</span><small>Start 0.1–0.2, up to about 0.6 mg/kg divided q12h</small></td>
          </tr>
          <tr>
            <td className="drug">ACEI<br />(enalapril·benazepril)</td>
            <td className="dose">0.5 mg/kg PO q12h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>5 of 10 panelists, <RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></small></td>
            <td className="m"><span className="y">●</span><small><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></small></td>
            <td className="m"><span className="y">●</span><small>Continue</small></td>
          </tr>
          <tr>
            <td className="drug">Spironolactone</td>
            <td className="dose">2.0 mg/kg PO q12-24h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="n">✕</span><small>Routine use not recommended</small></td>
            <td className="m"><span className="y">●</span><small><RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></small></td>
            <td className="m"><span className="y">●</span><small>Indicated here if not yet started</small></td>
          </tr>

          <tr className="grp"><td colSpan={6}>Arrhythmia · rate control</td></tr>
          <tr>
            <td className="drug">Diltiazem</td>
            <td className="dose">Start low and titrate<br />Target mean heart rate &lt; 125 bpm</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>With atrial fibrillation</small></td>
            <td className="m"><span className="p">○</span><small>With atrial fibrillation</small></td>
          </tr>
          <tr>
            <td className="drug">Digoxin</td>
            <td className="dose">0.0025–0.005 mg/kg PO q12h<br />Target 0.8–1.5 ng/mL (8 h post-dose)</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>Persistent AF only, with diltiazem</small></td>
            <td className="m"><span className="p">○</span><small>Recommended for AF; some panelists also in sinus rhythm</small></td>
          </tr>
          <tr className="neg">
            <td className="drug">Beta blocker</td>
            <td className="dose">—</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="n">✕</span><small><RecBadge cls="r3" loe="e2" title="Class III · LOE: weak" /></small></td>
            <td className="m"><span className="n">✕</span><small>IV: do not start; usually continue existing use</small></td>
            <td className="m"><span className="n">✕</span><small>IV: except as adjunct for AF rate control</small></td>
          </tr>

          <tr className="grp"><td colSpan={6}>Acute · critical patients</td></tr>
          <tr>
            <td className="drug">Dobutamine</td>
            <td className="dose">2.5–10 μg/kg/min CRI (start at 2.5)<br />In stage D start at 1.0, up to 10–15</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>Poor response to standard therapy</small></td>
            <td className="m"><span className="p">○</span><small><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></small></td>
          </tr>
          <tr>
            <td className="drug">Sodium nitroprusside</td>
            <td className="dose">1–15 μg/kg/min IV CRI, up to 48 h</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>Refractory pulmonary edema</small></td>
            <td className="m"><span className="p">○</span><small><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></small></td>
          </tr>
          <tr>
            <td className="drug">Hydralazine</td>
            <td className="dose">0.5–2.0 mg/kg PO, titrate up hourly</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>If nitroprusside unavailable</small></td>
            <td className="m"><span className="p">○</span><small>Additional afterload reduction</small></td>
          </tr>
          <tr>
            <td className="drug">Amlodipine</td>
            <td className="dose">About 0.05–0.1 mg/kg PO, titrate slowly</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>If nitroprusside unavailable</small></td>
            <td className="m"><span className="p">○</span><small>Additional afterload reduction</small></td>
          </tr>
          <tr>
            <td className="drug">Nitroglycerin</td>
            <td className="dose">Ointment about 1/2 inch per 10 kg BW</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>Acute 24–36 h<br /><span className="n">✕</span> not used chronically</small></td>
            <td className="m"><span className="z">–</span></td>
          </tr>

          <tr className="grp"><td colSpan={6}>Adjunctive drugs</td></tr>
          <tr>
            <td className="drug">Sildenafil</td>
            <td className="dose">Start 1–2 mg/kg PO q8h, titrate as needed</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>With pulmonary hypertension, <RecBadge cls="r1" loe="e3" title="Class I · LOE: moderate" /></small></td>
          </tr>
          <tr>
            <td className="drug">Hydrochlorothiazide</td>
            <td className="dose">Including intermittent use every 2–4 days</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>Watch for acute kidney injury and electrolyte abnormalities</small></td>
          </tr>
          <tr>
            <td className="drug">Antitussives</td>
            <td className="dose">—</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>Compressive cough without edema</small></td>
            <td className="m"><span className="p">○</span><small>Some patients</small></td>
            <td className="m"><span className="p">○</span><small>Refractory cough</small></td>
          </tr>
          <tr>
            <td className="drug">Bronchodilators</td>
            <td className="dose">—</td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="z">–</span></td>
            <td className="m"><span className="p">○</span><small>Some patients</small></td>
            <td className="m"><span className="p">○</span><small>Refractory cough</small></td>
          </tr>
          <tr>
            <td className="drug">Diet</td>
            <td className="dose">Maintenance energy about 60 kcal/kg BW (stage C)</td>
            <td className="m"><span className="n">✕</span><small>No dietary therapy</small></td>
            <td className="m"><span className="y">●</span><small>Mild sodium restriction</small></td>
            <td className="m"><span className="y">●</span><small>Moderate sodium restriction, prevent cachexia</small></td>
            <td className="m"><span className="y">●</span><small>Stage C advice + further sodium restriction</small></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div className="acvim-legend">
      <span><b style={{ color: '#2f7a6f' }}>●</b> Recommended</span>
      <span><b style={{ color: '#b07a1f' }}>○</b> Conditional or recommended by some panelists</span>
      <span><b style={{ color: '#a4493a' }}>✕</b> Not recommended or contraindicated</span>
      <span><b style={{ color: '#b6bfc6' }}>–</b> Not addressed at this stage</span>
    </div>
    <div className="acvim-note">Stages C and D combine acute (hospital) and chronic (home) management. See the stage tables above for details.</div>
  </>
);

export default DrugMatrix;
