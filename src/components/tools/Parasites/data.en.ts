// 영어 화면용 기생충 정보 — 키는 data.ts의 en 이름
import type { ParasiteData, ParasiteInfo } from './types';
import type { Lang } from '../../../i18n/lang';

interface ParasiteText { dog: ParasiteInfo; cat: ParasiteInfo; imageDesc: string; magnification?: string }

const EN: Record<string, ParasiteText> = {
  'Protozoa (Giardia, Trichomoniasis)': {
    dog: {
      site: 'Small and large intestinal mucosa',
      treatment: `
        <ul>
          <li><b>Giardia:</b> fenbendazole 50 mg/kg PO q24h for 3–5 consecutive days (safest). Or metronidazole 25 mg/kg PO q12h for 5–7 days.</li>
          <li><b>Trichomoniasis (T. blagburni):</b> rare in dogs; if confirmed, consider treatment as for cats.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Small intestine (Giardia) and descending colon/cecum (Tritrichomonas)',
      treatment: `
        <ul>
          <li><b>Giardia:</b> fenbendazole 50 mg/kg PO q24h for 3–5 consecutive days. Cats are very sensitive to metronidazole vestibular neurotoxicity — <b>take great care not to exceed a total of 25 mg/kg/day</b>.</li>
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
          <li><b>Febantel combinations:</b> febantel/pyrantel/praziquantel at the label dose by body weight for 3 consecutive days.</li>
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
          <li><b>Pyrantel pamoate:</b> 5–10 mg/kg PO once. Kills adults only — <b>repeat at least 2–3 times at 2-week intervals</b> to catch migrating larvae.</li>
          <li><b>Fenbendazole:</b> 50 mg/kg PO q24h for 3 consecutive days.</li>
          <li><b>Note:</b> larval migration can cause dermatitis, and transmammary infection occurs. Puppies may develop severe anemia.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Small intestine (Ancylostoma tubaeforme)',
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 20 mg/kg PO once, repeat after 2 weeks.</li>
          <li><b>Emodepside/praziquantel (spot-on):</b> feline topical product, effective as a single treatment.</li>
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
          <li><b>Pyrantel pamoate:</b> 5–10 mg/kg PO once. Kills intestinal adults only — <b>repeat after 2 weeks</b> as migrating larvae mature.</li>
          <li><b>Fenbendazole:</b> 50 mg/kg PO q24h for 3 consecutive days.</li>
          <li>Deworm every 2 weeks from 2 to 8 weeks of age (to interrupt transplacental and transmammary transmission).</li>
        </ul>
      `,
    },
    cat: {
      site: 'Small intestine',
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 20 mg/kg PO once, repeat after 2 weeks.</li>
          <li><b>Milbemycin / selamectin / moxidectin / emodepside:</b> spot-on combinations control larvae and adults. Kittens are infected mainly via milk (no transplacental transmission).</li>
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
          <li><b>Praziquantel (most effective):</b> 5 mg/kg PO or IM/SC once. May repeat after 2 weeks to prevent reinfection.</li>
          <li><b>Epsiprantel:</b> 5.5 mg/kg PO once.</li>
          <li><b>Flea control is essential:</b> fleas are the intermediate host of <i>Dipylidium caninum</i>; without concurrent flea control, reinfection is virtually certain.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Small intestine',
      treatment: `
        <ul>
          <li><b>Praziquantel:</b> 5 mg/kg PO or SC once. Feline spot-on combinations containing praziquantel are also effective.</li>
          <li>As in dogs, controlling fleas and preventing predation of intermediate hosts (rodents) is key to prevention.</li>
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
          <li><b>Isoxazolines (afoxolaner, sarolaner, fluralaner, etc.):</b> a single oral dose gives very high cure rates (CAPC recommended).</li>
          <li><b>Selamectin / moxidectin (spot-on):</b> at least 2–3 applications 2 weeks apart.</li>
          <li>Highly contagious — treat all in-contact dogs and clean the environment. Zoonotic.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Feline scabies (Notoedres cati) — crusting of head and face',
      treatment: `
        <ul>
          <li><b>Topical fluralaner (feline) / selamectin / moxidectin:</b> apply the feline product at the label dose.</li>
          <li><span style="color:red;">⚠️ Contraindicated: canine scabies sprays or permethrin-containing products cause fatal neurotoxicity in cats.</span></li>
        </ul>
      `,
    },
    imageDesc: 'Sarcoptes scabiei mite — rounded body and short legs.',
  },
  'Ear Mites': {
    dog: {
      site: 'Ear canal epithelium (dark brown, coffee-ground cerumen)',
      treatment: `
        <ul>
          <li><b>Topical spot-on:</b> selamectin or moxidectin combinations, 1–2 applications one month apart.</li>
          <li><b>Oral isoxazolines:</b> sarolaner, fluralaner, etc. kill ear mites rapidly.</li>
          <li>Gently flushing the dark debris from the ear canal with an ear cleaner before treatment speeds recovery.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Ear canal infestation (common in multi-cat households)',
      treatment: `
        <ul>
          <li><b>Selamectin or fluralaner (feline) spot-on:</b> excellent control with a single application.</li>
          <li>Ear drops instilled into the canal can cause ototoxicity and vestibular signs (head tilt) in cats — prefer topical spot-on treatments with proven safety.</li>
        </ul>
      `,
    },
    imageDesc: 'Ear mite found in an ear canal filled with debris — long legs and very mobile.',
  },
  'Ixodid Ticks': {
    dog: {
      site: 'Attached to the skin, blood-feeding; transmits vector-borne pathogens (Babesia, Anaplasma)',
      treatment: `
        <ul>
          <li><b>Regular control (oral isoxazolines):</b> kill ticks within hours of attachment, blocking pathogen transmission.</li>
          <li><b>Vector-borne disease (Ehrlichia, Anaplasma, Lyme disease):</b> doxycycline 10 mg/kg PO q24h (or 5 mg/kg q12h) for <b>28 days (4 weeks)</b>.</li>
          <li><b>Babesia gibsoni:</b> atovaquone 13.3 mg/kg PO q8h + azithromycin 10 mg/kg PO q24h for 10 days.</li>
        </ul>
      `,
    },
    cat: {
      site: 'Attached to the skin, blood-feeding; can cause anemia',
      treatment: `
        <ul>
          <li><b>Use ectoparasiticide spot-ons approved for cats:</b> e.g. regular fluralaner combinations.</li>
          <li><b>Vector-borne infection (e.g. Mycoplasma):</b> doxycycline 10 mg/kg PO q24h for 14–28 days.</li>
          <li><span style="color:red;">⚠️ Important: in cats, always follow tablets with at least 5 mL of water to prevent esophagitis/esophageal stricture.</span></li>
        </ul>
      `,
    },
    magnification: 'Gross / Macro',
    imageDesc: 'Adult Asian longhorned tick (Haemaphysalis longicornis), a major vector of Babesia in Korea.',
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
    image: p.image ? { ...p.image, description: e.imageDesc, magnification: e.magnification ?? p.image.magnification } : undefined,
  };
};
