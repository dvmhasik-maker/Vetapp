// 영어 화면용 기생충 정보 — 키는 data.ts의 en 이름. 내용은 data.ts와 같은 근거·용량을 유지한다
import type { ParasiteData, ParasiteInfo } from './types';
import type { Lang } from '../../../i18n/lang';

interface ParasiteText { dog: ParasiteInfo; cat: ParasiteInfo; imageDesc?: string; magnification?: string }

const EN: Record<string, ParasiteText> = {
  'Protozoa (Giardia, Trichomoniasis)': {
    dog: {
      site: 'Small and large intestinal mucosa',
      treatment: `
        <ul>
          <li><b>Giardia, first line:</b> fenbendazole 50 mg/kg PO q24h for <b>5 days</b>. Or febantel/pyrantel/praziquantel for 3 days.</li>
          <li><b>Giardia, second line:</b> if diarrhea persists, metronidazole 25 mg/kg PO q12h for 5–7 days, or combined with fenbendazole. Preferred as a second-line drug because of its impact on the gut microbiome.</li>
          <li><b>Preventing reinfection:</b> bathe (chlorhexidine shampoo) on the last treatment day to remove cysts from the coat, and clean the environment. Many apparent treatment failures are reinfection rather than resistance. Treating asymptomatic animals is generally not recommended.</li>
          <li><b>Trichomoniasis (T. blagburni):</b> rare in dogs; if confirmed, consider treatment as for cats.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Small intestine (Giardia) and descending colon/cecum (Tritrichomonas)',
      treatment: `
        <ul>
          <li><b>Giardia, first line:</b> fenbendazole 50 mg/kg PO q24h for <b>5 days</b>.</li>
          <li><b>Giardia, second line:</b> if diarrhea persists, metronidazole (benzoate) 25 mg/kg PO q12h for 5–7 days (CAPC). Neurotoxicity mainly occurs with high or prolonged dosing — keep the <b>total daily dose below 50 mg/kg</b> and stop if ataxia or nystagmus develops.</li>
          <li>Bathe on the last treatment day and clean the environment to prevent reinfection.</li>
          <li><b>Trichomoniasis (CAPC guidelines):</b> <b>ronidazole 30 mg/kg PO SID for 14 days</b>.
            <br/><span style="color:red;">⚠️ Caution: ronidazole is neurotoxic (ataxia, seizures) — stop immediately if signs develop.</span></li>
        </ul>
      `,
    },
    imageDesc: "Giardia trophozoites under the microscope, diagnosed by their characteristic 'falling leaf' motility.",
  },
  Whipworms: {
    dog: {
      site: 'Cecum and colon mucosa',
      treatment: `
        <ul>
          <li><b>Fenbendazole:</b> 50 mg/kg PO q24h for <b>3 consecutive days</b>. Because of the life cycle, <b>repeat at 3 weeks and 3 months</b>.</li>
          <li><b>Febantel combinations:</b> febantel/pyrantel/praziquantel as a <b>single</b> label dose by body weight, repeated at the same intervals (3 weeks and 3 months).</li>
          <li>Monthly preventives containing milbemycin oxime or moxidectin are recommended for control.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Feline whipworm (Trichuris serrata) is very rare',
      treatment: `
        <ul>
          <li>Autochthonous infection in cats is very rare in North America and Korea. If confirmed, consider fenbendazole (50 mg/kg PO for 3 days) as in dogs, with supportive care as needed.</li>
        </ul>
      `,
    },
    imageDesc: 'Characteristic football-shaped egg with transparent polar plugs at both ends.',
  },
  Hookworms: {
    dog: {
      site: 'Attached to small intestinal mucosa, blood-feeding',
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 5–10 mg/kg PO once. It kills only adults, so <b>repeat at least 2–3 times at 2-week intervals</b> to catch migrating larvae.</li>
          <li><b>Fenbendazole:</b> 50 mg/kg PO q24h for 3 consecutive days.</li>
          <li><b>Check for multiple drug resistance (MDR):</b> repeat a <b>fecal egg count 10–14 days after treatment</b>. A low reduction (generally &lt; 95%) suggests resistance. In the US, resistance to every anthelmintic class approved for dogs has been reported, and it is especially common in retired racing greyhounds.</li>
          <li><b>Suspected resistance:</b> triple combination (moxidectin/imidacloprid spot-on + febantel/pyrantel/praziquantel), then recheck. If that also fails, consider emodepside (off-label; use caution in MDR1-mutant dogs) — consultation with a parasitologist is recommended.</li>
          <li><b>Caution:</b> larval migration can cause dermatitis, and transmammary infection occurs. Puppies can develop severe anemia.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Small intestine (Ancylostoma tubaeforme)',
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 20 mg/kg PO once, repeated after 2 weeks.</li>
          <li><b>Emodepside/praziquantel (spot-on):</b> a feline topical product that clears infection effectively with a single application.</li>
          <li>Hookworms are zoonotic (cutaneous larva migrans) — owners should take care with contact.</li>
        </ul>
      `,
    },
    imageDesc: 'Thin-walled oval egg containing blastomeres.',
  },
  Roundworms: {
    dog: {
      site: 'Small intestinal lumen',
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 5–10 mg/kg PO once. It kills only intestinal adults, so <b>retreatment after 2 weeks is essential</b> to cover larvae maturing from tissues.</li>
          <li><b>Fenbendazole:</b> 50 mg/kg PO q24h for 3 consecutive days.</li>
          <li><b>Puppies:</b> deworm every 2 weeks from 2 to 8 weeks of age, then switch to a monthly preventive (blocks transplacental and transmammary transmission). <b>Treat the dam on the same schedule.</b></li>
        </ul>
      `,
    },
    cat: {
      site: 'Small intestine',
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 20 mg/kg PO once, repeated after 2 weeks.</li>
          <li><b>Milbemycin / selamectin / moxidectin / emodepside:</b> combination spot-ons control both larvae and adults.</li>
          <li><b>Kittens:</b> there is no transplacental transmission; milk is the main route. Deworm <b>every 2 weeks from 3 to 9 weeks of age</b> (3, 5, 7, 9 weeks), then switch to a monthly preventive. <b>Treat the queen too.</b></li>
        </ul>
      `,
    },
    imageDesc: 'Round egg with a thick, pitted shell.',
  },
  Tapeworms: {
    dog: {
      site: 'Attached within the small intestine',
      treatment: `
        <ul>
          <li><b>Praziquantel (most effective):</b> 5 mg/kg PO or IM/SC once. Effective against Dipylidium, Taenia and Echinococcus. May repeat after 2 weeks to prevent reinfection.</li>
          <li><b>Fenbendazole:</b> effective against Taenia but not Dipylidium.</li>
          <li><b>Epsiprantel:</b> 5.5 mg/kg PO once — discontinued in some countries, including the US.</li>
          <li><b>Flea control is essential:</b> fleas are the intermediate host of <i>Dipylidium caninum</i>; reinfection is common without concurrent ectoparasite control.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Small intestine',
      treatment: `
        <ul>
          <li><b>Praziquantel:</b> 5 mg/kg PO or SC once. Praziquantel in feline combination spot-ons also clears infection easily.</li>
          <li>As in dogs, controlling fleas and preventing hunting of intermediate hosts (rodents) is key to prevention.</li>
        </ul>
      `,
    },
    imageDesc: 'Characteristic egg packet of Dipylidium containing multiple eggs.',
  },
  'Sarcoptic Mange (Scabies)': {
    dog: {
      site: 'Burrows in the stratum corneum (intense pruritus; elbows, ear margins)',
      treatment: `
        <ul>
          <li><b>Isoxazolines (afoxolaner, sarolaner, fluralaner, lotilaner):</b> very high efficacy at the oral label dose. Monthly products <b>2 doses one month apart</b>; fluralaner once (lasts 12 weeks).</li>
          <li><b>Selamectin / moxidectin (spot-on):</b> labeled as 2 doses one month apart; 2–3 applications every 2 weeks are also commonly used.</li>
          <li>Skin scrapings are often negative, so a response to trial therapy can confirm the diagnosis.</li>
          <li>Highly contagious — treat all in-contact dogs and clean the environment. Zoonotic. Use caution with ivermectin in MDR1-mutant dogs.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Feline scabies (Notoedres cati) — crusting of head and face',
      treatment: `
        <ul>
          <li><b>Feline products such as selamectin, moxidectin or fluralaner:</b> apply or give at the label dose. 2% lime sulfur dips can also be used.</li>
          <li>Treat all in-contact cats.</li>
          <li><span style="color:red;">⚠️ Absolute contraindication: canine mange sprays or permethrin products cause fatal neurotoxicity in cats.</span></li>
        </ul>
      `,
    },
    imageDesc: 'Sarcoptes scabiei mite — rounded body and short legs.',
  },
  'Demodicosis (Demodex)': {
    dog: {
      site: 'Hair follicles and sebaceous glands (alopecia, comedones, secondary pyoderma)',
      treatment: `
        <ul>
          <li><b>Diagnosis:</b> deep skin scrapings (squeeze and scrape until capillary bleeding), trichogram, tape impression.</li>
          <li><b>Localized juvenile form:</b> most cases resolve spontaneously and can be monitored without acaricides.</li>
          <li><b>First line (WAVD 2020): isoxazolines</b> — afoxolaner, sarolaner or lotilaner monthly, fluralaner every 12 weeks, at the label dose.</li>
          <li><b>Alternatives:</b> moxidectin/imidacloprid spot-on (weekly to monthly), milbemycin oxime 1–2 mg/kg PO q24h, ivermectin 0.3–0.6 mg/kg PO q24h (start low and increase; <b>contraindicated in MDR1-mutant dogs</b>), amitraz dips.</li>
          <li><b>When to stop:</b> continue until <b>two consecutive negative</b> skin scrapings one month apart.</li>
          <li><b>Adult onset:</b> look for underlying disease (hyperadrenocorticism, hypothyroidism, neoplasia, immunosuppressive drugs). Do not use glucocorticoids. Treat secondary pyoderma. Estrus and pregnancy can trigger relapse, so spaying is recommended in females with generalized disease.</li>
        </ul>
      `,
    },
    cat: {
      site: 'D. cati: hair follicles (linked to underlying disease) / D. gatoi: stratum corneum (contagious, intensely pruritic)',
      treatment: `
        <ul>
          <li><b>D. cati:</b> testing for underlying disease (FIV/FeLV, diabetes, neoplasia, immunosuppression) is important.</li>
          <li><b>D. gatoi:</b> contagious — <b>treat all in-contact cats</b>. Mites are hard to find on scrapings, so trial therapy is sometimes used for diagnosis.</li>
          <li><b>Treatment:</b> reports of isoxazolines (fluralaner spot-on, sarolaner/selamectin, lotilaner) are increasing. 2% lime sulfur dips 1–2 times weekly for 4–6 weeks, or weekly moxidectin/imidacloprid spot-on, are also used.</li>
          <li><span style="color:red;">⚠️ Amitraz is not recommended in cats because of toxicity.</span></li>
        </ul>
      `,
    },
    magnification: 'Light microscopy',
    imageDesc: 'Demodex mite under the microscope — elongated, cigar-shaped body with four pairs of short legs clustered at the front.',
  },
  Fleas: {
    dog: {
      site: 'Blood-feeding on the skin surface (flea allergy dermatitis; lumbosacral and tail-base pruritus)',
      treatment: `
        <ul>
          <li><b>Adulticides:</b> licensed isoxazolines (afoxolaner, fluralaner, sarolaner, lotilaner), spinosad, selamectin, imidacloprid and others.</li>
          <li><b>Rapid kill:</b> oral nitenpyram kills adult fleas within hours (effect lasts about 24 hours).</li>
          <li><b>Environment:</b> adult fleas are only a small part (about 5%) of the population in a home. Vacuum, wash bedding and use insect growth regulators (pyriproxyfen, methoprene).</li>
          <li><b>Duration:</b> pupae are resistant to treatment, so <b>treat all in-contact animals for at least 3 months</b>, then continue year-round prevention.</li>
          <li><b>Transmitted pathogens:</b> Dipylidium, Bartonella and hemoplasmas. Strict flea control is the core of treating flea allergy dermatitis.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Blood-feeding on the skin surface (miliary dermatitis, overgrooming, anemia in kittens)',
      treatment: `
        <ul>
          <li><b>Licensed feline products:</b> fluralaner spot-on, selamectin, selamectin/sarolaner, oral lotilaner, spinosad, imidacloprid, nitenpyram.</li>
          <li><b>Environment and duration:</b> as in dogs, treat all in-contact animals for at least 3 months and manage the environment.</li>
          <li><b>Transmitted pathogens:</b> Bartonella henselae (cat scratch disease), Mycoplasma haemofelis (hemoplasma), Dipylidium.</li>
          <li><span style="color:red;">⚠️ Absolute contraindication: never use canine permethrin products on cats, and keep cats away from dogs recently treated with permethrin.</span></li>
        </ul>
      `,
    },
  },
  Heartworm: {
    dog: {
      site: 'Pulmonary arteries and right ventricle (right atrium and caudal vena cava in caval syndrome)',
      treatment: `
        <ul>
          <li><b>AHS recommended protocol (2024):</b>
            <br/>· <b>Day 0:</b> confirm a positive antigen test (with a microfilaria test); start exercise restriction. Tapering prednisone if clinical signs.
            <br/>· <b>Days 1–28:</b> doxycycline 10 mg/kg PO q12h for 4 weeks (Wolbachia) + start a macrocyclic lactone preventive.
            <br/>· <b>Day 60:</b> melarsomine 2.5 mg/kg by deep IM injection (epaxial lumbar muscles), once.
            <br/>· <b>Days 90 and 91:</b> melarsomine 2.5 mg/kg IM, two injections 24 hours apart.
            <br/>· Maintain strict exercise restriction for <b>6–8 weeks after the last injection</b>.</li>
          <li><b>Microfilaremic dogs:</b> premedicate with an antihistamine and a glucocorticoid before the first preventive dose and observe for several hours.</li>
          <li><b>Follow-up:</b> antigen test 9 months after the last melarsomine injection.</li>
          <li><b>Non-arsenical (slow-kill) protocols:</b> long-term macrocyclic lactone + doxycycline kills adults slowly while pulmonary damage progresses, so it is not standard. Consider only when melarsomine cannot be used.</li>
          <li><b>Caval syndrome:</b> surgical worm extraction via the jugular vein is the emergency treatment.</li>
          <li><b>Prevention:</b> monthly preventive year-round and an annual antigen test.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Pulmonary arteries (even a few worms can cause heartworm-associated respiratory disease (HARD) or sudden death)',
      treatment: `
        <ul>
          <li><b>Diagnosis:</b> combine antibody and antigen tests, thoracic radiographs and echocardiography. False-negative antigen tests are common in cats.</li>
          <li><b>No adulticide:</b> <span style="color:red;">⚠️ melarsomine is toxic to cats and must not be used.</span></li>
          <li><b>Supportive care:</b> for respiratory signs or radiographic changes, prednisolone starting at 1–2 mg/kg q24h and tapered over several weeks. In acute crises, oxygen, bronchodilators, fluids and other emergency care.</li>
          <li><b>Prevention:</b> monthly year-round, including indoor cats (selamectin, moxidectin, milbemycin, eprinomectin and others).</li>
          <li>Surgical worm removal is high risk and should only be done at experienced centers.</li>
        </ul>
      `,
    },
    imageDesc: 'Heartworm (Dirofilaria immitis) microfilaria, seen on a blood smear or Knott test — straight tail and tapered head.',
  },
  'Ear Mites': {
    dog: {
      site: 'Ear canal epithelium (dark brown, coffee-ground cerumen)',
      treatment: `
        <ul>
          <li><b>Spot-ons:</b> selamectin or moxidectin/imidacloprid, 1–2 applications one month apart.</li>
          <li><b>Oral isoxazolines:</b> sarolaner, afoxolaner, fluralaner, lotilaner and others usually kill mites rapidly after a single dose.</li>
          <li>Gently flushing the dark debris with an ear cleaner before treatment speeds recovery.</li>
          <li>Contagious — treat all in-contact dogs and cats at the same time.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Ear canal infestation (common in multi-cat households)',
      treatment: `
        <ul>
          <li><b>Licensed feline spot-ons:</b> selamectin, selamectin/sarolaner, fluralaner/moxidectin, moxidectin/imidacloprid — most are effective after a single application.</li>
          <li><b>Licensed otic products:</b> ivermectin or milbemycin ear preparations can also be used. <b>Check the tympanic membrane first</b> (risk of ototoxicity and vestibular signs if ruptured).</li>
          <li>Treat all in-contact animals at the same time.</li>
        </ul>
      `,
    },
    imageDesc: 'Ear mite found in an ear canal filled with debris — long legs and very mobile.',
  },
  'Ixodid Ticks': {
    dog: {
      site: 'Attached to the skin, blood-feeding; transmits vector-borne pathogens (Babesia, Anaplasma, SFTS virus)',
      treatment: `
        <ul>
          <li><b>Regular control (oral isoxazolines):</b> kill ticks within hours of attachment, blocking pathogen transmission.</li>
          <li><b>Vector-borne disease (Ehrlichia, Anaplasma, Lyme disease):</b> doxycycline 10 mg/kg PO q24h (or 5 mg/kg q12h) for <b>28 consecutive days (4 weeks)</b>.</li>
          <li><b>Babesia gibsoni:</b> atovaquone 13.3 mg/kg PO q8h (<b>give with a fatty meal</b> for absorption) + azithromycin 10 mg/kg PO q24h for 10 days. Atovaquone-resistant variants (cytochrome b M121I) have been reported in Korea and Japan — consider resistance testing on relapse.</li>
          <li><b>SFTS (severe fever with thrombocytopenia syndrome):</b> transmitted by Haemaphysalis longicornis in East Asia. Dogs are often less severely affected than cats but can be infected. Suspect it with fever, thrombocytopenia and leukopenia; there is no specific treatment, so care is supportive.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Attached to the skin, blood-feeding; transmits infections (SFTS, Cytauxzoon)',
      treatment: `
        <ul>
          <li><b>Licensed feline ectoparasiticides:</b> regular fluralaner spot-on, selamectin/sarolaner, lotilaner and others.</li>
          <li><b>SFTS (Korea, Japan, China):</b> high case fatality in cats (about 60%), and <b>transmission from infected cats to veterinarians and owners</b> has been reported. Suspect it with fever, lethargy, jaundice and thrombocytopenia, and examine with gloves, gown, mask and eye protection. No specific treatment; care is supportive.</li>
          <li><b>Cytauxzoon felis (mainly US):</b> atovaquone 15 mg/kg PO q8h + azithromycin 10 mg/kg PO q24h for 10 days.</li>
          <li><b>Bacterial vector-borne disease (e.g. Anaplasma):</b> doxycycline 10 mg/kg PO q24h for 28 days.</li>
          <li><span style="color:red;">⚠️ Important: in cats, follow tablets and capsules with at least 6 mL of water or a small amount of food to prevent esophagitis/esophageal stricture.</span></li>
        </ul>
      `,
    },
    magnification: 'Gross / Macro',
    imageDesc: 'Adult Asian longhorned tick (Haemaphysalis longicornis), a major vector of Babesia and SFTS in East Asia.',
  },
};

/** 현재 언어로 표시할 기생충 정보 */
export const localizeParasite = (p: ParasiteData, lang: Lang): ParasiteData => {
  const e = lang === 'en' ? EN[p.en] : undefined;
  if (!e) return p;
  return {
    ...p,
    dog: e.dog,
    cat: e.cat,
    image: p.image ? { ...p.image, description: e.imageDesc ?? p.image.description, magnification: e.magnification ?? p.image.magnification } : undefined,
  };
};
