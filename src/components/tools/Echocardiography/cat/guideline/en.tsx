// 영어 화면용 ACVIM 2020 고양이 심근병증 가이드라인 요약 — 구조·용량은 한국어판과 동일
import React from 'react';

export const StagingOverviewEn: React.FC = () => (
  <>
    <div className="acvim-stages">
      <div className="acvim-stg a">
        <div className="acvim-stg-nm">Stage A</div>
        <p>Predisposed to cardiomyopathy (breed, family history, genetic variant) without evidence of myocardial disease</p>
      </div>
      <div className="acvim-stg b1">
        <div className="acvim-stg-nm">Stage B1</div>
        <p>Subclinical cardiomyopathy with normal or mildly enlarged LA — low risk of CHF/ATE</p>
      </div>
      <div className="acvim-stg b2">
        <div className="acvim-stg-nm">Stage B2</div>
        <p>Subclinical cardiomyopathy with moderate-to-severe LA enlargement — higher risk of CHF/ATE</p>
      </div>
      <div className="acvim-stg c">
        <div className="acvim-stg-nm">Stage C</div>
        <p>Current or past CHF or ATE. Remains C even when resolved with treatment</p>
      </div>
      <div className="acvim-stg d">
        <div className="acvim-stg-nm">Stage D</div>
        <p>CHF refractory to standard therapy</p>
      </div>
    </div>
    <div className="acvim-callout">
      Staging applies <b>regardless of phenotype</b>. B1 and B2 are separated by <b>left atrial size</b> — the larger the LA, the higher the risk of CHF and ATE.
      Wall thickness is a criterion for phenotype, not for stage.
    </div>
    <div className="acvim-note">
      The consensus describes LA enlargement only as "mild" or "moderate to severe". This tool uses LA:Ao 1.5 / 1.8 / 2.0 and LA diameter 16 / 18 / 20 mm as literature values.
    </div>
  </>
);

export const PhenotypeTableEn: React.FC = () => (
  <div className="acvim-scroll">
    <table className="acvim-tx">
      <thead>
        <tr><th style={{ width: '22%' }}>Phenotype</th><th>Definition (ACVIM 2020 Table 3)</th></tr>
      </thead>
      <tbody>
        <tr><td className="drug">HCM</td><td>Diffuse or regional increased LV wall thickness with a non-dilated LV chamber</td></tr>
        <tr><td className="drug">RCM endomyocardial</td><td>Prominent endocardial scar (usually bridging the septum and free wall) → possible fixed mid-LV obstruction, often apical thinning/aneurysm. LA or biatrial enlargement</td></tr>
        <tr><td className="drug">RCM myocardial</td><td>Normal LV dimensions and wall thickness with LA or biatrial enlargement</td></tr>
        <tr><td className="drug">DCM</td><td>LV systolic dysfunction with progressive ventricular dilation, normal or thin walls, atrial dilation</td></tr>
        <tr><td className="drug">ARVC</td><td>Severe RA and RV dilation, often with RV systolic dysfunction and RV wall thinning. The left heart may be involved</td></tr>
        <tr><td className="drug">Nonspecific phenotype</td><td>Cardiomyopathy not fitting the categories above — describe morphology and function in detail</td></tr>
      </tbody>
    </table>
  </div>
);

export const HcmDiagnosisEn: React.FC = () => (
  <div className="acvim-two">
    <div>
      <h3>Wall thickness (end-diastole)</h3>
      <ul className="acvim-tight">
        <li><b>&lt; 5 mm</b> normal</li>
        <li><b>5–6 mm</b> gray zone — interpret with body size, family history, LA/LV morphology and function, DLVOTO and tissue Doppler velocities. Re-evaluate later if suspicious</li>
        <li><b>≥ 6 mm</b> hypertrophy</li>
      </ul>
      <h3>Measurement</h3>
      <ul className="acvim-tight">
        <li>Measure the <b>thickest segments</b> of the septum and free wall in <b>at least two</b> right parasternal long- and short-axis views</li>
        <li>Average at least <b>3 cardiac cycles</b>; 2D frame rate &gt; 40 Hz</li>
        <li>2D and M-mode values are not interchangeable (M-mode can miss regional hypertrophy)</li>
      </ul>
    </div>
    <div>
      <h3>Rule out HCM phenocopies</h3>
      <ul className="acvim-tight">
        <li><b>Hyperthyroidism</b> — can cause marked LV hypertrophy. Measure T4</li>
        <li><b>Systemic hypertension</b> — diffuse or regional LV hypertrophy in up to 85%. Measure blood pressure</li>
        <li><b>Transient myocardial thickening (TMT)</b> — resolves within weeks to months after stress or systemic illness</li>
        <li>Pseudohypertrophy from dehydration, acromegaly, infiltrative disease such as lymphoma</li>
      </ul>
      <h3>DLVOTO</h3>
      <ul className="acvim-tight">
        <li>SAM on 2D/M-mode, color Doppler turbulence, and CW Doppler from a left apical view to estimate the peak LVOT gradient</li>
        <li>In cats, DLVOTO is <b>not a negative prognostic factor</b></li>
      </ul>
    </div>
  </div>
);

export const RiskFactorsEn: React.FC = () => (
  <>
    <div className="acvim-two">
      <div>
        <h3>Risk factors for CHF and ATE</h3>
        <ul className="acvim-tight">
          <li>Gallop sound, arrhythmia</li>
          <li>Moderate-to-severe LA enlargement</li>
          <li>Reduced LA fractional shortening (LA FS)</li>
          <li>Extreme LV hypertrophy</li>
          <li>LV systolic dysfunction</li>
          <li>SEC or intracardiac thrombus</li>
          <li>Regional wall thinning/hypokinesis (infarction/fibrosis)</li>
          <li>Restrictive diastolic filling</li>
        </ul>
      </div>
      <div>
        <h3>Risk factors for sudden death</h3>
        <ul className="acvim-tight">
          <li>History of syncope</li>
          <li>Ventricular arrhythmias</li>
          <li>LA enlargement</li>
          <li>Regional LV hypokinesis</li>
        </ul>
        <h3>Indications for antithrombotic therapy</h3>
        <ul className="acvim-tight">
          <li>Moderate-to-severe LA enlargement, reduced LA FS, reduced LA appendage velocity, SEC → <b>clopidogrel</b></li>
        </ul>
      </div>
    </div>
    <div className="acvim-note">
      The consensus lists risk factors qualitatively. This tool uses LA FS ≤ 12%, LAA velocity &lt; 0.2 m/s, extreme hypertrophy ≥ 9 mm and FS &lt; 30% as literature values.
    </div>
  </>
);

interface Row { drug: string; text: React.ReactNode; neg?: boolean }

const TxTable: React.FC<{ rows: Row[] }> = ({ rows }) => (
  <div className="acvim-scroll">
    <table className="acvim-tx">
      <thead>
        <tr><th style={{ width: '20%' }}>Drug · item</th><th>Dosage and key points</th></tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.drug} className={r.neg ? 'neg' : undefined}>
            <td className="drug">{r.drug}</td>
            <td>{r.text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const StageBTreatmentEn: React.FC = () => (
  <>
    <h3>Stage B1</h3>
    <TxTable rows={[
      { drug: 'Monitoring', text: 'Treatment generally not needed. Re-evaluate annually for progression to moderate-to-severe LA enlargement' },
      { drug: 'Atenolol', text: <>May be considered for severe DLVOTO, but it <b>did not affect 5-year survival</b> in subclinical HCM</> },
    ]} />
    <h3>Stage B2</h3>
    <TxTable rows={[
      { drug: 'Clopidogrel', text: '18.75 mg/cat PO q24h in cats at risk of ATE' },
      { drug: 'Atenolol / Sotalol', text: 'For complex ventricular ectopy: atenolol 6.25 mg/cat PO q12h or sotalol 10–20 mg/cat PO q12h' },
      { drug: 'Atrial fibrillation', text: 'Consider diltiazem, atenolol or sotalol for a rapid ventricular response' },
      { drug: 'ACEI · Spironolactone · Pimobendan', text: 'No evidence in subclinical cardiomyopathy', neg: true },
      { drug: 'Home care', text: 'Teach owners to measure sleeping respiratory rate' },
    ]} />
  </>
);

export const StageCTreatmentEn: React.FC = () => (
  <>
    <h3>Acute (hospital)</h3>
    <TxTable rows={[
      { drug: 'Furosemide', text: '1–2 mg/kg IV bolus, repeated, or CRI' },
      { drug: 'Supportive care', text: 'Oxygen, butorphanol sedation. Thoracocentesis for pleural effusion' },
      { drug: 'Pimobendan', text: 'PO when there is low output and no DLVOTO' },
      { drug: 'Dobutamine', text: 'CRI if there is no improvement after pimobendan' },
      { drug: 'Nitroglycerin · ACEI', text: 'Transdermal nitroglycerin not recommended. ACEI not indicated during decompensation', neg: true },
    ]} />
    <h3>Chronic (home)</h3>
    <TxTable rows={[
      { drug: 'Furosemide', text: '0.5–2 mg/kg PO q8–12h (often starting at 1–2 mg/kg q12h). Adjust to keep sleeping respiratory rate < 30 breaths/min' },
      { drug: 'Clopidogrel', text: '18.75 mg/cat PO q24h with a history of CHF + moderate-to-severe LA enlargement' },
      { drug: 'Pimobendan', text: '0.625–1.25 mg/cat PO q12h if there is no DLVOTO' },
      { drug: 'Benazepril', text: 'Does not delay treatment failure', neg: true },
    ]} />
  </>
);

export const StageDTreatmentEn: React.FC = () => (
  <TxTable rows={[
    { drug: 'Torsemide', text: 'Switch to 0.1–0.2 mg/kg PO q24h when furosemide > 6 mg/kg/day is required' },
    { drug: 'Spironolactone', text: '1–2 mg/kg PO q12–24h' },
    { drug: 'Pimobendan', text: 'With global LV systolic dysfunction' },
    { drug: 'Taurine', text: '250 mg PO q12h with global LV systolic dysfunction (omit if plasma taurine is normal)' },
  ]} />
);

export const AteTreatmentEn: React.FC = () => (
  <TxTable rows={[
    { drug: 'Clopidogrel', text: 'Loading dose 75 mg PO, then 18.75 mg PO q24h' },
    { drug: 'Anticoagulants', text: 'Heparin or an oral factor Xa inhibitor' },
    { drug: 'Thrombolysis', text: 'Not recommended', neg: true },
  ]} />
);

export const AdvancesEn: React.FC = () => (
  <>
    <div className="acvim-two">
      <div>
        <h3>Delayed-release sirolimus (Felycin-CA1)</h3>
        <ul className="acvim-tight">
          <li>FDA <b>conditional approval</b> in March 2025 for management of ventricular hypertrophy in cats with subclinical HCM — the first drug approved for feline HCM</li>
          <li>Target dose <b>0.3 mg/kg PO once weekly</b></li>
          <li>Not for cats with pre-existing liver disease or diabetes</li>
          <li>Evidence: RAPACAT placebo-controlled study (43 cats with subclinical HCM) — slowed progression of LV hypertrophy</li>
        </ul>
      </div>
      <div>
        <h3>Cardiac myosin inhibitors (e.g. aficamten)</h3>
        <ul className="acvim-tight">
          <li><b>Preclinical</b> — reduced LVOT gradient and DLVOTO frequency in a research cat model</li>
          <li>Dose-dependent reduction in LV systolic function was observed; safety needs confirmation</li>
          <li>No long-term studies yet in cats with naturally occurring HCM</li>
        </ul>
        <h3>Ancillary tests</h3>
        <ul className="acvim-tight">
          <li>NT-proBNP: helpful for screening, but not for grading severity in individual cats</li>
          <li>Genetic testing: MYBPC3 variants (Maine Coon A31P, Ragdoll R820W) — useful for stage A</li>
        </ul>
      </div>
    </div>
    <div className="acvim-note">These data postdate the 2020 consensus, so there are no consensus recommendation grades. Check current literature before clinical use.</div>
  </>
);
