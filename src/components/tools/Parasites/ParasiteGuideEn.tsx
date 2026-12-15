import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const ParasiteGuideEn: React.FC = () => {
  return (
    <div className="parasite-guide-content">
      <section className="guide-section">
        <h4>1. Why parasite control matters</h4>
        <p>
          Parasitic infections cause more than GI signs — severe anemia, heart failure (heartworm) and neurologic signs can result. Some parasites are <strong>zoonotic</strong>, so systematic prevention and treatment are essential.
        </p>
      </section>

      <section className="guide-section">
        <h4>2. Clinical features of key parasites</h4>
        <ul className="guide-list">
          <li><strong>Heartworm (Dirofilaria immitis):</strong> mosquito-borne; lives in the pulmonary arteries and right heart. Causes dyspnea and ascites.</li>
          <li><strong>Giardia:</strong> transmitted via contaminated water/feces. Chronic mucoid diarrhea is typical.</li>
          <li><strong>Tritrichomonas:</strong> colonizes the feline large intestine and causes chronic malodorous diarrhea. PCR is the gold standard.</li>
          <li><strong>Roundworms/hookworms:</strong> malnutrition and anemia in young animals; can penetrate human skin or migrate to viscera.</li>
          <li><strong>Ectoparasites (ticks, fleas):</strong> beyond dermatitis, they transmit serious diseases such as babesiosis and SFTS.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>3. CAPC guideline summary</h4>
        <p>The Companion Animal Parasite Council (CAPC) recommends year-round prevention:</p>
        <ul className="guide-list">
          <li><strong>Year-round prevention:</strong> internal and external parasite preventives 12 months a year, regardless of location.</li>
          <li><strong>Regular testing:</strong> fecal examination and heartworm antigen testing at least once a year.</li>
          <li><strong>Hygiene:</strong> prompt removal of feces and limiting exposure to contaminated environments.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>4. Treatment cautions</h4>
        <ul className="guide-list">
          <li><strong>MDR1 (ABCB1) mutation (Collies, etc.):</strong> risk of neurotoxicity from certain drugs such as ivermectin.</li>
          <li><strong>Permethrin toxicity in cats:</strong> permethrin in canine ectoparasiticides is lethal to cats — never use dog products on cats.</li>
        </ul>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'Do indoor-only cats need heartworm prevention?',
            a: 'Yes. Mosquitoes get indoors, and even a few worms can cause severe respiratory disease (HARD) and sudden death in cats, so year-round prevention is recommended for indoor cats too.',
          },
          {
            q: 'Does a negative fecal test rule out parasites?',
            a: 'No. Intermittent shedding and the prepatent period cause false negatives. If clinical signs persist after one negative test, repeat the test later or add antigen testing.',
          },
          {
            q: 'In multi-pet households, should in-contact animals be treated too?',
            a: 'Fecal–oral parasites such as Giardia and roundworms spread easily between animals sharing an environment, so testing or treating all in-contact animals, even without signs, helps prevent reinfection.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ References: Companion Animal Parasite Council (CAPC) Official Guidelines. 2024. / American Heartworm Society (AHS) Canine &amp; Feline Heartworm Guidelines. 2024. / Mueller RS, et al. Diagnosis and treatment of demodicosis in dogs and cats (WAVD). Vet Dermatol. 2020.</p>
      </div>

      <style>{`
        .parasite-guide-content h4 {
          font-size: 1.1rem;
          color: #1e293b;
          margin: 1.5rem 0 0.75rem;
          font-weight: 700;
        }
        .parasite-guide-content h4:first-child {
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

export default ParasiteGuideEn;
