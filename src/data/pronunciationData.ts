import { PronunciationQuestion } from "../types";

export const pronunciationQuestions: PronunciationQuestion[] = [
  {
    id: "pr_1",
    word: "Wednesday",
    options: ["WENZ-day", "WED-nes-day", "WEN-des-day", "WED-nez-day"],
    correct: "WENZ-day",
    breakdown: "WENZ - day (2 syllables)",
    tip: "The 'd' is completely silent! Pronounce it as 'WENZ-day'.",
    difficulty: "Easy"
  },
  {
    id: "pr_2",
    word: "Colonel",
    options: ["KER-nel", "CO-lo-nel", "COL-nel", "CO-ro-nel"],
    correct: "KER-nel",
    breakdown: "KER - nel (2 syllables)",
    tip: "Though spelled with an 'l', it sounds identical to 'kernel'!",
    difficulty: "Medium"
  },
  {
    id: "pr_3",
    word: "Subtle",
    options: ["SUT-el", "SUB-tle", "SUB-el", "SUT-tle"],
    correct: "SUT-el",
    breakdown: "SUT - el (2 syllables)",
    tip: "The letter 'b' is silent. Rhymes with 'shuttle'!",
    difficulty: "Easy"
  },
  {
    id: "pr_4",
    word: "Comfortable",
    options: ["KUMFT-er-bul", "KOM-for-ta-ble", "KUM-for-ta-ble", "KUMF-tor-ble"],
    correct: "KUMFT-er-bul",
    breakdown: "KUMFT - er - bul (3 syllables in natural speech)",
    tip: "In fast natural speech, native speakers compress it to 3 syllables ('cumf-ter-ble').",
    difficulty: "Easy"
  },
  {
    id: "pr_5",
    word: "Choir",
    options: ["KWY-er", "CHO-er", "CHOY-er", "KWEE-er"],
    correct: "KWY-er",
    breakdown: "KWY - er (2 syllables)",
    tip: "Starts with a 'kw' sound and rhymes with 'wire'!",
    difficulty: "Medium"
  },
  {
    id: "pr_6",
    word: "Recipe",
    options: ["RES-i-pee", "re-SEEP", "REC-ipe", "re-SIP-ee"],
    correct: "RES-i-pee",
    breakdown: "RES - i - pee (3 syllables)",
    tip: "The final 'e' is not silent! It is pronounced like 'ee'.",
    difficulty: "Easy"
  },
  {
    id: "pr_7",
    word: "Mischievous",
    options: ["MIS-chi-vus", "mis-CHEE-vi-us", "mis-CHEE-vus", "MIS-chee-vi-ous"],
    correct: "MIS-chi-vus",
    breakdown: "MIS - chi - vus (3 syllables)",
    tip: "It only has 3 syllables! Do not add an extra 'i' at the end.",
    difficulty: "Hard"
  },
  {
    id: "pr_8",
    word: "Debrot / Debris",
    options: ["duh-BREE", "DEB-riss", "DAY-briss", "DEB-ree"],
    correct: "duh-BREE",
    breakdown: "duh - BREE (2 syllables)",
    tip: "The final 's' is silent because of its French origin.",
    difficulty: "Medium"
  },
  {
    id: "pr_9",
    word: "Gauze / Gauge",
    options: ["GAYJ", "GOWJ", "GAHJ", "GAW-gee"],
    correct: "GAYJ",
    breakdown: "GAYJ (1 syllable)",
    tip: "Pronounced with a long 'a' sound (rhymes with 'cage').",
    difficulty: "Medium"
  },
  {
    id: "pr_10",
    word: "Salmon",
    options: ["SAM-un", "SAL-mon", "SAM-mon", "SAHL-mun"],
    correct: "SAM-un",
    breakdown: "SAM - un (2 syllables)",
    tip: "The 'l' is completely silent!",
    difficulty: "Easy"
  },
  {
    id: "pr_11",
    word: "Epitome",
    options: ["eh-PIT-uh-mee", "EH-pi-tohm", "e-pi-TOME", "EH-pit-oh-mee"],
    correct: "eh-PIT-uh-mee",
    breakdown: "eh - PIT - uh - mee (4 syllables)",
    tip: "Accent on the second syllable, and pronounce the final 'e' as 'mee'.",
    difficulty: "Hard"
  },
  {
    id: "pr_12",
    word: "Hyperbole",
    options: ["hy-PER-buh-lee", "HY-per-bowl", "hy-per-BOWL", "HY-per-buh-lee"],
    correct: "hy-PER-buh-lee",
    breakdown: "hy - PER - buh - lee (4 syllables)",
    tip: "Does NOT rhyme with 'super bowl'! It ends in 'buh-lee'.",
    difficulty: "Hard"
  },
  {
    id: "pr_13",
    word: "Island",
    options: ["EYE-lund", "EYE-sland", "IZ-land", "ICE-land"],
    correct: "EYE-lund",
    breakdown: "EYE - lund (2 syllables)",
    tip: "The 's' is silent in 'island'.",
    difficulty: "Easy"
  },
  {
    id: "pr_14",
    word: "Cache",
    options: ["KASH", "ka-SHAY", "KATCH", "KA-shee"],
    correct: "KASH",
    breakdown: "KASH (1 syllable)",
    tip: "Pronounced exactly like the money word 'cash'.",
    difficulty: "Medium"
  },
  {
    id: "pr_15",
    word: "Genre",
    options: ["ZHAHN-ruh", "JIN-er", "ZHON-ray", "GEN-ree"],
    correct: "ZHAHN-ruh",
    breakdown: "ZHAHN - ruh (2 syllables)",
    tip: "French origin: starts with a soft 'zh' sound (like vision).",
    difficulty: "Medium"
  },
  {
    id: "pr_16",
    word: "Bury",
    options: ["BER-ee", "BYOO-ree", "BUR-ree", "BUH-ree"],
    correct: "BER-ee",
    breakdown: "BER - ee (2 syllables)",
    tip: "Pronounced identically to the fruit 'berry'!",
    difficulty: "Easy"
  },
  {
    id: "pr_17",
    word: "Suite",
    options: ["SWEET", "SOOT", "SOO-it", "SWAYT"],
    correct: "SWEET",
    breakdown: "SWEET (1 syllable)",
    tip: "A hotel suite is pronounced identically to candy 'sweet'!",
    difficulty: "Easy"
  },
  {
    id: "pr_18",
    word: "Hierarchy",
    options: ["HY-er-ar-kee", "HEER-ar-kee", "hy-AR-kee", "HY-ra-kee"],
    correct: "HY-er-ar-kee",
    breakdown: "HY - er - ar - kee (4 syllables)",
    tip: "Starts with 'higher' + 'archy'.",
    difficulty: "Medium"
  },
  {
    id: "pr_19",
    word: "Facade",
    options: ["fuh-SAHD", "fuh-KAYD", "FAK-ade", "FAH-kayd"],
    correct: "fuh-SAHD",
    breakdown: "fuh - SAHD (2 syllables)",
    tip: "The 'c' sounds like an 's' (fuh-sahd).",
    difficulty: "Hard"
  },
  {
    id: "pr_20",
    word: "Almond",
    options: ["AH-mund", "AL-mund", "AHL-mond", "ALL-mund"],
    correct: "AH-mund",
    breakdown: "AH - mund (2 syllables)",
    tip: "The 'l' is often silent or very soft (ah-mund).",
    difficulty: "Easy"
  },
  {
    id: "pr_21",
    word: "Quinoa",
    options: ["KEEN-wah", "kwi-NO-uh", "KEE-no-ah", "KWIN-o-ah"],
    correct: "KEEN-wah",
    breakdown: "KEEN - wah (2 syllables)",
    tip: "Pronounced 'KEEN-wah' from Spanish/Quechua origin.",
    difficulty: "Medium"
  },
  {
    id: "pr_22",
    word: "Sovereign",
    options: ["SOV-rin", "SOV-er-ain", "SUH-ver-igne", "SO-ver-ing"],
    correct: "SOV-rin",
    breakdown: "SOV - rin (2 syllables)",
    tip: "The 'g' is silent and '-eign' sounds like 'rin'.",
    difficulty: "Hard"
  },
  {
    id: "pr_23",
    word: "Gauge",
    options: ["GAYJ", "GOWJ", "GAHJ", "GARG"],
    correct: "GAYJ",
    breakdown: "GAYJ (1 syllable)",
    tip: "Rhymes with 'page' and 'cage'.",
    difficulty: "Easy"
  },
  {
    id: "pr_24",
    word: "Pronunciation",
    options: ["pro-nun-see-AY-shun", "pro-noun-see-AY-shun", "pro-nun-SHAY-shun", "pro-NOUN-sha-tion"],
    correct: "pro-nun-see-AY-shun",
    breakdown: "pro - nun - see - AY - shun (5 syllables)",
    tip: "Notice it says 'nun', NOT 'noun'!",
    difficulty: "Medium"
  },
  {
    id: "pr_25",
    word: "Acupuncture",
    options: ["AK-yoo-pungk-cher", "ah-CUP-unk-ture", "ak-yoo-PUNK-tyoor", "AK-unk-ture"],
    correct: "AK-yoo-pungk-cher",
    breakdown: "AK - yoo - pungk - cher (4 syllables)",
    tip: "Stress on the first syllable 'AK'.",
    difficulty: "Hard"
  },
  {
    id: "pr_26",
    word: "Anemone",
    options: ["uh-NEM-uh-nee", "AN-uh-mohn", "an-uh-MOHN-ee", "uh-NEE-mohn"],
    correct: "uh-NEM-uh-nee",
    breakdown: "uh - NEM - uh - nee (4 syllables)",
    tip: "Say 'uh-NEM-uh-nee' like a sea anemone.",
    difficulty: "Hard"
  },
  {
    id: "pr_27",
    word: "Archipelago",
    options: ["ar-kuh-PEL-uh-goh", "ar-chi-puh-LA-goh", "ar-chi-PEL-uh-goh", "ARK-i-pel-ago"],
    correct: "ar-kuh-PEL-uh-goh",
    breakdown: "ar - kuh - PEL - uh - goh (5 syllables)",
    tip: "'ch' is pronounced as a hard 'k' sound.",
    difficulty: "Hard"
  },
  {
    id: "pr_28",
    word: "Asthma",
    options: ["AZ-muh", "ASTH-muh", "AS-thuh-muh", "AHTH-muh"],
    correct: "AZ-muh",
    breakdown: "AZ - muh (2 syllables)",
    tip: "The 'th' is completely silent!",
    difficulty: "Medium"
  },
  {
    id: "pr_29",
    word: "Bouquet",
    options: ["boh-KAY", "BOH-kwet", "boo-KET", "BOW-kay"],
    correct: "boh-KAY",
    breakdown: "boh - KAY (2 syllables)",
    tip: "French origin ending in silent 't' sounding like 'kay'.",
    difficulty: "Easy"
  },
  {
    id: "pr_30",
    word: "Bourgeois",
    options: ["boor-ZHWAH", "BOOR-joyz", "boor-GEOYS", "BOO-zhwah"],
    correct: "boor-ZHWAH",
    breakdown: "boor - ZHWAH (2 syllables)",
    tip: "French origin with 'zh' and 'wah' sound at the end.",
    difficulty: "Hard"
  },
  {
    id: "pr_31",
    word: "Chauvinism",
    options: ["SHOH-vuh-niz-um", "CHOH-vuh-niz-um", "CHAW-vin-is-um", "shoh-VIN-is-um"],
    correct: "SHOH-vuh-niz-um",
    breakdown: "SHOH - vuh - niz - um (4 syllables)",
    tip: "Starts with a 'sh' sound like shoe.",
    difficulty: "Hard"
  },
  {
    id: "pr_32",
    word: "Coup",
    options: ["KOO", "KOOP", "KOW", "KOO-pay"],
    correct: "KOO",
    breakdown: "KOO (1 syllable)",
    tip: "The 'p' is silent. Pronounced 'koo'.",
    difficulty: "Easy"
  },
  {
    id: "pr_33",
    word: "Draught / Draft",
    options: ["DRAFT", "DROWT", "DRAYT", "DRAFT-i"],
    correct: "DRAFT",
    breakdown: "DRAFT (1 syllable)",
    tip: "Draught (British spelling for current of air or beer) is pronounced 'draft'.",
    difficulty: "Medium"
  },
  {
    id: "pr_34",
    word: "Entrepreneur",
    options: ["ahn-truh-pruh-NUR", "en-tree-PREE-nur", "ON-truh-prun-er", "en-truh-PRUH-noor"],
    correct: "ahn-truh-pruh-NUR",
    breakdown: "ahn - truh - pruh - NUR (4 syllables)",
    tip: "French origin with stress on the last syllable 'NUR'.",
    difficulty: "Medium"
  },
  {
    id: "pr_35",
    word: "Faux pas",
    options: ["foh-PAH", "fawks-PASS", "FOX-pass", "FOH-pass"],
    correct: "foh-PAH",
    breakdown: "foh - PAH (2 syllables)",
    tip: "Both 'x' and 's' are silent!",
    difficulty: "Medium"
  },
  {
    id: "pr_36",
    word: "Gauge",
    options: ["GAYJ", "GOWJ", "GAHJ", "GARG"],
    correct: "GAYJ",
    breakdown: "GAYJ",
    tip: "Rhymes with page.",
    difficulty: "Easy"
  },
  {
    id: "pr_37",
    word: "Heir",
    options: ["AIR", "HAIR", "HEER", "AY-er"],
    correct: "AIR",
    breakdown: "AIR (1 syllable)",
    tip: "The 'h' is silent! Sounds identical to 'air'.",
    difficulty: "Easy"
  },
  {
    id: "pr_38",
    word: "Indict",
    options: ["in-DYTE", "in-DIKT", "IN-dite", "IN-dikt"],
    correct: "in-DYTE",
    breakdown: "in - DYTE (2 syllables)",
    tip: "The 'c' is silent! Rhymes with 'night' and 'kite'.",
    difficulty: "Hard"
  },
  {
    id: "pr_39",
    word: "Jeopardy",
    options: ["JEP-er-dee", "jee-O-par-dee", "JOP-er-dee", "JAY-par-dee"],
    correct: "JEP-er-dee",
    breakdown: "JEP - er - dee (3 syllables)",
    tip: "The 'o' is silent in speech.",
    difficulty: "Easy"
  },
  {
    id: "pr_40",
    word: "Lingerie",
    options: ["lahn-zhuh-RAY", "LIN-ger-ee", "lin-GREE", "LON-ger-ay"],
    correct: "lahn-zhuh-RAY",
    breakdown: "lahn - zhuh - RAY (3 syllables)",
    tip: "French origin pronounced 'lahn-zhuh-RAY'.",
    difficulty: "Medium"
  },
  {
    id: "pr_41",
    word: "Memoir",
    options: ["MEM-wahr", "MEM-oyr", "me-MOHR", "MAY-mwar"],
    correct: "MEM-wahr",
    breakdown: "MEM - wahr (2 syllables)",
    tip: "Ends with a 'wahr' sound.",
    difficulty: "Medium"
  },
  {
    id: "pr_42",
    word: "Niche",
    options: ["NEESH", "NITCH", "NEEK", "NISH"],
    correct: "NEESH",
    breakdown: "NEESH (1 syllable)",
    tip: "'NEESH' (standard French origin pronunciation).",
    difficulty: "Easy"
  },
  {
    id: "pr_43",
    word: "Onomatopoeia",
    options: ["on-uh-mat-uh-PEE-uh", "o-no-ma-TO-pee-a", "on-uh-mat-O-pee-uh", "ON-o-ma-tee-puh"],
    correct: "on-uh-mat-uh-PEE-uh",
    breakdown: "on - uh - mat - uh - PEE - uh (6 syllables)",
    tip: "Accent on PEE!",
    difficulty: "Hard"
  },
  {
    id: "pr_44",
    word: "Pharaoh",
    options: ["FAIR-oh", "FAH-ra-oh", "FAY-ro", "FAR-oh"],
    correct: "FAIR-oh",
    breakdown: "FAIR - oh (2 syllables)",
    tip: "Pronounced like 'fair' + 'oh'.",
    difficulty: "Medium"
  },
  {
    id: "pr_45",
    word: "Plumber",
    options: ["PLUM-er", "PLUM-ber", "PLOM-er", "PLUM-burr"],
    correct: "PLUM-er",
    breakdown: "PLUM - er (2 syllables)",
    tip: "The 'b' is silent!",
    difficulty: "Easy"
  },
  {
    id: "pr_46",
    word: "Pterodactyl",
    options: ["ter-uh-DAK-til", "p-ter-o-DAK-til", "PTER-uh-dak-til", "TER-o-dack-tyl"],
    correct: "ter-uh-DAK-til",
    breakdown: "ter - uh - DAK - til (4 syllables)",
    tip: "The initial 'p' is silent!",
    difficulty: "Hard"
  },
  {
    id: "pr_47",
    word: "Raspberry",
    options: ["RAZ-ber-ee", "RAS-p-ber-ee", "RAS-ber-ee", "RAHZ-p-ber-ee"],
    correct: "RAZ-ber-ee",
    breakdown: "RAZ - ber - ee (3 syllables)",
    tip: "The 'p' is silent!",
    difficulty: "Easy"
  },
  {
    id: "pr_48",
    word: "Rendezvous",
    options: ["RAHN-day-voo", "REN-dez-voos", "REN-dez-vow", "RON-dez-voo"],
    correct: "RAHN-day-voo",
    breakdown: "RAHN - day - voo (3 syllables)",
    tip: "Both 'z' and 's' are silent!",
    difficulty: "Hard"
  },
  {
    id: "pr_49",
    word: "Schedule",
    options: ["SKED-yool", "SHED-yool", "SKED-jul", "SHED-jool"],
    correct: "SKED-yool",
    breakdown: "SKED - yool (US standard) / SHED-yool (UK standard)",
    tip: "In US English, start with 'sked'.",
    difficulty: "Easy"
  },
  {
    id: "pr_50",
    word: "Seize",
    options: ["SEEZ", "SAYZ", "SAY-zee", "SEE-zi"],
    correct: "SEEZ",
    breakdown: "SEEZ (1 syllable)",
    tip: "Rhymes with freeze and cheese.",
    difficulty: "Easy"
  },
  {
    id: "pr_51",
    word: "Sovereign",
    options: ["SOV-rin", "SOV-er-ain", "SUH-ver-igne", "SO-ver-ing"],
    correct: "SOV-rin",
    breakdown: "SOV - rin",
    tip: "Silent g.",
    difficulty: "Medium"
  },
  {
    id: "pr_52",
    word: "Subtle",
    options: ["SUT-el", "SUB-tle", "SUB-el", "SUT-tle"],
    correct: "SUT-el",
    breakdown: "SUT - el",
    tip: "Silent b.",
    difficulty: "Easy"
  },
  {
    id: "pr_53",
    word: "Tomb",
    options: ["TOOM", "TOM", "TOM-b", "TOWM"],
    correct: "TOOM",
    breakdown: "TOOM (1 syllable)",
    tip: "Silent b, rhymes with room and boom.",
    difficulty: "Easy"
  },
  {
    id: "pr_54",
    word: "Valet",
    options: ["val-AY", "VAL-it", "VAL-ay", "val-ET"],
    correct: "val-AY",
    breakdown: "val - AY (2 syllables)",
    tip: "French origin with silent 't' at the end.",
    difficulty: "Medium"
  },
  {
    id: "pr_55",
    word: "Vehicle",
    options: ["VEE-ih-kul", "vee-HIK-ul", "VAY-hi-kul", "VEE-hi-kul"],
    correct: "VEE-ih-kul",
    breakdown: "VEE - ih - kul (3 syllables)",
    tip: "The 'h' is silent in standard pronunciation.",
    difficulty: "Medium"
  },
  {
    id: "pr_56",
    word: "Yacht",
    options: ["YOT", "YATCH", "YAKHT", "YAH-chet"],
    correct: "YOT",
    breakdown: "YOT (1 syllable)",
    tip: "Rhymes with 'hot' and 'not'.",
    difficulty: "Easy"
  },
  {
    id: "pr_57",
    word: "Albeit",
    options: ["awl-BEE-it", "AL-beet", "awl-BAY-it", "al-BEET"],
    correct: "awl-BEE-it",
    breakdown: "awl - BEE - it (3 syllables)",
    tip: "Means 'although it be'.",
    difficulty: "Hard"
  },
  {
    id: "pr_58",
    word: "Barbiturate",
    options: ["bar-BIT-yoo-rit", "bar-bi-TOO-rate", "BAR-bi-tyoo-rayt", "bar-BIT-chuh-rayt"],
    correct: "bar-BIT-yoo-rit",
    breakdown: "bar - BIT - yoo - rit",
    tip: "Accent on second syllable.",
    difficulty: "Hard"
  },
  {
    id: "pr_59",
    word: "Ghoulish",
    options: ["GOO-lish", "GOW-lish", "GHOO-lish", "GOH-lish"],
    correct: "GOO-lish",
    breakdown: "GOO - lish",
    tip: "'h' is silent.",
    difficulty: "Easy"
  },
  {
    id: "pr_60",
    word: "Worcestershire",
    options: ["WOOS-ter-sher", "WOR-ces-ter-shire", "WOO-ses-ter-sheer", "WORST-er-shire"],
    correct: "WOOS-ter-sher",
    breakdown: "WOOS - ter - sher (3 syllables)",
    tip: "Famous difficult word! Just say 'WOOS-ter-sher'.",
    difficulty: "Hard"
  },
  {
    id: "pr_61",
    word: "Xylophone",
    options: ["ZY-luh-fohn", "EX-y-lo-phone", "ZIL-oh-fohn", "KZY-lo-phone"],
    correct: "ZY-luh-fohn",
    breakdown: "ZY - luh - fohn",
    tip: "X sounds like z at the start.",
    difficulty: "Easy"
  },
  {
    id: "pr_62",
    word: "Zucchini",
    options: ["zoo-KEE-nee", "zoo-CHEE-nee", "ZOO-chi-ni", "ZOO-ki-ni"],
    correct: "zoo-KEE-nee",
    breakdown: "zoo - KEE - nee",
    tip: "'cch' sounds like 'k'.",
    difficulty: "Easy"
  },
  {
    id: "pr_63",
    word: "Bistro",
    options: ["BEE-stroh", "BIS-troh", "BY-stroh", "BEIS-troh"],
    correct: "BEE-stroh",
    breakdown: "BEE - stroh",
    tip: "French origin 'bee-stroh'.",
    difficulty: "Medium"
  },
  {
    id: "pr_64",
    word: "Cacophony",
    options: ["kuh-KAH-fuh-nee", "KA-co-fo-nee", "ka-co-PHO-ny", "KAK-uh-foh-nee"],
    correct: "kuh-KAH-fuh-nee",
    breakdown: "kuh - KAH - fuh - nee",
    tip: "Accent on second syllable KAH.",
    difficulty: "Hard"
  },
  {
    id: "pr_65",
    word: "Dictator",
    options: ["DIK-tay-ter", "dik-TAY-tor", "dik-TAH-tor", "DIK-tuh-ter"],
    correct: "DIK-tay-ter",
    breakdown: "DIK - tay - ter",
    tip: "Accent on DIK.",
    difficulty: "Easy"
  },
  {
    id: "pr_66",
    word: "Exacerbate",
    options: ["ig-ZAS-er-bayt", "ex-A-ker-bayt", "ex-ak-ER-bayt", "EX-a-ser-bayt"],
    correct: "ig-ZAS-er-bayt",
    breakdown: "ig - ZAS - er - bayt",
    tip: "'x' sounds like 'gz'.",
    difficulty: "Hard"
  },
  {
    id: "pr_67",
    word: "Foliage",
    options: ["FOH-lee-ij", "FOIL-ij", "foh-LI-ahge", "FOH-lay-age"],
    correct: "FOH-lee-ij",
    breakdown: "FOH - lee - ij (3 syllables)",
    tip: "Say FOH-lee-ij, not foil-age.",
    difficulty: "Medium"
  },
  {
    id: "pr_68",
    word: "Gargantuan",
    options: ["gar-GAN-choo-un", "gar-gan-TOO-an", "GAR-gan-choo-an", "GAR-gan-tyoo-an"],
    correct: "gar-GAN-choo-un",
    breakdown: "gar - GAN - choo - un",
    tip: "Accent on GAN.",
    difficulty: "Medium"
  },
  {
    id: "pr_69",
    word: "Homage",
    options: ["HOM-ij", "oh-MAHJ", "HOM-ahj", "HAHM-ahge"],
    correct: "HOM-ij",
    breakdown: "HOM - ij (or oh-MAHJ)",
    tip: "Standard English is HOM-ij.",
    difficulty: "Medium"
  },
  {
    id: "pr_70",
    word: "Ineffable",
    options: ["in-EF-uh-bul", "in-ee-FAY-bul", "IN-ef-uh-bul", "in-EF-ay-bul"],
    correct: "in-EF-uh-bul",
    breakdown: "in - EF - uh - bul",
    tip: "Accent on EF.",
    difficulty: "Hard"
  },
  {
    id: "pr_71",
    word: "Juxtapose",
    options: ["JUK-stuh-pohz", "jux-TA-pohz", "JUK-stuh-poh-see", "jux-tah-POH-zee"],
    correct: "JUK-stuh-pohz",
    breakdown: "JUK - stuh - pohz",
    tip: "Accent on JUK.",
    difficulty: "Medium"
  },
  {
    id: "pr_72",
    word: "Kaleidoscope",
    options: ["kuh-LY-duh-skohp", "kuh-LAY-duh-skohp", "KA-ly-do-skohp", "KAY-lee-do-skohp"],
    correct: "kuh-LY-duh-skohp",
    breakdown: "kuh - LY - duh - skohp",
    tip: "'ei' sounds like 'eye'.",
    difficulty: "Medium"
  },
  {
    id: "pr_73",
    word: "Labyrinth",
    options: ["LAB-uh-rinth", "luh-BYR-inth", "LAB-y-rinth", "lab-uh-RINTH"],
    correct: "LAB-uh-rinth",
    breakdown: "LAB - uh - rinth",
    tip: "Accent on LAB.",
    difficulty: "Easy"
  },
  {
    id: "pr_74",
    word: "Magnanimous",
    options: ["mag-NAN-uh-mus", "MAG-na-ni-mus", "mag-na-NI-mous", "mag-NAH-ni-mus"],
    correct: "mag-NAN-uh-mus",
    breakdown: "mag - NAN - uh - mus",
    tip: "Accent on NAN.",
    difficulty: "Hard"
  },
  {
    id: "pr_75",
    word: "Nefarious",
    options: ["nuh-FAIR-ee-us", "ne-FA-ri-ous", "NEF-uh-ree-us", "ne-FAR-ee-us"],
    correct: "nuh-FAIR-ee-us",
    breakdown: "nuh - FAIR - ee - us",
    tip: "Accent on FAIR.",
    difficulty: "Medium"
  }
];
