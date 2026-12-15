import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const CriGuideEn: React.FC = () => (
  <div className="cri-guide">
    <section>
      <h4>1. Calculation methods</h4>
      <ul>
        <li><strong>Fluid bag additive:</strong> calculates the stock volume to add so the target dose is delivered over the time the bag runs (bag volume ÷ fluid rate). Used for analgesics added to maintenance fluids, such as TLK (tramadol–lidocaine–ketamine). The fluid rate defaults to the maintenance rate (2024 AAHA/AAFP: dogs 132 × BW<sup>0.75</sup>, cats 80 × BW<sup>0.75</sup> mL/day); change it for dehydration or ongoing losses.</li>
        <li><strong>Syringe pump:</strong> from the total diluted volume and pump rate, calculates how long the syringe runs, the stock volume required and the diluent volume.</li>
        <li><strong>DKA insulin:</strong> regular insulin added to 250 mL 0.9% NaCl (dogs 2.2 U/kg, cats 1.1 U/kg) with the rate adjusted to blood glucose.</li>
      </ul>
    </section>

    <section>
      <h4>2. Cautions</h4>
      <ul>
        <li>With a fluid bag additive, <strong>changing the fluid rate also changes the drug dose.</strong> Give pressors and inotropes, which need independent titration, by syringe pump on a separate line.</li>
        <li>Default stock concentrations are common commercial products. Change them if your products differ.</li>
        <li>For custom drugs, enter a dose range to enable the out-of-range warning.</li>
      </ul>
    </section>

    <GuideFAQ
      items={[
        {
          q: 'Can I carry the result over from the fluid therapy calculator?',
          a: 'Yes. The "Open the CRI · TLK calculator" button on the fluid therapy result carries over body weight, fluid rate and bag size, with the three TLK drugs preloaded.',
        },
        {
          q: 'I get a warning that the stock volume exceeds 5% of the bag.',
          a: 'The added volume dilutes the bag slightly, lowering the actual concentration. For accuracy, remove the same volume of fluid from the bag before adding the drugs.',
        },
      ]}
    />

    <div className="cri-guide-ref">
      <p>※ Reference: Monteiro BP, et al. 2022 WSAVA guidelines for the recognition, assessment and treatment of pain. J Small Anim Pract. 2023;64:177–254.</p>
      <p>※ Reference: MSD Veterinary Manual — Assessment of Resuscitation Efforts in Animals; Regular Insulin CRI for DKA in Dogs and Cats.</p>
    </div>

    <style>{`
      .cri-guide h4 { font-size: 1.1rem; color: #1e293b; margin: 1.5rem 0 0.75rem; font-weight: 700; }
      .cri-guide section:first-child h4 { margin-top: 0; }
      .cri-guide li { font-size: 0.92rem; color: #475569; line-height: 1.7; }
      .cri-guide ul { padding-left: 20px; margin: 0; }
      .cri-guide-ref { margin-top: 1.5rem; }
      .cri-guide-ref p { font-size: 0.78rem; color: #94a3b8; font-style: italic; margin: 4px 0; }
    `}</style>
  </div>
);

export default CriGuideEn;
