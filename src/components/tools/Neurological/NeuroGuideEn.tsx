import React from 'react';
import GuideFAQ from '../../common/GuideFAQ';

const NeuroGuideEn: React.FC = () => {
  return (
    <div className="neuro-guide-content">
      <section className="guide-section">
        <h4>1. Goals of the neurologic examination</h4>
        <ul className="guide-list">
          <li>What neurologic signs are present?</li>
          <li>Where is the lesion localized?</li>
          <li>What disease process (course) could explain the signs?</li>
          <li>How severe is the problem?</li>
        </ul>
        <p>
          In short, the examination identifies the clinical signs, localizes the lesion, and establishes the type and severity of the disease process.
        </p>
      </section>

      <section className="guide-section">
        <h4>2. Observation: mentation and posture</h4>
        <p><strong>Mentation</strong></p>
        <ul className="guide-list">
          <li><strong>Alert:</strong> prompt, appropriate response to stimuli.</li>
          <li><strong>Depressed (obtunded):</strong> delayed responses.</li>
          <li><strong>Stuporous:</strong> responds only to strong stimuli.</li>
          <li><strong>Comatose:</strong> no response.</li>
          <li><strong>Dementia/delirium:</strong> alert but behaving abnormally (inappropriate or excessive responses).</li>
        </ul>
        <p className="guide-note">※ Altered consciousness suggests a lesion at the level of the midbrain, where the ascending reticular activating system (ARAS) lies, or diffuse forebrain disease. These lesions carry a relatively poorer prognosis — assess cranial nerves III, IV, V and VI as well.</p>

        <p><strong>Abnormal head posture</strong></p>
        <ul className="guide-list">
          <li><strong>Head tilt:</strong> asymmetric height of the ears/eyes. Lesions of the vestibulocochlear nerve (CN VIII), middle/inner ear or medulla cause an <strong>ipsilateral</strong> tilt. Lesions of the cerebellar flocculonodular lobe cause a <strong>contralateral</strong> tilt — the <strong>paradoxical vestibular syndrome</strong>.</li>
          <li><strong>Head turn:</strong> ears level, nose turned to one side. Caused by forebrain lesions, <strong>ipsilateral</strong> to the lesion.</li>
          <li><strong>Facial asymmetry:</strong> facial nerve (CN VII) paralysis with drooping eyelid, lip and ear. Peripheral lesions (middle/inner ear, medulla) are ipsilateral; central signs from cerebral (parietal/temporal) lesions are contralateral and suggest an extensive unilateral forebrain lesion.</li>
        </ul>

        <p><strong>Abnormal spinal and recumbent posture</strong></p>
        <ul className="guide-list">
          <li><strong>Spinal curvature:</strong> scoliosis, lordosis, kyphosis. Pain can also cause abnormal posture (low head carriage, arched back), so distinguish neurologic deficits from pain-related posture.</li>
          <li><strong>Wide-based stance:</strong> suggests cerebellar disease.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>3. Three types of rigidity</h4>
        <p>Three rigid postures to differentiate from tetraplegia in recumbent patients:</p>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Type</th><th>Findings</th><th>Mentation</th><th>Lesion</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Decerebrate rigidity</td>
                <td>Extension of all limbs, possibly opisthotonus</td>
                <td>Altered (stupor/coma)</td>
                <td>Rostral brainstem</td>
              </tr>
              <tr>
                <td>Decerebellate rigidity</td>
                <td>Opisthotonus, thoracic limb extension; pelvic limbs often flexed</td>
                <td>Normal</td>
                <td>Cerebellum</td>
              </tr>
              <tr>
                <td>Schiff-Sherrington posture</td>
                <td>Pelvic limb paralysis with thoracic limb extension (hypertonus)</td>
                <td>Normal</td>
                <td>Thoracolumbar (T3-L3)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="guide-note">※ Mentation is the key differentiator. If the patient is rigid in the thoracic limbs but mentally normal, a brainstem lesion is unlikely.</p>
      </section>

      <section className="guide-section">
        <h4>4. Gait: lameness vs ataxia</h4>
        <ul className="guide-list">
          <li><strong>Lameness:</strong> a skipping, musculoskeletal gait abnormality. Note that nerve root pain (root signature), a LMN sign, can mimic lameness.</li>
          <li><strong>Ataxia:</strong> a neurologic, often dragging gait, divided into three types:</li>
        </ul>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Type</th><th>Features</th><th>Lesion</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Proprioceptive (sensory) ataxia</td>
                <td>Knuckling, crossing over, swaying</td>
                <td>Anywhere along the proprioceptive pathway: peripheral nerve, spinal cord, brainstem, forebrain</td>
              </tr>
              <tr>
                <td>Vestibular ataxia</td>
                <td>Leaning, circling, rolling</td>
                <td>Peripheral or central (brainstem/cerebellum) vestibular system — ipsilateral to the lesion</td>
              </tr>
              <tr>
                <td>Cerebellar ataxia</td>
                <td>Dysmetria, hypermetria, intention tremor; postural reactions often normal</td>
                <td>Cerebellum</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="guide-note">※ Circling is <strong>ipsilateral</strong> to the lesion in both forebrain and vestibular disease. Tight circles are typical of vestibular disease; wide circles of forebrain disease.</p>
      </section>

      <section className="guide-section">
        <h4>5. Involuntary movements</h4>
        <ul className="guide-list">
          <li><strong>Resting tremor:</strong> tremor present at rest.</li>
          <li><strong>Intention tremor:</strong> worsens with goal-directed movement → cerebellar disease.</li>
          <li><strong>Epileptic seizures:</strong> forebrain disease.</li>
          <li><strong>Myoclonus:</strong> repetitive rhythmic muscle contractions → e.g. encephalitis/myelitis.</li>
          <li><strong>Myotonia:</strong> delayed relaxation after contraction → muscle disease.</li>
          <li><strong>Head bobbing/titubation:</strong> movement disorders related to the thalamus.</li>
        </ul>
      </section>

      <section className="guide-section">
        <h4>6. Cranial nerve examination</h4>
        <p>
          The brain comprises the cerebrum, diencephalon, midbrain, cerebellum, pons and medulla; the midbrain, pons and medulla form the brainstem. Of the 12 pairs of cranial nerves, CN I (olfactory) arises from the cerebrum, CN II (optic) from the diencephalon, and CN III–XII from the brainstem.
        </p>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Type</th><th>Cranial nerves</th></tr>
            </thead>
            <tbody>
              <tr><td>Sensory</td><td>CN I, II, VIII</td></tr>
              <tr><td>Motor</td><td>CN III, IV, VI, XI, XII</td></tr>
              <tr><td>Mixed</td><td>CN V, VII, IX, X</td></tr>
              <tr><td>Parasympathetic component</td><td>CN III, VII, IX, X</td></tr>
            </tbody>
          </table>
        </div>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Nerve</th><th>Function</th><th>Signs of dysfunction</th></tr>
            </thead>
            <tbody>
              <tr><td>I Olfactory</td><td>Sensory – smell</td><td>Anosmia, hyposmia</td></tr>
              <tr><td>II Optic</td><td>Sensory – vision</td><td>Complete or partial blindness</td></tr>
              <tr><td>III Oculomotor</td><td>Motor – extraocular muscles, pupillary constriction (parasympathetic)</td><td>Ptosis, ventrolateral strabismus, mydriasis, fixed pupil unresponsive to light</td></tr>
              <tr><td>IV Trochlear</td><td>Motor – dorsal oblique muscle</td><td>Dorsolateral (extorsional) strabismus</td></tr>
              <tr><td>V Trigeminal</td><td>Sensory – facial skin / Motor – masticatory muscles</td><td>Facial hyper-/hypoesthesia, dropped jaw (bilateral), temporal muscle atrophy</td></tr>
              <tr><td>VI Abducens</td><td>Motor – lateral rectus, retractor bulbi</td><td>Medial strabismus, inability to retract the globe</td></tr>
              <tr><td>VII Facial</td><td>Motor – facial expression / Sensory – taste, rostral 2/3 of tongue</td><td>Drooping ear and lip, inability to close the eyelids, reduced tear production</td></tr>
              <tr><td>VIII Vestibulocochlear</td><td>Sensory – hearing and balance</td><td>Deafness, vestibular syndrome</td></tr>
              <tr><td>IX Glossopharyngeal</td><td>Sensory – pharynx, caudal tongue / Motor – pharynx</td><td>Dysphagia, regurgitation</td></tr>
              <tr><td>X Vagus</td><td>Sensory – larynx, pharynx, thoracic/abdominal viscera / Motor – larynx, pharynx</td><td>Dysphagia, voice change, cardiac and GI signs</td></tr>
              <tr><td>XI Accessory</td><td>Motor – trapezius</td><td>Atrophy of neck muscles</td></tr>
              <tr><td>XII Hypoglossal</td><td>Motor – tongue</td><td>Tongue paralysis and atrophy</td></tr>
            </tbody>
          </table>
        </div>

        <p><strong>Key reflex/response pathways</strong></p>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Test</th><th>Afferent</th><th>Central</th><th>Efferent</th><th>Response</th></tr>
            </thead>
            <tbody>
              <tr><td>Menace response</td><td>CN II</td><td>Forebrain, cerebellum, brainstem</td><td>CN VII</td><td>Blink/avoidance to a threatening gesture</td></tr>
              <tr><td>Palpebral reflex</td><td>CN V</td><td>Brainstem</td><td>CN VII</td><td>Blink on touching the medial canthus</td></tr>
              <tr><td>Pupillary light reflex (PLR)</td><td>CN II</td><td>Brainstem</td><td>CN III</td><td>Constriction of both pupils to light</td></tr>
              <tr><td>Corneal reflex</td><td>CN V</td><td>Brainstem</td><td>CN VI, VII</td><td>Globe retraction and blink on touching the cornea</td></tr>
              <tr><td>Vestibulo-ocular reflex (doll's eye)</td><td>CN VIII</td><td>Brainstem</td><td>CN III, IV, VI</td><td>Physiologic nystagmus on moving the head</td></tr>
              <tr><td>Facial sensation</td><td>CN V</td><td>Brainstem</td><td>CN VII</td><td>Blink/facial movement on stimulation</td></tr>
              <tr><td>Gag reflex</td><td>CN IX, X</td><td>Brainstem</td><td>CN IX, X</td><td>Pharyngeal contraction</td></tr>
              <tr><td>Jaw tone</td><td>-</td><td>Brainstem</td><td>CN V</td><td>Resistance of masticatory muscles to jaw opening</td></tr>
              <tr><td>Tongue movement</td><td>-</td><td>Medulla</td><td>CN XII</td><td>Tongue movement</td></tr>
              <tr><td>Visual placing</td><td>CN II</td><td>Forebrain, cerebellum, brainstem</td><td>Motor pathways</td><td>Reaches for the table edge before touching it</td></tr>
            </tbody>
          </table>
        </div>
        <p className="guide-note">※ The menace is a learned response, not a reflex. Visual input is perceived in the occipital visual cortex before the facial nerve response, so it can be lost with lesions anywhere along the forebrain visual pathway, not only with optic or facial nerve dysfunction.</p>

        <p><strong>Nystagmus</strong></p>
        <ul className="guide-list">
          <li><strong>Physiologic nystagmus:</strong> rhythmic eye movement in the direction of head rotation (doll's eye). Absence suggests vestibular or CN III/IV/VI dysfunction.</li>
          <li><strong>Vertical:</strong> strongly suggests a central (brainstem/cerebellar) lesion.</li>
          <li><strong>Horizontal/rotary:</strong> typical of peripheral vestibular disease, with the fast phase away from the lesion, but can also occur with central lesions. A resting nystagmus rate ≥ 66 beats/min favors peripheral disease.</li>
          <li><strong>Positional:</strong> induced by changing head position; can occur with both peripheral (including chronic) and central disease. <strong>Direction-changing</strong> positional nystagmus suggests a central lesion, but do not localize on this sign alone — combine it with postural reaction deficits, mentation changes and other cranial nerve deficits.</li>
        </ul>
        <p className="guide-note">※ Strabismus deviates the eye <strong>away</strong> from the direction of pull of the muscle innervated by the paralyzed nerve (CN III, IV or VI).</p>
      </section>

      <section className="guide-section">
        <h4>7. Postural reactions</h4>
        <p>
          Postural reactions test the entire pathway from peripheral receptors to the cerebrum and back (proprioceptors → spinal cord → cerebral perception → motor output). If proprioceptive placing and hopping are normal, the other tests can usually be omitted.
        </p>
        <ul className="guide-list">
          <li><strong>Proprioceptive placing (knuckling):</strong> place the dorsum of the paw on the ground and check that it is promptly returned to normal position.</li>
          <li><strong>Hopping:</strong> support most of the weight on one limb and move the animal laterally. Slow, misplaced or <strong>dragging responses suggest C6-T2 disease</strong>; <strong>exaggerated responses suggest cerebellar disease</strong>.</li>
          <li><strong>Hemiwalking:</strong> walking on the thoracic and pelvic limbs of one side; useful to assess hemiparesis.</li>
          <li><strong>Wheelbarrowing:</strong> lift the pelvic limbs and move the animal forward on the thoracic limbs; assesses thoracic limb weakness and ataxia.</li>
          <li><strong>Extensor postural thrust:</strong> lower the animal onto the pelvic limbs and move it backward to assess extension and stepping. <strong className="guide-warn">Do not perform if spinal instability (fracture, IVDD) is suspected.</strong></li>
          <li><strong>Visual/tactile placing:</strong> visual — the animal reaches for the table edge without touching it; tactile (blindfolded) — places the paw as soon as the dorsum touches the edge.</li>
        </ul>
        <p className="guide-note">※ Localization principle: peripheral nerve, spinal cord, medulla and pons lesions cause postural deficits on the <strong>ipsilateral</strong> side; forebrain and midbrain lesions on the <strong>contralateral</strong> side. Interpret together with other findings.</p>
      </section>

      <section className="guide-section">
        <h4>8. Functional layers of the spinal cord and prognosis</h4>
        <p>With compression, fiber tracts are affected from the most superficial to the deepest; the deeper the involvement, the worse the prognosis.</p>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Tract (superficial → deep)</th><th>Function</th><th>Sign with progressive compression</th><th>Prognosis</th></tr>
            </thead>
            <tbody>
              <tr><td>Proprioception</td><td>Proprioception</td><td>Postural reaction deficits</td><td>Good</td></tr>
              <tr><td>Voluntary motor</td><td>Voluntary movement</td><td>Paresis, paralysis</td><td>Fair</td></tr>
              <tr><td>Superficial pain</td><td>Superficial nociception</td><td>Loss of skin sensation</td><td>Fair</td></tr>
              <tr><td>Deep pain</td><td>Deep nociception</td><td>Loss of deep pain perception</td><td>Poor</td></tr>
            </tbody>
          </table>
        </div>
        <p className="guide-note">※ Loss of deep pain perception means the lesion extends from the outer to the deepest part of the cord, so the prognosis is worse than when deep pain is present.</p>
      </section>

      <section className="guide-section">
        <h4>9. Spinal cord neurolocalization</h4>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Lesion</th><th>Thoracic limbs</th><th>Pelvic limbs</th></tr>
            </thead>
            <tbody>
              <tr><td>Brain</td><td>UMN</td><td>UMN</td></tr>
              <tr><td>C1-5</td><td>UMN</td><td>UMN</td></tr>
              <tr><td>C6-T1 (C6-T2)</td><td>LMN</td><td>UMN</td></tr>
              <tr><td>T2-L3 (T3-L3)</td><td>Normal</td><td>UMN</td></tr>
              <tr><td>L4-S3</td><td>Normal</td><td>LMN</td></tr>
              <tr><td>Polyradiculopathy/Polyneuropathy</td><td>LMN</td><td>LMN</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="guide-section">
        <h4>10. UMN vs LMN signs</h4>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Feature</th><th>LMN paresis</th><th>UMN paresis</th></tr>
            </thead>
            <tbody>
              <tr><td>Posture</td><td>Difficulty bearing weight, crouched with flexed joints</td><td>Usually normal (unless plegic); abnormal limb positions (knuckling, abducted, adducted, crossed)</td></tr>
              <tr><td>Gait</td><td>Short stride, tendency to collapse</td><td>Stiff, ataxic gait with delayed protraction</td></tr>
              <tr><td>Motor function</td><td>Flaccid paresis/paralysis</td><td>Spastic paresis/paralysis</td></tr>
              <tr><td>Spinal reflexes</td><td>Reduced to absent</td><td>Normal to increased</td></tr>
              <tr><td>Muscle tone</td><td>Reduced to absent</td><td>Normal to increased</td></tr>
              <tr><td>Passive flexion/extension</td><td>Reduced resistance</td><td>Some resistance</td></tr>
              <tr><td>Muscle atrophy</td><td>Early, severe neurogenic atrophy</td><td>Late, mild disuse atrophy</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="guide-section">
        <h4>11. Spinal reflex tests</h4>
        <p>Grade each reflex as increased, normal, reduced or absent and use the findings to localize the lesion.</p>
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr><th>Test</th><th>Segments</th><th>Technique and normal response</th></tr>
            </thead>
            <tbody>
              <tr><td>Flexor (withdrawal) reflex</td><td>Thoracic limb C6-T1 / pelvic limb L4-S3</td><td>Pinch a digit; the limb flexes. The most useful spinal reflex</td></tr>
              <tr><td>Extensor carpi radialis</td><td>C7-T2</td><td>Tap the proximal muscle belly; the carpus extends</td></tr>
              <tr><td>Triceps reflex</td><td>C6-T1</td><td>Tap the tendon; the elbow extends</td></tr>
              <tr><td>Patellar reflex</td><td>L4-L6</td><td>Tap the patellar ligament; the stifle extends. Clear and commonly used</td></tr>
              <tr><td>Cranial tibial reflex</td><td>L6-S1</td><td>Tap the proximal cranial tibial muscle; the hock flexes</td></tr>
              <tr><td>Cutaneous trunci (panniculus)</td><td>T2-L4; efferent C8-T1</td><td>Pinch the dorsal skin; the skin twitches. The lesion lies about 2 vertebrae cranial to where the response is lost; complete loss suggests a C8-T1 lesion</td></tr>
              <tr><td>Perineal reflex</td><td>S1-S3</td><td>Stimulate the perineum; tail flexion and anal sphincter contraction</td></tr>
            </tbody>
          </table>
        </div>
        <p className="guide-note">※ The flexor reflex and deep pain perception are different tests. The withdrawal is a spinal reflex that occurs without conscious perception; deep pain is present only if a strong stimulus to bone/joint produces a conscious behavioral response — <strong>turning the head, vocalizing or trying to bite</strong>.</p>
      </section>

      <section className="guide-section">
        <h4>12. Emergencies: deep pain</h4>
        <p>
          In paraplegic patients, loss of deep pain perception indicates a very poor prognosis and may require immediate surgical intervention. Because the deep pain pathway lies deepest in the white matter, its loss means the lesion extends across much of the spinal cord.
        </p>
      </section>

      <GuideFAQ
        items={[
          {
            q: 'What should owners observe before the visit?',
            a: 'When the signs started, whether onset was sudden or gradually progressive, which side is worse, and whether the pet was mentally normal. These clues are very important for narrowing the course (acute/chronic) and location of the lesion.',
          },
          {
            q: 'How do I distinguish orthopedic lameness from neurologic gait abnormalities?',
            a: 'Orthopedic lameness has a regular rhythm with focal pain on joint palpation, whereas neurologic gait abnormalities are often accompanied by knuckling, worn nails and postural reaction deficits.',
          },
          {
            q: 'Can the neurologic exam alone confirm a diagnosis?',
            a: 'No. The neurologic exam localizes the lesion and suggests its course; confirmation usually requires MRI/CT and/or CSF analysis.',
          },
        ]}
      />

      <div className="guide-reference">
        <p>※ References: Dewey CW, da Costa RC, eds. Practical Guide to Canine and Feline Neurology. 3rd ed. Wiley-Blackwell; MSD Veterinary Manual — The Neurologic Examination of Animals; Lee HL, Choi SY. Neurologic examination: spinal cord 1·2, cranial nerves 1·2. VETIS Vol. 11–14.</p>
      </div>

      <style>{`
        .neuro-guide-content h4 {
          font-size: 1.1rem;
          color: #1e293b;
          margin: 1.5rem 0 0.75rem;
          font-weight: 700;
        }
        .neuro-guide-content h4:first-child {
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
        .guide-note {
          font-size: 0.85rem;
          color: #64748b;
          line-height: 1.5;
        }
        .guide-warn {
          color: #b91c1c;
        }
        .guide-table-wrap {
          overflow-x: auto;
          margin-bottom: 1.25rem;
        }
        .guide-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
          min-width: 480px;
        }
        .guide-table th, .guide-table td {
          border: 1px solid #e2e8f0;
          padding: 8px 10px;
          text-align: left;
          vertical-align: top;
          line-height: 1.4;
        }
        .guide-table th {
          background: #f1f5f9;
          color: #1e293b;
          font-weight: 700;
          white-space: nowrap;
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

export default NeuroGuideEn;
