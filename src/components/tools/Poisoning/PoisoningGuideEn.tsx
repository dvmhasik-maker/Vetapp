import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const PoisoningGuideEn: React.FC = () => {
  return (
    <div className="poisoning-guide-content">
      <section className="guide-section">
        <h4>1. First-aid principles after toxin ingestion</h4>
        <p>
          <strong>Time</strong> is the most important factor. Within 1–2 hours of ingestion, inducing emesis can minimize absorption — but emesis is contraindicated for some substances.
        </p>
      </section>

      <section className="guide-section">
        <h4>2. When NOT to induce emesis</h4>
        <ul className="guide-list">
          <li><strong>Corrosives:</strong> strong acids, alkalis, detergents (re-exposure worsens esophageal injury).</li>
          <li><strong>Petroleum products:</strong> gasoline, oils (risk of aspiration pneumonia).</li>
          <li><strong>Obtunded or seizing patients:</strong> risk of aspiration.</li>
          <li><strong>Patients already vomiting profusely.</strong></li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>3. Key toxins and their risks</h4>
        <ul className="guide-list">
          <li><strong>Chocolate (theobromine):</strong> tachycardia, seizures, arrhythmias.</li>
          <li><strong>Grapes/raisins:</strong> acute kidney injury (small amounts can be fatal).</li>
          <li><strong>Onion/garlic:</strong> oxidative RBC damage and hemolytic anemia.</li>
          <li><strong>Xylitol:</strong> rapid hypoglycemia and liver failure.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>4. Activated charcoal</h4>
        <p>
          After emesis, or when emesis is not possible, activated charcoal can bind remaining toxin in the GI tract. It is ineffective for some substances, such as alcohols, heavy metals and xylitol.
        </p>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'Can owners induce vomiting at home with hydrogen peroxide?',
            a: 'Not recommended. Home emesis carries risks such as aspiration pneumonia and esophageal injury, and is contraindicated for many substances. Owners should contact a veterinarian or animal poison control center first.',
          },
          {
            q: 'Is it still worth bringing the pet in several hours after ingestion?',
            a: 'Yes. Emesis becomes less effective with time, but many toxins have delayed effects (e.g. kidney injury from grapes/raisins, bleeding from anticoagulant rodenticides), so prompt bloodwork and monitoring remain important.',
          },
          {
            q: 'What information speeds up treatment?',
            a: 'The product packaging/ingredient list, estimated amount and time of ingestion, and body weight. If possible, bring vomitus or a sample of the remaining substance.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ Reference: ASPCA Animal Poison Control Center Guidelines. 2024.</p>
      </div>

      <style>{`
        .poisoning-guide-content h4 {
          font-size: 1.1rem;
          color: #1e293b;
          margin: 1.5rem 0 0.75rem;
          font-weight: 700;
        }
        .poisoning-guide-content h4:first-child {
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

export default PoisoningGuideEn;
