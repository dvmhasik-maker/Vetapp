import { ParasiteData } from './types';

// 근거: CAPC 가이드라인, AHS 심장사상충 가이드라인(2024), WAVD 모낭충 가이드라인(Mueller 2020), 최근 문헌
export const parasiteData: ParasiteData[] = [
  {
    ko: "원충 (지아르디아 / 트리코모나스 등)",
    en: "Protozoa (Giardia, Trichomoniasis)",
    sci: "Giardia duodenalis / Tritrichomonas blagburni",
    dog: {
      site: "소장 및 대장 장관 내 점막",
      treatment: `
        <ul>
          <li><b>Giardia 1차:</b> Fenbendazole 50 mg/kg, PO, q24h로 <b>5일</b> 연속 투여. 또는 Febantel/Pyrantel/Praziquantel 복합제 3일 투여.</li>
          <li><b>Giardia 2차:</b> 설사가 지속되면 Metronidazole 25 mg/kg, PO, q12h로 5~7일 투여하거나 Fenbendazole과 병용. 장내 미생물총 영향이 커서 1차보다 2차 약으로 권장됨.</li>
          <li><b>재감염 방지:</b> 마지막 투약일에 목욕(클로르헥시딘 샴푸)으로 털에 묻은 낭포 제거, 환경 청소. 치료 실패로 보이는 경우 상당수는 내성보다 재감염임. 증상 없는 개체의 치료는 일반적으로 권장되지 않음.</li>
          <li><b>Trichomoniasis (T. blagburni):</b> 개에서의 감염은 드물며, 확진 시 고양이에 준한 치료를 고려함.</li>
        </ul>
      `
    },
    cat: {
      site: "소장(Giardia) 및 하행결장/맹장(Trichomonas)",
      treatment: `
        <ul>
          <li><b>Giardia 1차:</b> Fenbendazole 50 mg/kg, PO, q24h로 <b>5일</b> 연속 투여.</li>
          <li><b>Giardia 2차:</b> 설사가 지속되면 Metronidazole(benzoate) 25 mg/kg, PO, q12h로 5~7일 투여(CAPC). 신경독성은 주로 고용량·장기 투여에서 발생하므로 <b>하루 총량 50 mg/kg 미만</b>을 지키고 운동실조·안진 발생 시 중단.</li>
          <li>마지막 투약일 목욕 및 환경 청소로 재감염 방지.</li>
          <li><b>Trichomoniasis 치료 (CAPC 가이드라인):</b> <b>Ronidazole 30 mg/kg, PO, SID(1일 1회)로 14일간 투여</b>.
            <br/><span style="color:red;">⚠️ 주의: Ronidazole은 신경독성(기립불능, 발작 등)이 있으므로 증상 발현 시 즉시 투약 중단 필수.</span></li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Giardia_lamblia_trophozoite.jpg",
      videoUrl: `${import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/'}assets/videos/giardia.mp4`,
      magnification: "400x (High Power)",
      description: "지아르디아 영양형(Trophozoite)의 현미경 영상. 특징적인 '낙엽이 떨어지는 듯한(Falling leaf)' 움직임을 통해 진단할 수 있습니다."
    }
  },
  {
    ko: "편충",
    en: "Whipworms",
    sci: "Trichuris vulpis",
    dog: {
      site: "맹장 및 대장 점막 (Cecum & Colon)",
      treatment: `
        <ul>
          <li><b>Fenbendazole:</b> 50 mg/kg, PO, q24h 간격으로 <b>3일 연속 투여</b>. 충란의 생활사를 고려하여 <b>3주 후 및 3개월 후에 반드시 재구충</b> 실시.</li>
          <li><b>Febantel 복합제:</b> Febantel/Pyrantel/Praziquantel 제제를 체중별 허가 용량으로 <b>1회</b> 투여. 같은 간격(3주·3개월)으로 재투여.</li>
          <li>Milbemycin oxime 또는 Moxidectin 성분의 정기적 매달 예방제를 통한 감염 제어 권장.</li>
        </ul>
      `
    },
    cat: {
      site: "고양이 편충(Trichuris serrata)은 매우 드묾",
      treatment: `
        <ul>
          <li>북미 및 국내 고양이에서의 자생적 감염은 매우 드문 편이나, 확진 시 개에 준하여 Fenbendazole(50 mg/kg, PO, 3일) 투여를 고려하거나 임상 증상에 따른 대증치료를 병행함.</li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/1/18/Whipworm_egg.JPG",
      magnification: "400x (High Power)",
      description: "특징적인 럭비공 모양의 충란. 양 끝에 투명한 극성 플러그(Polar plugs)가 있음."
    }
  },
  {
    ko: "구충 (십이지장충)",
    en: "Hookworms",
    sci: "Ancylostoma caninum / Uncinaria stenocephala",
    dog: {
      site: "소장 점막 부착 및 흡혈 (Small Intestine)",
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 5~10 mg/kg, PO, 단회 투여. 성충만 사멸하므로 이행 자충 사멸을 위해 <b>2주 간격으로 최소 2~3회 반복 투여</b>.</li>
          <li><b>Fenbendazole:</b> 50 mg/kg, PO, q24h 간격으로 3일 연속 투여.</li>
          <li><b>다약제 내성(MDR) 확인:</b> 치료 <b>10~14일 후 분변 충란수 재검사</b>. 감소율이 낮으면(일반적으로 &lt;95%) 내성 의심. 미국에서는 개에 허가된 모든 계열 구충제에 대한 내성이 보고되었으며 그레이하운드 등 경주견 출신에서 특히 흔함.</li>
          <li><b>내성 의심 시:</b> 3제 병용(Moxidectin/Imidacloprid 스팟온 + Febantel/Pyrantel/Praziquantel) 후 재검사. 그래도 실패하면 Emodepside(허가 외 사용, MDR1 변이견 주의) 고려 — 기생충 전문가 상담 권장.</li>
          <li><b>주의:</b> 유충 이동으로 인한 피부염 및 모유 이행 감염 주의. 자견의 경우 심각한 빈혈 유발 가능.</li>
        </ul>
      `
    },
    cat: {
      site: "소장 (Ancylostoma tubaeforme)",
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 20 mg/kg, PO, 단회 투여 후 2주 뒤 재투여.</li>
          <li><b>Emodepside/Praziquantel (스팟온):</b> 고양이 전용 탑시컬 제제로 효과적인 단회 구제 가능.</li>
          <li>고양이 구충은 인수공통감염증(cutaneous larva migrans)을 유발하므로 보호자 접촉 주의 필요.</li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/6/63/Canine_hookworm_egg_1.JPG",
      magnification: "100x (Scanning/Low Power)",
      description: "얇은 벽으로 둘러싸인 타원형 충란. 내부에는 할구(Blastomere)가 관찰됨."
    }
  },
  {
    ko: "회충",
    en: "Roundworms",
    sci: "Toxocara canis / Toxocara cati",
    dog: {
      site: "소장 관강 내 (Small Intestine)",
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 5~10 mg/kg, PO, 1회 투여. 장내 성충만 사멸시키므로 조직 내 이행 유충 성숙 주기를 고려하여 <b>2주 후 재투여 필수</b>.</li>
          <li><b>Fenbendazole:</b> 50 mg/kg, PO, q24h로 3일 연속 투여.</li>
          <li><b>강아지:</b> 생후 2주령부터 2주 간격으로 8주령까지 구충한 뒤 매달 예방제로 전환 (태반 및 모유 이행 차단). <b>어미도 같은 일정으로 함께 구충</b>.</li>
        </ul>
      `
    },
    cat: {
      site: "소장 (Small Intestine)",
      treatment: `
        <ul>
          <li><b>Pyrantel pamoate:</b> 20 mg/kg, PO, 1회 투여 후 2주 뒤 재구충.</li>
          <li><b>Milbemycin / Selamectin / Moxidectin / Emodepside:</b> 스팟온 복합제를 통해 자충 및 성충 동시 제어 가능.</li>
          <li><b>새끼 고양이:</b> 태반 이행은 없고 모유 감염이 주된 경로이므로 <b>3주령부터 2주 간격으로 9주령까지</b>(3·5·7·9주) 구충한 뒤 매달 예방제로 전환. <b>어미도 함께 구충</b>.</li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Toxocara_canis.JPG",
      magnification: "400x (High Power)",
      description: "두꺼운 벽과 거친 표면(Pitted shell)을 가진 원형의 충란."
    }
  },
  {
    ko: "조충 (촌충)",
    en: "Tapeworms",
    sci: "Dipylidium caninum / Taenia spp. / Echinococcus spp.",
    dog: {
      site: "소장 내부 착생 (Small Intestine)",
      treatment: `
        <ul>
          <li><b>Praziquantel (가장 효과적):</b> 5 mg/kg, PO 또는 IM/SC 단회 투여. Dipylidium·Taenia·Echinococcus 모두에 효과. 후속 감염 예방을 위해 2주 뒤 반복 가능.</li>
          <li><b>Fenbendazole:</b> Taenia에는 효과가 있으나 Dipylidium에는 효과 없음.</li>
          <li><b>Epsiprantel:</b> 5.5 mg/kg, PO, 단회 투여 — 미국 등 일부 국가에서 판매 중단.</li>
          <li><b>벼룩(Flea) 제어 필수:</b> <i>Dipylidium caninum</i>의 중간숙주가 벼룩이므로 외부기생충 구제를 함께 하지 않으면 재감염이 흔함.</li>
        </ul>
      `
    },
    cat: {
      site: "소장 내부 (Small Intestine)",
      treatment: `
        <ul>
          <li><b>Praziquantel:</b> 5 mg/kg, PO 또는 SC 단회 주사. 고양이 전용 복합 외용제(스팟온)에 포함된 Praziquantel 성분으로도 쉽게 구제 가능.</li>
          <li>개와 마찬가지로 주변 환경의 벼룩 및 중간숙주(쥐 등 소동물) 섭식 차단이 예방의 핵심.</li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/1/11/Dipyl_can_egg1.JPG",
      magnification: "400x (High Power)",
      description: "개조충(Dipylidium)의 특징적인 충란 주머니(Egg packet). 내부에 여러 개의 충란이 들어있음."
    }
  },
  {
    ko: "개선충 (옴진드기)",
    en: "Sarcoptic Mange (Scabies)",
    sci: "Sarcoptes scabiei var. canis",
    dog: {
      site: "피부 각질층 내 터널 형성 (심한 소양증, 팔꿈치/귀 끝)",
      treatment: `
        <ul>
          <li><b>Isoxazoline 계열 (Afoxolaner, Sarolaner, Fluralaner, Lotilaner):</b> 경구 허가 용량으로 투여 시 매우 높은 구제율. 매달 제형은 <b>1개월 간격 2회</b>, Fluralaner는 1회(12주 지속).</li>
          <li><b>Selamectin / Moxidectin (스팟온):</b> 허가 용법은 1개월 간격 2회. 2주 간격 2~3회 도포도 흔히 사용.</li>
          <li>피부 소파 검사에서 음성이 흔하므로, 임상적으로 의심되면 시험적 치료로 진단 가능.</li>
          <li>전염성이 매우 강하므로 동거견 동시 치료 및 환경 청소 필수. 인수공통 감염 유의. Ivermectin 사용 시 MDR1 변이견 주의.</li>
        </ul>
      `
    },
    cat: {
      site: "고양이 개선충(Notoedres cati) - 두부, 안면부 각질화",
      treatment: `
        <ul>
          <li><b>Selamectin / Moxidectin / Fluralaner 등 고양이 전용 제품:</b> 정량 도포 또는 투여. 2% 석회유황(lime sulfur) 약욕도 사용 가능.</li>
          <li>동거묘 동시 치료.</li>
          <li><span style="color:red;">⚠️ 절대 금기: 개 전용 개선충 스프레이나 퍼메트린 성분 제품을 고양이에게 적용 시 치명적인 신경독성 유발.</span></li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Canine_scabies_mite.JPG",
      magnification: "100x (Scanning/Low Power)",
      description: "개선충(Sarcoptes scabiei) 실물 현미경 사진. 원형의 몸체와 짧은 다리가 특징."
    }
  },
  {
    ko: "모낭충",
    en: "Demodicosis (Demodex)",
    sci: "Demodex canis / Demodex cati / Demodex gatoi",
    dog: {
      site: "모낭 및 피지선 (탈모, 면포, 2차 농피증)",
      treatment: `
        <ul>
          <li><b>진단:</b> 깊은 피부 소파(모세혈관 출혈 시까지 짜면서 긁기), 모발 검사(trichogram), 테이프 압착 검사.</li>
          <li><b>국소형 어린 개:</b> 대부분 저절로 회복되므로 살진드기제 없이 경과 관찰 가능.</li>
          <li><b>1차 치료 (WAVD 2020): Isoxazoline 계열</b> — Afoxolaner·Sarolaner·Lotilaner 매달, Fluralaner 12주 간격, 허가 용량으로 투여.</li>
          <li><b>대안:</b> Moxidectin/Imidacloprid 스팟온(주 1회~매달), Milbemycin oxime 1~2 mg/kg PO q24h, Ivermectin 0.3~0.6 mg/kg PO q24h(저용량부터 증량, <b>MDR1 변이견 금기</b>), Amitraz 약욕.</li>
          <li><b>치료 종료:</b> 1개월 간격 피부 소파 검사가 <b>2회 연속 음성</b>일 때까지 지속.</li>
          <li><b>성견 발병:</b> 쿠싱, 갑상선기능저하증, 종양, 면역억제제 등 기저 질환 확인. 글루코코르티코이드 사용 금지. 2차 농피증 동시 치료. 발정·임신이 악화 요인이므로 전신형 암컷은 중성화 권장.</li>
        </ul>
      `
    },
    cat: {
      site: "D. cati: 모낭 (기저 질환과 연관) / D. gatoi: 각질층 (전염성, 소양감 심함)",
      treatment: `
        <ul>
          <li><b>D. cati:</b> FIV·FeLV, 당뇨, 종양, 면역억제 등 기저 질환 검사가 중요.</li>
          <li><b>D. gatoi:</b> 전염성이 있으므로 <b>동거묘 모두 치료</b>. 피부 소파 검사에서 잘 안 보여 시험적 치료로 진단하기도 함.</li>
          <li><b>치료:</b> Isoxazoline 계열(Fluralaner 스팟온, Sarolaner/Selamectin, Lotilaner) 투여 보고가 늘고 있음. 2% 석회유황 약욕 주 1~2회 4~6주, Moxidectin/Imidacloprid 스팟온 주 1회도 사용.</li>
          <li><span style="color:red;">⚠️ Amitraz는 고양이에서 독성 위험이 있어 권장되지 않음.</span></li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Haarbalgmilbe.jpg",
      magnification: "광학 현미경 (Light Microscopy)",
      description: "모낭충(Demodex) 현미경 사진. 길쭉한 시가 모양의 몸체와 앞쪽에 모인 짧은 다리 4쌍이 특징."
    }
  },
  {
    ko: "벼룩",
    en: "Fleas",
    sci: "Ctenocephalides felis / Ctenocephalides canis",
    dog: {
      site: "피부 표면 흡혈 (벼룩 알레르기 피부염, 요천추부·꼬리 기부 소양감)",
      treatment: `
        <ul>
          <li><b>성충 구제:</b> Isoxazoline 계열(Afoxolaner, Fluralaner, Sarolaner, Lotilaner), Spinosad, Selamectin, Imidacloprid 등 허가 제품.</li>
          <li><b>신속 구제:</b> Nitenpyram 경구 투여 시 수 시간 내 성충 사멸(약효 약 24시간).</li>
          <li><b>환경 관리:</b> 집 안 성충은 전체 개체군의 일부(약 5%)에 불과함. 진공청소, 침구 세탁, 곤충성장조절제(Pyriproxyfen, Methoprene) 사용.</li>
          <li><b>기간:</b> 번데기 단계는 약제에 내성이 있으므로 <b>동거 동물 모두 최소 3개월</b> 이상 지속 치료 후 연중 예방.</li>
          <li><b>매개 질환:</b> 개조충(Dipylidium), Bartonella, 헤모플라스마 전파. 벼룩 알레르기 피부염은 철저한 구제가 치료의 핵심.</li>
        </ul>
      `
    },
    cat: {
      site: "피부 표면 흡혈 (속립성 피부염, 과도한 그루밍, 어린 고양이 빈혈)",
      treatment: `
        <ul>
          <li><b>고양이 허가 제품:</b> Fluralaner 스팟온, Selamectin, Selamectin/Sarolaner, Lotilaner 경구, Spinosad, Imidacloprid, Nitenpyram.</li>
          <li><b>환경 관리 및 기간:</b> 개와 동일하게 동거 동물 모두 최소 3개월 이상 치료하고 환경 관리 병행.</li>
          <li><b>매개 질환:</b> Bartonella henselae(묘소병), Mycoplasma haemofelis(헤모플라스마), 개조충.</li>
          <li><span style="color:red;">⚠️ 절대 금기: 개 전용 퍼메트린 제품을 고양이에게 사용하거나, 퍼메트린을 바른 개와 밀접 접촉시키지 말 것.</span></li>
        </ul>
      `
    }
  },
  {
    ko: "심장사상충",
    en: "Heartworm",
    sci: "Dirofilaria immitis",
    dog: {
      site: "폐동맥 및 우심실 (중증 시 우심방·후대정맥 — 대정맥 증후군)",
      treatment: `
        <ul>
          <li><b>AHS 권장 프로토콜 (2024):</b>
            <br/>· <b>0일:</b> 항원 검사 양성 확인(미세사상충 검사 병행), 운동 제한 시작. 증상 시 Prednisone 감량 투여.
            <br/>· <b>1~28일:</b> Doxycycline 10 mg/kg PO q12h 4주 (Wolbachia 제거) + Macrocyclic lactone 예방제 시작.
            <br/>· <b>60일:</b> Melarsomine 2.5 mg/kg 깊은 근육주사(요추 근육) 1회.
            <br/>· <b>90·91일:</b> Melarsomine 2.5 mg/kg IM, 24시간 간격 2회.
            <br/>· <b>마지막 주사 후 6~8주</b> 엄격한 운동 제한 유지.</li>
          <li><b>미세사상충 양성:</b> 첫 예방제 투여 전 항히스타민·글루코코르티코이드 전처치하고 투여 후 수 시간 관찰.</li>
          <li><b>치료 후 확인:</b> 마지막 Melarsomine 투여 9개월 후 항원 재검사.</li>
          <li><b>비비소제 방법(slow-kill):</b> Macrocyclic lactone + Doxycycline 장기 투여는 성충 제거가 느리고 폐 손상이 진행되므로 표준이 아님. Melarsomine 사용이 불가능할 때만 고려.</li>
          <li><b>대정맥 증후군:</b> 경정맥 접근 외과적 충체 적출이 응급 치료.</li>
          <li><b>예방:</b> 연중 매달 예방제와 매년 항원 검사.</li>
        </ul>
      `
    },
    cat: {
      site: "폐동맥 (소수 충체로도 심장사상충 관련 호흡기 질환(HARD), 급사 가능)",
      treatment: `
        <ul>
          <li><b>진단:</b> 항체·항원 검사 병행, 흉부 방사선, 심초음파. 고양이는 항원 검사 위음성이 흔함.</li>
          <li><b>성충 구제제 없음:</b> <span style="color:red;">⚠️ Melarsomine은 고양이에게 독성이 있어 사용 금지.</span></li>
          <li><b>대증 치료:</b> 호흡기 증상이나 방사선 이상 시 Prednisolone 1~2 mg/kg q24h에서 시작해 수 주에 걸쳐 감량. 급성 위기 시 산소, 기관지확장제, 수액 등 응급 처치.</li>
          <li><b>예방:</b> 실내묘 포함 연중 매달 예방(Selamectin, Moxidectin, Milbemycin, Eprinomectin 등).</li>
          <li>외과적 충체 제거는 위험이 높아 숙련된 기관에서만 시행.</li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/d/df/Microfilaria.jpg",
      magnification: "400x (High Power)",
      description: "심장사상충(Dirofilaria immitis) 미세사상충. 혈액 도말 또는 Knott 검사에서 관찰되며, 곧은 꼬리와 가늘어지는 머리가 특징."
    }
  },
  {
    ko: "귀진드기",
    en: "Ear Mites",
    sci: "Otodectes cynotis",
    dog: {
      site: "외이도 안쪽 및 이도 피부 표면 (흑갈색 귀지 발생)",
      treatment: `
        <ul>
          <li><b>외용 스팟온 제제:</b> Selamectin 또는 Moxidectin/Imidacloprid를 1달 간격으로 1~2회 도포.</li>
          <li><b>경구용 Isoxazoline 제제:</b> Sarolaner, Afoxolaner, Fluralaner, Lotilaner 등 보통 1회 투여로 신속히 사멸.</li>
          <li>치료 전 외이도 내 검은 귀지를 귀 세정제로 부드럽게 세정하면 회복이 빨라짐.</li>
          <li>전염성이 있으므로 동거 동물(개·고양이 모두) 동시 치료.</li>
        </ul>
      `
    },
    cat: {
      site: "외이도 내 감염 (고양이 다두 사육 가구 빈발)",
      treatment: `
        <ul>
          <li><b>고양이 허가 스팟온:</b> Selamectin, Selamectin/Sarolaner, Fluralaner/Moxidectin, Moxidectin/Imidacloprid — 대부분 1회 도포로 효과적.</li>
          <li><b>허가된 점이제:</b> Ivermectin 또는 Milbemycin 점이제도 사용 가능. 이도 점적 전 <b>고막 손상 여부를 먼저 확인</b>(고막 파열 시 이독성·전정 증상 위험).</li>
          <li>동거 동물 모두 동시 치료.</li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Otodectes_cynotis.jpg",
      magnification: "100x (Scanning/Low Power)",
      description: "귀지로 가득 찬 이도에서 발견되는 귀진드기. 다리가 길고 활동성이 좋음."
    }
  },
  {
    ko: "참진드기 (살인진드기 / 매개 질병)",
    en: "Ixodid Ticks",
    sci: "Haemaphysalis, Ixodes, Rhipicephalus spp.",
    dog: {
      site: "피부 부착 흡혈 및 혈액 내 매개체(바베시아, 아나플라즈마, SFTS 바이러스) 전파",
      treatment: `
        <ul>
          <li><b>정기 구제 (Isoxazoline 계열 경구제):</b> 흡혈 시작 후 수 시간 내 사멸시켜 병원체 이행을 차단함.</li>
          <li><b>매개 질병(Ehrlichia, Anaplasma, Lyme병) 발생 시:</b> Doxycycline 10 mg/kg, PO, q24h(또는 5 mg/kg, q12h) 간격으로 <b>28일간(4주) 연속</b> 투여.</li>
          <li><b>Babesia gibsoni(바베시아) 감염 시:</b> Atovaquone 13.3 mg/kg PO q8h(<b>기름진 음식과 함께</b> 투여해야 흡수됨) + Azithromycin 10 mg/kg PO q24h 복합 10일 프로토콜. 국내·일본에서 Atovaquone 내성 변이(cytochrome b M121I)가 보고되어 재발 시 내성 검사 고려.</li>
          <li><b>SFTS(중증열성혈소판감소증후군):</b> 작은소참진드기가 매개. 개는 고양이보다 경증인 경우가 많으나 감염 가능. 발열·혈소판 감소·백혈구 감소 시 의심하고, 특이 치료가 없어 대증 치료.</li>
        </ul>
      `
    },
    cat: {
      site: "피부 부착 흡혈 및 매개 감염 (SFTS, 사이토준 등)",
      treatment: `
        <ul>
          <li><b>고양이 허가 외부기생충제:</b> Fluralaner 스팟온, Selamectin/Sarolaner, Lotilaner 등 정기 투여.</li>
          <li><b>SFTS:</b> 국내·일본에서 고양이 치명률이 높고(약 60%), <b>감염 고양이에서 수의사·보호자로 전파된 사례</b>가 보고됨. 발열·기력저하·황달·혈소판 감소 시 의심하고 장갑·가운·마스크·보안경을 착용해 진료. 특이 치료가 없어 대증 치료.</li>
          <li><b>Cytauxzoon felis (주로 미국):</b> Atovaquone 15 mg/kg PO q8h + Azithromycin 10 mg/kg PO q24h 10일.</li>
          <li><b>세균성 매개 질환(Anaplasma 등):</b> Doxycycline 10 mg/kg, PO, q24h로 28일 투여.</li>
          <li><span style="color:red;">⚠️ 중요: 고양이 정제·캡슐 투여 직후 식도염/식도협착 방지를 위해 물 6 mL 이상 또는 소량의 음식을 급여할 것.</span></li>
        </ul>
      `
    },
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Haemaphysalis_longicornis_1.jpg",
      magnification: "육안 / Macro",
      description: "작은소참진드기(Haemaphysalis longicornis) 성충. 국내에서 바베시아와 SFTS를 매개하는 주요 진드기."
    }
  }
];
