import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const FoodGuideEn: React.FC = () => {
  return (
    <div className="food-guide-content">
      <section className="guide-section">
        <h4>1. Basics of nutritional management</h4>
        <p>
          Appropriate nutrition is central to disease prevention and longevity. Feeding amounts should be based on an energy requirement that accounts for age, neuter status, activity and health status.
        </p>
      </section>

      <section className="guide-section">
        <h4>2. Formulas used</h4>
        <ul className="guide-list">
          <li><strong>RER (resting energy requirement):</strong> the energy needed at rest. This calculator uses the linear formula 30 × BW(kg) + 70 for dogs (most accurate for 2–45 kg) and 40 × BW(kg) for cats. The exponential formula 70 × BW<sup>0.75</sup> is an alternative.</li>
          <li><strong>DER (daily energy requirement):</strong> RER × factor, chosen by activity and physiologic state. Daily amount (g) = DER ÷ energy density of the diet (kcal/g).</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>3. Typical factors</h4>
        <ul className="guide-list">
          <li><strong>Neutered adult dog:</strong> 1.6</li>
          <li><strong>Dog needing weight loss:</strong> 1.0–1.2</li>
          <li><strong>Growing puppy:</strong> 2.0–3.0</li>
          <li><strong>Neutered adult cat:</strong> 1.2–1.4</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>4. Changing diets</h4>
        <p>
          Transition gradually over 7–10 days by mixing the new diet with the old one to avoid GI upset.
        </p>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'The calculated amount differs from the bag’s feeding guide. Which should I follow?',
            a: 'Bag guides assume average activity. The RER/DER calculation reflects age, neuter status, activity and body condition more closely. If the two differ substantially, monitor body weight and BCS every 2–4 weeks and adjust.',
          },
          {
            q: 'The patient is on a diet but not losing weight.',
            a: 'The most common cause is unaccounted food such as treats and table scraps. In multi-pet homes, check access to other pets’ food. If weight plateaus for more than 2 weeks, lower the factor or investigate metabolic disease such as hypothyroidism.',
          },
          {
            q: 'Can this be used for animals with disease?',
            a: 'Conditions such as kidney disease, heart failure or pancreatitis call for specific therapeutic diets and energy targets. This calculator is a general guide for healthy animals; for patients with disease, follow the attending veterinarian’s plan.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ Reference: WSAVA Global Nutrition Guidelines.</p>
      </div>

      <style>{`
        .food-guide-content h4 {
          font-size: 1.1rem;
          color: #1e293b;
          margin: 1.5rem 0 0.75rem;
          font-weight: 700;
        }
        .food-guide-content h4:first-child {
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

export default FoodGuideEn;
