import React from 'react';
import RecBadge from '../RecBadge';

const StageCAcute: React.FC = () => (
  <div className="acvim-scroll">
    <table className="acvim-tx">
      <thead>
        <tr><th style={{ width: '14%' }}>Drug · treatment</th><th style={{ width: '80%' }}>Dosage</th><th style={{ width: '6%' }} className="cls">Class · LOE</th></tr>
      </thead>
      <tbody>
        <tr><td className="drug">Furosemide</td><td>2 mg/kg IV or IM → then 2 mg/kg IV or IM hourly until respiratory rate and effort clearly improve or a total of 8 mg/kg over 4 hours is reached</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">Furosemide CRI</td><td>0.66–1 mg/kg/hour after the initial bolus — for severe dyspnea with frothy fluid, radiographic white-out, or no respiratory improvement within 2 hours of the bolus</td><td className="cls"><RecBadge cls="r2a" loe="e2" title="Class IIa · LOE: weak" /></td></tr>
        <tr><td className="drug">Pimobendan</td><td>0.25–0.3 mg/kg PO q12h</td><td className="cls"><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></td></tr>
        <tr><td className="drug">Oxygen</td><td>Temperature- and humidity-controlled oxygen cage or nasal catheter</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">Centesis</td><td>Abdominocentesis or thoracocentesis for effusions that impair ventilation or cause dyspnea</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">Sedation</td><td>Butorphanol 0.2–0.25 mg/kg IM or IV (most commonly used) · buprenorphine 0.0075–0.01 mg/kg + acepromazine 0.01–0.03 mg/kg IV, IM or SC · morphine and hydrocodone were also suggested. Monitor blood pressure and respiratory response</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">Dobutamine</td><td>2.5–10 μg/kg/min CRI, starting at 2.5 μg/kg/min and titrating up. Continuous ECG; reduce for tachycardia or ectopy</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
        <tr><td className="drug">Sodium nitroprusside</td><td>1–15 μg/kg/min IV CRI for up to 48 hours. If unavailable, titrate an oral arterial dilator (hydralazine, amlodipine)</td><td className="cls"><RecBadge cls="r1" loe="e2" title="Class I · LOE: weak" /></td></tr>
        <tr><td className="drug">ACEI</td><td>Enalapril or benazepril 0.5 mg/kg PO q12h. Evidence in the acute setting alongside furosemide and pimobendan is unclear</td><td className="cls"><RecBadge cls="r2b" loe="e2" title="Class IIb · LOE: weak" /></td></tr>
        <tr><td className="drug">Nitroglycerin</td><td>Ointment about 1/2 inch per 10 kg BW on a clipped area during the first 24–36 hours of hospitalization. Some apply 12 hours on / 12 hours off; some do not use it</td><td className="cls"><RecBadge cls="r2b" loe="e2" title="Class IIb · LOE: weak" /></td></tr>
        <tr><td className="drug">Nursing care</td><td>Free access to water once diuresis starts · control ambient temperature and humidity · elevate the head; sternal recumbency for sedated patients</td><td className="cls"><RecBadge cls="r1" loe="e1" title="Class I · LOE: expert opinion" /></td></tr>
      </tbody>
    </table>
  </div>
);

export default StageCAcute;
