import React from 'react';
import { Sparkles, BrainCircuit, ShieldCheck, Stethoscope } from 'lucide-react';
import GuideFAQ from '../../../common/GuideFAQ';

const AtopyGuideEn: React.FC = () => {
  return (
    <div className="atopy-guide-content">
      <section className="guide-section">
        <div className="section-title"><Sparkles size={20} className="text-purple-500" /> <h4>1. What is canine atopic dermatitis (cAD)?</h4></div>
        <p>
          Canine atopic dermatitis is a <strong>chronic, inflammatory, pruritic skin disease</strong> caused by hypersensitivity to environmental allergens (house dust mites, pollens, etc.).
          It reflects immune dysregulation rather than a simple skin problem, and requires lifelong management and monitoring.
        </p>
      </section>

      <section className="guide-section">
        <div className="section-title"><BrainCircuit size={20} className="text-blue-500" /> <h4>2. Diagnostic approach (Favrot's criteria)</h4></div>
        <p>No single test confirms atopy; it is a <strong>diagnosis of exclusion</strong> after ruling out other skin diseases.</p>
        <ul className="guide-list">
          <li><strong>Main differentials:</strong> food allergy, flea allergy dermatitis, pyoderma and Malassezia dermatitis.</li>
          <li><strong>Using the criteria:</strong> meeting 5 or more of Favrot's 8 criteria makes atopy highly likely.</li>
        </ul>
      </section>

      <section className="guide-section">
        <div className="section-title"><ShieldCheck size={20} className="text-green-500" /> <h4>3. Multimodal therapy</h4></div>
        <p>
          Effective management relies not on a single drug but on a <strong>multimodal strategy</strong> tailored to the individual patient.
        </p>
        <ul className="guide-list">
          <li><strong>Skin barrier support:</strong> shampoos/moisturizers containing lipids such as ceramides, and omega-3 fatty acids.</li>
          <li><strong>Allergen management:</strong> identify triggers with allergy testing and minimize exposure.</li>
          <li><strong>Itch control:</strong> oclacitinib (Apoquel), lokivetmab (Cytopoint) and other current therapies.</li>
          <li><strong>Control of secondary infection:</strong> regularly check for and promptly treat pyoderma and Malassezia, which worsen pruritus.</li>
        </ul>
      </section>

      <section className="guide-section">
        <div className="section-title"><Stethoscope size={20} className="text-indigo-500" /> <h4>4. Tips for clinicians</h4></div>
        <p>
          Make sure owners understand that atopy is <strong>managed, not cured</strong>.
          Rather than stopping medication as soon as the dog responds, a maintenance plan that controls itch at the lowest effective dose is key to quality of life.
        </p>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'Can atopy and food allergy be distinguished by clinical signs?',
            a: 'No — the signs are very similar. A strict elimination diet trial of at least 8 weeks with a novel-protein or hydrolyzed diet is required to tell them apart.',
          },
          {
            q: 'Does allergy testing (serum/intradermal) identify the cause with certainty?',
            a: 'No. Allergy tests show sensitization, with both false positives and false negatives. Interpret them with the history and clinical signs; they are mainly used to select allergens for allergen-specific immunotherapy (ASIT).',
          },
          {
            q: 'Is long-term use of drugs such as oclacitinib safe?',
            a: 'Long-term safety is generally established, but monitor with periodic bloodwork, check regularly for secondary infection (pyoderma, Malassezia) and maintain the lowest effective dose.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ Reference: Favrot C, et al. A prospective study on the clinical features of chronic canine atopic dermatitis and its diagnosis. Vet Dermatol. 2010.</p>
      </div>

      <style>{`
        .section-title { display: flex; align-items: center; gap: 10px; color: #1e293b; margin: 1.5rem 0 0.75rem; }
        .section-title h4 { font-size: 1.1rem; font-weight: 700; margin: 0; }
        .guide-section p { margin-bottom: 1rem; color: #475569; line-height: 1.6; }
        .guide-list { padding-left: 1.5rem; margin-bottom: 1.5rem; color: #475569; }
        .guide-list li { margin-bottom: 0.75rem; }
        .guide-reference { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e2e8f0; font-size: 0.8rem; color: #94a3b8; font-style: italic; }
      `}</style>
    </div>
  );
};

export default AtopyGuideEn;
