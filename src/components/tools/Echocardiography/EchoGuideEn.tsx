import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const EchoGuideEn: React.FC = () => {
  return (
    <div className="echo-guide-content">
      <section className="guide-section">
        <h4>1. Purpose of echocardiography</h4>
        <p>
          Echocardiography is the key non-invasive tool for assessing cardiac structure and function. Real-time assessment of chamber size, wall thickness, contractility and valves establishes the presence and stage of heart disease.
        </p>
      </section>

      <section className="guide-section">
        <h4>2. Key indices</h4>
        <ul className="guide-list">
          <li><strong>LA/Ao ratio:</strong> left atrial size relative to the aorta — the key index of LA enlargement (normal: dogs &lt; 1.6, cats &lt; 1.5).</li>
          <li><strong>LVIDd (normalized):</strong> LV internal diameter at end-diastole, normalized to body weight to assess LV dilation.</li>
          <li><strong>FS (fractional shortening):</strong> percentage change in LV diameter between diastole and systole, an index of systolic function.</li>
          <li><strong>EPSS:</strong> E-point septal separation — the distance between the anterior mitral leaflet and the septum, which increases with reduced LV systolic function.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>3. ACVIM stages (MMVD)</h4>
        <ul className="guide-list">
          <li><strong>Stage A:</strong> at risk (predisposed breeds such as the Cavalier King Charles Spaniel).</li>
          <li><strong>Stage B1:</strong> murmur without evidence of cardiomegaly (or below treatment criteria).</li>
          <li><strong>Stage B2:</strong> murmur with cardiomegaly meeting the criteria (start of treatment).</li>
          <li><strong>Stage C:</strong> current or past signs of heart failure (e.g. pulmonary edema).</li>
          <li><strong>Stage D:</strong> end-stage heart failure refractory to standard therapy.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>4. Feline cardiomyopathy (ACVIM 2020 consensus)</h4>
        <p>
          In cats, first classify the <strong>phenotype</strong> (HCM, RCM, DCM, ARVC, nonspecific), then assign a <strong>stage</strong> independent of phenotype.
        </p>
        <ul className="guide-list">
          <li><strong>HCM wall thickness:</strong> end-diastolic 2D measurement &lt; 5 mm normal, 5–6 mm gray zone, ≥ 6 mm hypertrophy.</li>
          <li><strong>B1 / B2:</strong> the subclinical stage is split by <strong>left atrial size</strong>; moderate or greater enlargement is B2 (higher risk of CHF/ATE).</li>
          <li><strong>C / D:</strong> determined by the <strong>clinical history</strong> of CHF or ATE, not by echo measurements.</li>
          <li><strong>Rule out phenocopies:</strong> with LV hypertrophy, first exclude hyperthyroidism, systemic hypertension, dehydration and transient myocardial thickening.</li>
        </ul>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'How are stages B1 and B2 distinguished?',
            a: 'B2 requires a murmur with radiographic/echocardiographic evidence of LA and LV enlargement meeting the ACVIM criteria (e.g. LA/Ao ≥ 1.6, normalized LVIDd ≥ 1.7). With borderline values, the trend on serial examinations matters more than a single test.',
          },
          {
            q: 'Can FS alone be used to judge contractility?',
            a: 'No. FS is strongly load-dependent and can overestimate myocardial contractility in dogs with mitral regurgitation. Interpret it together with EPSS, LV wall motion and other indices.',
          },
          {
            q: 'Should treatment start as soon as an asymptomatic dog is diagnosed as B2?',
            a: 'The EPIC study showed that pimobendan delays the onset of heart failure in stage B2, so treatment is considered once the criteria are met, before signs develop.',
          },
          {
            q: 'Is a cat with 7 mm walls stage C?',
            a: 'No. Wall thickness defines the HCM phenotype. Asymptomatic cats are B1 or B2 depending on LA size; stage C applies once congestive heart failure or aortic thromboembolism has actually occurred.',
          },
          {
            q: 'When should antithrombotics be started in feline HCM?',
            a: 'The ACVIM 2020 consensus recommends clopidogrel (18.75 mg/cat PO q24h) with moderate-to-severe LA enlargement, reduced LA function (LA FS), reduced LA appendage velocity or SEC. Absence of SEC does not mean low thrombotic risk.',
          },
          {
            q: 'Is there a drug for cats with subclinical HCM?',
            a: 'In 2025 the FDA conditionally approved delayed-release sirolimus (Felycin-CA1) for managing ventricular hypertrophy in cats with subclinical HCM. It is given once weekly and is not used in cats with liver disease or diabetes. Atenolol may be considered for severe DLVOTO but has no proven survival benefit.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ Reference: Keene BW, et al. ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs. J Vet Intern Med. 2019.</p>
        <p>※ Reference: Luis Fuentes V, et al. ACVIM consensus statement guidelines for the classification, diagnosis, and management of cardiomyopathies in cats. J Vet Intern Med. 2020.</p>
      </div>

      <style>{`
        .echo-guide-content h4 {
          font-size: 1.1rem;
          color: #1e293b;
          margin: 1.5rem 0 0.75rem;
          font-weight: 700;
        }
        .echo-guide-content h4:first-child {
          margin-top: 0;
        }
        .guide-section p {
          margin-bottom: 1rem;
        }
        .guide-list {
          padding-left: 1.25rem;
          margin-bottom: 1.5rem;
        }
        .guide-list li {
          margin-bottom: 0.5rem;
          position: relative;
        }
        .guide-reference {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid #e2e8f0;
          font-size: 0.8rem;
          color: #94a3b8;
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default EchoGuideEn;
