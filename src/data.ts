import {
  WordFixerQuestion,
  SentenceSurgeonQuestion,
  WordBuilderQuestion,
  MixMatchQuestion,
  ErrorHunterQuestion,
  PronunciationQuestion,
  WordMasterQuestion,
  Badge
} from "./types";

// GAME 1: Word Fixer (Spelling) - 22 questions
export const wordFixerQuestions: WordFixerQuestion[] = [
  {
    misspelled: "libary",
    correct: "library",
    hint: "l",
    explanation: "Library comes from Latin 'liber' (book). Remember: libRary has an 'R' before 'ary'!"
  },
  {
    misspelled: "accomodate",
    correct: "accommodate",
    hint: "a",
    explanation: "Remember: double 'c' and double 'm' - accommodate can accommodate both!"
  },
  {
    misspelled: "febuary",
    correct: "february",
    hint: "f",
    explanation: "Remember the extra 'r' - it is pronounced Feb-ru-ary!"
  },
  {
    misspelled: "seperate",
    correct: "separate",
    hint: "s",
    explanation: "There is 'a rat' inside sep-a-rat-e. Don't write 'seperate'!"
  },
  {
    misspelled: "definately",
    correct: "definitely",
    hint: "d",
    explanation: "Definitely comes from 'definite' which has 'finite' in the middle. Remember: de-finite-ly."
  },
  {
    misspelled: "embarass",
    correct: "embarrass",
    hint: "e",
    explanation: "Double 'r' and double 's' - it's twice as embarrassing to forget them!"
  },
  {
    misspelled: "goverment",
    correct: "government",
    hint: "g",
    explanation: "Government is the body that governs. Remember the 'n': govern-ment!"
  },
  {
    misspelled: "untill",
    correct: "until",
    hint: "u",
    explanation: "While 'till' has two 'l's, 'until' only has one 'l' at the end."
  },
  {
    misspelled: "neccessary",
    correct: "necessary",
    hint: "n",
    explanation: "Remember: One Collar, Two Sleeves - one 'c', two 's'!"
  },
  {
    misspelled: "recommand",
    correct: "recommend",
    hint: "r",
    explanation: "Think of 're-commend' (to commend again). It is spelled with double 'm' and 'e'!"
  },
  {
    misspelled: "commitee",
    correct: "committee",
    hint: "c",
    explanation: "A committee is so cooperative it has double 'm', double 't', and double 'e'!"
  },
  {
    misspelled: "tommorow",
    correct: "tomorrow",
    hint: "t",
    explanation: "Remember: 'to' + 'morrow' (morning). One 'm', double 'r'!"
  },
  {
    misspelled: "calender",
    correct: "calendar",
    hint: "c",
    explanation: "Calendar ends with 'ar', not 'er'. Think of a calendar tracking 'a' day!"
  },
  {
    misspelled: "coleague",
    correct: "colleague",
    hint: "c",
    explanation: "Spelled with double 'l' and ends in 'league'. Think of leagues of colleagues!"
  },
  {
    misspelled: "recieve",
    correct: "receive",
    hint: "r",
    explanation: "Remember the classic rule: 'I' before 'E' except after 'C'!"
  },
  {
    misspelled: "acheive",
    correct: "achieve",
    hint: "a",
    explanation: "No 'c' directly before the vowel here, so standard 'I' before 'E' applies!"
  },
  {
    misspelled: "wierd",
    correct: "weird",
    hint: "w",
    explanation: "Weird is indeed a weird word - it breaks the 'I' before 'E' rule!"
  },
  {
    misspelled: "ocured",
    correct: "occurred",
    hint: "o",
    explanation: "Double 'c' and double 'r' in the past tense of occur!"
  },
  {
    misspelled: "buisness",
    correct: "business",
    hint: "b",
    explanation: "Business is the state of being busy. Think: busi-ness!"
  },
  {
    misspelled: "succesful",
    correct: "successful",
    hint: "s",
    explanation: "Success-ful. Double 'c', double 's', but only one 'l' at the end of the suffix '-ful'!"
  },
  {
    misspelled: "foriegn",
    correct: "foreign",
    hint: "f",
    explanation: "Foreign does not follow the 'I' before 'E' rule. Spelled f-o-r-e-i-g-n."
  },
  {
    misspelled: "independant",
    correct: "independent",
    hint: "i",
    explanation: "All the vowels in the latter part are 'e' - ind-e-p-e-n-d-e-n-t!"
  }
];

// GAME 2: Sentence Surgeon (Grammar) - 22 questions
export const sentenceSurgeonQuestions: SentenceSurgeonQuestion[] = [
  {
    incorrect: "She go to school yesterday.",
    correct: "She went to school yesterday.",
    rule: "Simple Past Tense",
    explanation: "'Yesterday' is a finished past time marker. Use the simple past irregular verb form 'went' instead of the present 'go/goes'."
  },
  {
    incorrect: "Me and him are friends.",
    correct: "He and I are friends.",
    rule: "Subject Pronouns",
    explanation: "Use subject pronouns 'he' and 'I' as the subject of the verb 'are', and always place yourself ('I') last out of politeness."
  },
  {
    incorrect: "Every students like the teacher.",
    correct: "Every student likes the teacher.",
    rule: "Subject-Verb Agreement with 'Every'",
    explanation: "'Every' is followed by a singular noun ('student') and a singular verb ('likes')."
  },
  {
    incorrect: "I have seen her last week.",
    correct: "I saw her last week.",
    rule: "Simple Past vs. Present Perfect",
    explanation: "When a specific past time ('last week') is stated, use simple past ('saw'), not present perfect ('have seen')."
  },
  {
    incorrect: "He don't have no money.",
    correct: "He doesn't have any money.",
    rule: "Double Negatives",
    explanation: "Avoid double negatives ('don't' + 'no'). Use the third-person singular 'doesn't have' combined with 'any'."
  },
  {
    incorrect: "She is more taller than her sister.",
    correct: "She is taller than her sister.",
    rule: "Double Comparatives",
    explanation: "'Taller' is already a comparative adjective. Adding 'more' is redundant and incorrect."
  },
  {
    incorrect: "If I will study hard, I will pass.",
    correct: "If I study hard, I will pass.",
    rule: "First Conditional",
    explanation: "In conditional 'if' clauses referring to the future, use the simple present tense ('study'), not 'will study'."
  },
  {
    incorrect: "He speak English very good.",
    correct: "He speaks English very well.",
    rule: "Adverb vs. Adjective Usage",
    explanation: "Use the adverb 'well' to describe how he speaks (the verb), and add 's' to 'speaks' for third-person singular subject agreement."
  },
  {
    incorrect: "I look forward to meet you.",
    correct: "I look forward to meeting you.",
    rule: "Preposition Followed by Gerund",
    explanation: "The phrase 'look forward to' contains the preposition 'to', which must be followed by a gerund noun form ('meeting')."
  },
  {
    incorrect: "They are married since five years.",
    correct: "They have been married for five years.",
    rule: "Present Perfect with For/Since",
    explanation: "Use present perfect ('have been married') for ongoing states, and use 'for' to describe a duration of time ('five years')."
  },
  {
    incorrect: "She has less friends than me.",
    correct: "She has fewer friends than I do.",
    rule: "Countable vs. Uncountable Nouns",
    explanation: "Use 'fewer' for countable plural nouns ('friends') and 'less' for uncountable nouns ('water', 'money')."
  },
  {
    incorrect: "I lost the bus this morning.",
    correct: "I missed the bus this morning.",
    rule: "Verb Collocation",
    explanation: "We 'miss' scheduled public transit (bus, train, flight) when we arrive late. We 'lose' items we cannot locate."
  },
  {
    incorrect: "Where I can buy a ticket?",
    correct: "Where can I buy a ticket?",
    rule: "Question Word Order",
    explanation: "In direct questions in English, place the auxiliary/modal verb ('can') before the subject pronoun ('I')."
  },
  {
    incorrect: "He has 25 years old.",
    correct: "He is 25 years old.",
    rule: "Expressing Age",
    explanation: "In English, we express age using the verb 'to be' ('is/am/are') rather than 'to have' ('has/have')."
  },
  {
    incorrect: "You play soccer very well, isn't it?",
    correct: "You play soccer very well, don't you?",
    rule: "Question Tag Agreement",
    explanation: "The tag question must agree with the verb in the main clause. For 'you play' (present simple), use 'don't you?'."
  },
  {
    incorrect: "I am agree with your opinion.",
    correct: "I agree with your opinion.",
    rule: "Verb vs. Adjective",
    explanation: "'Agree' is already a verb. Adding 'am' before it is grammatically incorrect in the present simple tense."
  },
  {
    incorrect: "The house is enough big for us.",
    correct: "The house is big enough for us.",
    rule: "Adverb 'Enough' Placement",
    explanation: "The adverb 'enough' must be placed AFTER adjectives ('big enough'), not before them."
  },
  {
    incorrect: "She explained me the math problem.",
    correct: "She explained the math problem to me.",
    rule: "Indirect Object Structure",
    explanation: "The verb 'explain' requires the preposition 'to' before the recipient of the explanation ('explained to me')."
  },
  {
    incorrect: "I prefer tea than coffee.",
    correct: "I prefer tea to coffee.",
    rule: "Preference Preposition",
    explanation: "The verb 'prefer' takes the preposition 'to' when comparing two options, not 'than'."
  },
  {
    incorrect: "He has been living here since ten years.",
    correct: "He has been living here for ten years.",
    rule: "Duration vs. Point in Time",
    explanation: "Use 'for' with a duration of time ('ten years') and 'since' only with a specific starting point in time ('since 2015')."
  },
  {
    incorrect: "Although it was raining, but we went out.",
    correct: "Although it was raining, we went out.",
    rule: "Redundant Conjunctions",
    explanation: "Do not combine 'although' and 'but' in the same sentence; using both is redundant."
  },
  {
    incorrect: "Everybody have finished their work.",
    correct: "Everybody has finished their work.",
    rule: "Indefinite Pronouns Agreement",
    explanation: "Indefinite pronouns like 'everybody', 'everyone', and 'someone' are singular and take the singular verb 'has'."
  }
];

// GAME 3: Word Builder (Vocabulary) - 21 questions
export const wordBuilderQuestions: WordBuilderQuestion[] = [
  {
    sentence: "I need to ___ my homework before dinner.",
    options: ["do", "make", "have", "get"],
    correct: "do",
    explanation: "We always say 'do homework' (associated with tasks/work). 'Make' is for physical creations or production."
  },
  {
    sentence: "The weather was extremely cold, ___ we decided to stay indoors.",
    options: ["so", "but", "although", "because"],
    correct: "so",
    explanation: "'So' is a coordinating conjunction used to introduce a result or consequence of the previous action."
  },
  {
    sentence: "Could you please ___ me a favor and carry this box?",
    options: ["do", "make", "give", "lend"],
    correct: "do",
    explanation: "The correct English collocation is 'do a favor'. We don't say 'make a favor' or 'give a favor'."
  },
  {
    sentence: "She has been interested ___ studying foreign languages for years.",
    options: ["in", "on", "at", "about"],
    correct: "in",
    explanation: "The adjective 'interested' is always paired with the preposition 'in' when describing hobbies or topics of interest."
  },
  {
    sentence: "Due to heavy rain, they decided to ___ the football game until next week.",
    options: ["postpone", "cancel", "reject", "dismiss"],
    correct: "postpone",
    explanation: "'Postpone' means to delay an event to a later date. 'Cancel' means to call it off completely."
  },
  {
    sentence: "It is hard to tell the ___ between the twins.",
    options: ["difference", "different", "differ", "differently"],
    correct: "difference",
    explanation: "We need the noun form 'difference' after the article 'the'."
  },
  {
    sentence: "You must pay close ___ to the teacher's instructions.",
    options: ["attention", "regard", "notice", "care"],
    correct: "attention",
    explanation: "The correct collocation is 'pay attention'. We don't 'pay regard' or 'pay care' in this context."
  },
  {
    sentence: "I would like to ___ an appointment with Dr. Smith.",
    options: ["make", "do", "take", "schedule"],
    correct: "make",
    explanation: "We 'make an appointment' in English. It is a standard verb-noun collocation."
  },
  {
    sentence: "The manager decided to ___ the meeting until tomorrow morning.",
    options: ["put off", "put down", "put up", "put away"],
    correct: "put off",
    explanation: "The phrasal verb 'put off' means to delay or postpone something."
  },
  {
    sentence: "We finally arrived ___ our destination after a long journey.",
    options: ["at", "in", "to", "on"],
    correct: "at",
    explanation: "We 'arrive at' a specific place (a building, station, destination) and 'arrive in' a city or country."
  },
  {
    sentence: "She apologized ___ being late to the interview.",
    options: ["for", "to", "about", "by"],
    correct: "for",
    explanation: "We 'apologize to' a person, and 'apologize for' an action or mistake."
  },
  {
    sentence: "His argument is based ___ hard scientific evidence.",
    options: ["on", "at", "in", "with"],
    correct: "on",
    explanation: "The verb phrase is 'based on' when referring to facts, findings, or proof."
  },
  {
    sentence: "It's not easy to cope ___ the stress of a new job.",
    options: ["with", "by", "at", "to"],
    correct: "with",
    explanation: "'Cope with' is a phrasal verb meaning to deal successfully with a difficult situation."
  },
  {
    sentence: "The police are looking ___ the cause of the accident.",
    options: ["into", "after", "at", "for"],
    correct: "into",
    explanation: "'Look into' means to investigate or examine the facts of a situation."
  },
  {
    sentence: "I'm not accustomed ___ waking up so early in the morning.",
    options: ["to", "with", "for", "on"],
    correct: "to",
    explanation: "'Be accustomed to' is followed by a gerund or noun, meaning to be familiar with something."
  },
  {
    sentence: "He succeeded ___ passing the difficult driving test.",
    options: ["in", "on", "at", "to"],
    correct: "in",
    explanation: "The verb 'succeed' is paired with the preposition 'in' followed by a gerund."
  },
  {
    sentence: "They came ___ with a brilliant idea for the project.",
    options: ["up", "down", "along", "out"],
    correct: "up",
    explanation: "To 'come up with' is a phrasal verb meaning to produce or suggest an idea."
  },
  {
    sentence: "Can you please turn ___ the volume? I can't hear anything.",
    options: ["up", "on", "in", "down"],
    correct: "up",
    explanation: "To 'turn up' means to increase the volume, temperature, or intensity of something."
  },
  {
    sentence: "We have run ___ of milk, so I need to go to the grocery store.",
    options: ["out", "away", "down", "off"],
    correct: "out",
    explanation: "'Run out of' means to use up the supply of something completely."
  },
  {
    sentence: "He is very good ___ playing the piano.",
    options: ["at", "in", "on", "for"],
    correct: "at",
    explanation: "The adjective pattern is 'good at' an activity or skill."
  },
  {
    sentence: "I highly recommend taking ___ a new hobby like photography.",
    options: ["up", "on", "off", "in"],
    correct: "up",
    explanation: "'Take up' is a phrasal verb meaning to begin or start a new activity or hobby."
  }
];

// GAME 4: Mix & Match (Word Order) - 21 questions
export const mixMatchQuestions: MixMatchQuestion[] = [
  {
    scrambled: "go / I / to / school / every / day",
    correct: "I go to school every day.",
    explanation: "Subject (I) + Verb (go) + Prepositional Object (to school) + Time Adverbial (every day)."
  },
  {
    scrambled: "does / where / she / live / ?",
    correct: "Where does she live?",
    explanation: "Question Word (Where) + Auxiliary (does) + Subject (she) + Main Verb (live) + Question Mark."
  },
  {
    scrambled: "is / reading / she / a / book",
    correct: "She is reading a book.",
    explanation: "Subject (She) + Auxiliary (is) + Main Verb (reading) + Direct Object (a book)."
  },
  {
    scrambled: "dog / chased / cat / the / the",
    correct: "The dog chased the cat.",
    explanation: "Standard Subject-Verb-Object (SVO) order with articles ('The dog' + 'chased' + 'the cat')."
  },
  {
    scrambled: "will / they / tomorrow / arrive",
    correct: "They will arrive tomorrow.",
    explanation: "Subject (They) + Modal (will) + Base Verb (arrive) + Time adverb (tomorrow)."
  },
  {
    scrambled: "we / dinner / having / are / now",
    correct: "We are having dinner now.",
    explanation: "Subject (We) + Auxiliary (are) + Main Verb (having) + Direct Object (dinner) + Time (now)."
  },
  {
    scrambled: "like / you / do / apples / ?",
    correct: "Do you like apples?",
    explanation: "Auxiliary (Do) + Subject (you) + Verb (like) + Object (apples) + Question Mark."
  },
  {
    scrambled: "the / shone / brightly / sun",
    correct: "The sun shone brightly.",
    explanation: "Subject (The sun) + Intransitive Verb (shone) + Adverb (brightly)."
  },
  {
    scrambled: "always / he / on / arrives / time",
    correct: "He always arrives on time.",
    explanation: "Subject (He) + Adverb of Frequency (always) + Verb (arrives) + Prepositional Phrase (on time)."
  },
  {
    scrambled: "she / beautiful / song / sang / a",
    correct: "She sang a beautiful song.",
    explanation: "Subject (She) + Verb (sang) + Adjective-Noun Object Phrase (a beautiful song)."
  },
  {
    scrambled: "they / played / park / the / in / soccer",
    correct: "They played soccer in the park.",
    explanation: "Subject (They) + Verb (played) + Object (soccer) + Place Adverbial (in the park)."
  },
  {
    scrambled: "learning / English / very / is / fun",
    correct: "Learning English is very fun.",
    explanation: "Gerund Subject Phrase (Learning English) + Copular Verb (is) + Adverb-Adjective Phrase (very fun)."
  },
  {
    scrambled: "my / keys / did / see / you / ?",
    correct: "Did you see my keys?",
    explanation: "Auxiliary (Did) + Subject (you) + Verb (see) + Object (my keys) + Question Mark."
  },
  {
    scrambled: "the / is / on / cat / mat / the",
    correct: "The cat is on the mat.",
    explanation: "Subject (The cat) + Linking Verb (is) + Prepositional Phrase (on the mat)."
  },
  {
    scrambled: "water / cold / is / very / the",
    correct: "The water is very cold.",
    explanation: "Subject (The water) + Linking Verb (is) + Adverb-Adjective Complement (very cold)."
  },
  {
    scrambled: "we / movie / watched / a / last / night",
    correct: "We watched a movie last night.",
    explanation: "Subject (We) + Verb (watched) + Direct Object (a movie) + Time (last night)."
  },
  {
    scrambled: "could / me / help / please / you / ?",
    correct: "Could you please help me?",
    explanation: "Modal (Could) + Subject (you) + Adverb (please) + Verb (help) + Object (me) + Question Mark."
  },
  {
    scrambled: "has / she / two / dogs / friendly",
    correct: "She has two friendly dogs.",
    explanation: "Subject (She) + Verb (has) + Numeric-Adjective-Noun Phrase (two friendly dogs)."
  },
  {
    scrambled: "is / what / favorite / food / your / ?",
    correct: "What is your favorite food?",
    explanation: "Question Word (What) + Verb (is) + Subject Possessive Phrase (your favorite food) + Question Mark."
  },
  {
    scrambled: "open / the / window / please",
    correct: "Please open the window.",
    explanation: "Polite imperative adverb (Please) + Imperative Verb (open) + Direct Object (the window)."
  },
  {
    scrambled: "they / to / music / love / listen / to",
    correct: "They love to listen to music.",
    explanation: "Subject (They) + Verb (love) + Infinitive Phrase (to listen) + Prepositional Object (to music)."
  }
];

// GAME 5: Error Hunter (Error Detection) - 21 questions
export const errorHunterQuestions: ErrorHunterQuestion[] = [
  {
    sentence: "He don't like apples.",
    error: "don't",
    correct: "doesn't",
    explanation: "Third person singular subjects (he, she, it) must use the auxiliary 'doesn't' (does not) instead of 'don't'."
  },
  {
    sentence: "The children is playing outside.",
    error: "is",
    correct: "are",
    explanation: "'Children' is the plural of 'child'. It requires the plural verb 'are'."
  },
  {
    sentence: "She sings beautiful.",
    error: "beautiful",
    correct: "beautifully",
    explanation: "We must use the adverb 'beautifully' to describe how she sings (the verb), rather than the adjective 'beautiful'."
  },
  {
    sentence: "I am having two brothers.",
    error: "having",
    correct: "have",
    explanation: "'Have' is a stative verb when expressing possession. It shouldn't be used in the present continuous tense."
  },
  {
    sentence: "He is more taller than his dad.",
    error: "more",
    correct: "taller",
    explanation: "'Taller' is already the comparative form of 'tall'. Adding 'more' creates an incorrect double comparative."
  },
  {
    sentence: "I went to the library for buying books.",
    error: "for buying",
    correct: "to buy",
    explanation: "In English, we express purpose using the infinitive ('to buy') rather than 'for' + gerund."
  },
  {
    sentence: "There is many books on the table.",
    error: "is",
    correct: "are",
    explanation: "The plural subject 'books' requires the plural form of the existential verb 'are'."
  },
  {
    sentence: "She doesn't know nobody in this town.",
    error: "nobody",
    correct: "anybody",
    explanation: "This is a double negative mistake. Since 'doesn't' is already negative, we use 'anybody'."
  },
  {
    sentence: "I look forward to meet you next week.",
    error: "meet",
    correct: "meeting",
    explanation: "The phrase 'look forward to' requires a gerund form 'meeting' rather than the infinitive 'meet'."
  },
  {
    sentence: "He has been living here since five years.",
    error: "since",
    correct: "for",
    explanation: "We use 'for' to denote a duration of time ('five years'), whereas 'since' is for starting points."
  },
  {
    sentence: "They are married with each other.",
    error: "with",
    correct: "to",
    explanation: "In English, we say someone is married 'to' another person, not 'with' them."
  },
  {
    sentence: "She is very good in playing chess.",
    error: "in",
    correct: "at",
    explanation: "The preposition that pairs with 'good' to show skill proficiency is 'at'."
  },
  {
    sentence: "You should avoid to make mistakes.",
    error: "to make",
    correct: "making",
    explanation: "The verb 'avoid' must be followed by a gerund ('making'), not an infinitive."
  },
  {
    sentence: "The police is investigating the case.",
    error: "is",
    correct: "are",
    explanation: "'Police' is a collective noun that is grammatically plural in English and takes 'are'."
  },
  {
    sentence: "He went to school despite of the illness.",
    error: "despite of",
    correct: "despite",
    explanation: "Use 'despite' by itself without 'of', or use the alternative phrase 'in spite of'."
  },
  {
    sentence: "I am agree with your plan.",
    error: "am agree",
    correct: "agree",
    explanation: "'Agree' is a verb on its own. It does not need the auxiliary verb 'am' in simple present."
  },
  {
    sentence: "She is the most prettiest girl here.",
    error: "most",
    correct: "prettiest",
    explanation: "Prettiest is already superlative. Adding 'most' is redundant and incorrect."
  },
  {
    sentence: "If it rains, I would stay home.",
    error: "would",
    correct: "will",
    explanation: "This is a first conditional sentence. If the if-clause is simple present, the result clause takes 'will'."
  },
  {
    sentence: "The house is enough big for our family.",
    error: "enough big",
    correct: "big enough",
    explanation: "The word 'enough' must follow the adjective 'big' it modifies."
  },
  {
    sentence: "He explained me how to solve it.",
    error: "explained me",
    correct: "explained to me",
    explanation: "'Explain' cannot take an indirect human object directly; it needs 'to me'."
  },
  {
    sentence: "Neither the teacher nor the students was ready.",
    error: "was",
    correct: "were",
    explanation: "With 'neither... nor', the verb agrees with the closer subject, which is plural 'students' (were)."
  }
];

// GAME 6: Word Mispronunciation (Pronunciation) - 21 questions
export const pronunciationQuestions: PronunciationQuestion[] = [
  {
    word: "environment",
    options: ["en-vi-rom-ent", "en-vi-ron-ment", "en-vi-ran-ment", "en-vi-ron-mant"],
    correct: "en-vi-ron-ment",
    breakdown: "en-vi-ron-ment (4 syllables)",
    tip: "People often skip the 'n' in the third syllable. Remember: en-vi-RON-ment!"
  },
  {
    word: "recipe",
    options: ["rec-ipe (2 syllables)", "re-ci-pe (3 syllables)", "rec-i-pee (3 syllables)", "re-ci-pay (3 syllables)"],
    correct: "re-ci-pe (3 syllables)",
    breakdown: "re-ci-pe",
    tip: "It is pronounced 'REH-suh-pee'. Make sure to pronounce the final 'e' as a long 'ee'!"
  },
  {
    word: "comfortable",
    options: ["com-for-ta-ble (4 syllables)", "comf-ta-ble (3 syllables)", "com-for-ta-bell", "comf-ter-bull (3 syllables)"],
    correct: "comf-ta-ble (3 syllables)",
    breakdown: "comf-ta-ble",
    tip: "Native speakers usually skip the 'or'. It's pronounced 'KUMF-tuh-buhl' with just 3 syllables!"
  },
  {
    word: "subtle",
    options: ["sub-tle (voiced b)", "sut-tle (silent b)", "sub-tell", "sut-tell"],
    correct: "sut-tle (silent b)",
    breakdown: "sut-tle",
    tip: "The letter 'b' is completely silent. It sounds like 'SUT-uhl' (rhymes with scuttle)!"
  },
  {
    word: "choir",
    options: ["choy-er", "kwy-er", "co-ir", "choir-el"],
    correct: "kwy-er",
    breakdown: "kwy-er",
    tip: "Do not say 'choy-er'! It sounds exactly like 'quire' or 'enquire' (starts with a 'Kw' sound)!"
  },
  {
    word: "determine",
    options: ["de-ter-mine (rhymes with pine)", "de-ter-min (rhymes with fin)", "de-ter-meen", "det-er-mine"],
    correct: "de-ter-min (rhymes with fin)",
    breakdown: "de-ter-min",
    tip: "Pronounce it with a short 'i' at the end: 'duh-TUR-min'!"
  },
  {
    word: "debt",
    options: ["debt (voiced b)", "det (silent b)", "deb-it", "det-tee"],
    correct: "det (silent b)",
    breakdown: "det",
    tip: "The 'b' in debt is completely silent. It is pronounced exactly like 'det' (rhymes with bet)!"
  },
  {
    word: "chaos",
    options: ["cha-os (ch as in chair)", "kay-os", "chow-as", "kah-os"],
    correct: "kay-os",
    breakdown: "kay-os",
    tip: "The 'ch' is pronounced as a hard 'K' sound. Pronounced 'KAY-oss'!"
  },
  {
    word: "colonel",
    options: ["co-lo-nel (voiced l's)", "ker-nel", "col-o-neel", "col-nel"],
    correct: "ker-nel",
    breakdown: "ker-nel",
    tip: "Colonel sounds exactly like 'kernel' (the corn piece)! There is no 'l' sound at all."
  },
  {
    word: "receipt",
    options: ["re-seept (voiced p)", "re-seet (silent p)", "re-kept", "re-she-at"],
    correct: "re-seet (silent p)",
    breakdown: "re-seet",
    tip: "The 'p' is silent! Pronounce it as 'ri-SEET' (rhymes with sheet)."
  },
  {
    word: "asthma",
    options: ["as-th-ma (voiced th)", "az-ma (silent th)", "as-ta-ma", "ath-ma"],
    correct: "az-ma (silent th)",
    breakdown: "az-ma",
    tip: "The 'th' is generally silent or spoken as a 'z'. Pronounced 'AZ-muh'!"
  },
  {
    word: "salmon",
    options: ["sal-mon (voiced l)", "sam-un (silent l)", "sal-mun", "sam-on"],
    correct: "sam-un (silent l)",
    breakdown: "sam-un",
    tip: "The letter 'l' is completely silent. Pronounce it 'SAM-un' (rhymes with jam-in)!"
  },
  {
    word: "island",
    options: ["is-land (voiced s)", "eye-land (silent s)", "is-lahnd", "ees-land"],
    correct: "eye-land (silent s)",
    breakdown: "eye-land",
    tip: "The 's' is completely silent! It sounds like 'EYE-land'."
  },
  {
    word: "depot",
    options: ["de-pot (voiced t)", "dee-poh (silent t)", "deh-pot", "deep-ot"],
    correct: "dee-poh (silent t)",
    breakdown: "dee-poh",
    tip: "The 't' is silent! It comes from French and sounds like 'DEE-poh'."
  },
  {
    word: "mischievous",
    options: ["mis-chee-vee-us (4 syllables)", "mis-chi-vus (3 syllables)", "mis-cheev-us", "mis-chee-vus"],
    correct: "mis-chi-vus (3 syllables)",
    breakdown: "mis-chi-vus",
    tip: "It has only three syllables and is stressed on the first: 'MIS-chuh-vuhs'. No 'ee' in the middle!"
  },
  {
    word: "applicable",
    options: ["ap-pli-ca-ble (stress on first)", "ap-pli-cay-ble", "a-plik-uh-bul", "ap-plike-uh-bull"],
    correct: "ap-pli-ca-ble (stress on first)",
    breakdown: "ap-pli-ca-ble",
    tip: "In traditional English, the stress is on the first syllable: 'AP-lik-uh-buhl'!"
  },
  {
    word: "genre",
    options: ["jen-ray", "zhon-ruh", "gon-ner", "jen-er"],
    correct: "zhon-ruh",
    breakdown: "zhon-ruh",
    tip: "It has a soft French 'zh' sound (like the 's' in measure). Pronounced 'ZHON-ruh'!"
  },
  {
    word: "bologna",
    options: ["bo-log-na (voiced g)", "buh-lo-nee", "bo-lo-nah", "buh-log-nah"],
    correct: "buh-lo-nee",
    breakdown: "buh-lo-nee",
    tip: "In American English, the cold cut meat is pronounced 'buh-LOH-nee' (rhymes with pony)!"
  },
  {
    word: "doubt",
    options: ["dowbt (voiced b)", "dowt (silent b)", "dub-it", "doo-bt"],
    correct: "dowt (silent b)",
    breakdown: "dowt",
    tip: "The 'b' is completely silent! It rhymes with out."
  },
  {
    word: "sword",
    options: ["sword (voiced w)", "sord (silent w)", "saw-ward", "soo-ord"],
    correct: "sord (silent w)",
    breakdown: "sord",
    tip: "The 'w' is silent! It is pronounced exactly like 'sored' (rhymes with board)."
  },
  {
    word: "vehicle",
    options: ["ve-hi-cle (voiced h)", "vee-uh-kul", "veh-hee-cul", "ve-hick-ul"],
    correct: "vee-uh-kul",
    breakdown: "vee-uh-kul",
    tip: "The letter 'h' is silent in standard speech. Pronounced 'VEE-uh-kuhl'!"
  }
];

// GAME 8: Word Master (Deep Meaning) - 22 questions
export const wordMasterQuestions: WordMasterQuestion[] = [
  {
    word: "Enquirer",
    sentence: "The *enquirer* asked several detailed questions during the press conference.",
    options: ["Someone who asks questions", "A professional cook", "A medical doctor", "A map maker"],
    correct: "Someone who asks questions",
    wordFamily: "enquire (verb), enquiry (noun), enquirer (noun)",
    memory: "En-quirer is simple: one who 'enquires' (asks or requests information)."
  },
  {
    word: "Ephemeral",
    sentence: "Fame is often *ephemeral*, but true works of art live on forever.",
    options: ["Lasting a very short time", "Extremely famous", "Highly durable", "Full of energetic spirit"],
    correct: "Lasting a very short time",
    wordFamily: "ephemerally (adverb), ephemerality (noun)",
    memory: "Think of an 'e-mail' or a 'bubble' - here today and gone tomorrow!"
  },
  {
    word: "Loquacious",
    sentence: "The *loquacious* guide told us stories throughout our entire 3-hour trip.",
    options: ["Extremely talkative", "Very quiet and shy", "Highly talented", "Easily angered"],
    correct: "Extremely talkative",
    wordFamily: "loquacity (noun), loquaciously (adverb)",
    memory: "The root 'loqu-' means talk (like in eloquent, soliloquy, and colloquial)!"
  },
  {
    word: "Pernicious",
    sentence: "Fake news can have a *pernicious* influence on public trust.",
    options: ["Having a harmful or deadly effect", "Extremely beneficial", "Highly predictable", "Calm and peaceful"],
    correct: "Having a harmful or deadly effect",
    wordFamily: "perniciously (adverb), perniciousness (noun)",
    memory: "Pernicious is like 'poisonous' + 'vicious'!"
  },
  {
    word: "Assiduous",
    sentence: "She was *assiduous* in her research, double-checking every single footnote.",
    options: ["Showing great care and perseverance", "Careless and messy", "Always late to work", "Highly aggressive"],
    correct: "Showing great care and perseverance",
    wordFamily: "assiduously (adverb), assiduousness (noun), assiduity (noun)",
    memory: "Assiduous sounds like 'assist us' - diligent helpers are always assiduous!"
  },
  {
    word: "Capricious",
    sentence: "The weather in spring is incredibly *capricious*, shifting from sunny to snowy in minutes.",
    options: ["Given to sudden changes of mood or behavior", "Predictable and steady", "Extremely hot and dry", "Calm and peaceful"],
    correct: "Given to sudden changes of mood or behavior",
    wordFamily: "capriciously (adverb), capriciousness (noun), caprice (noun)",
    memory: "Capricious sounds like car-prices, which fluctuate wildly and suddenly!"
  },
  {
    word: "Alacrity",
    sentence: "The eager student accepted the challenge with *alacrity*, starting her research immediately.",
    options: ["Brisk and cheerful readiness", "Deep sadness and regret", "Hesitation and fear", "A state of confusion"],
    correct: "Brisk and cheerful readiness",
    wordFamily: "alacritous (adjective)",
    memory: "Think of 'e-lectricity' - full of high energy and rapid, positive action!"
  },
  {
    word: "Anachronism",
    sentence: "Seeing a character check an iPhone in a movie about the Middle Ages is a major *anachronism*.",
    options: ["A thing belonging to another time period", "A highly advanced computer system", "A spelling error", "A style of architecture"],
    correct: "A thing belonging to another time period",
    wordFamily: "anachronistic (adjective), anachronistically (adverb)",
    memory: "Ana- (against) + chronos (time) = out of its proper chronological order!"
  },
  {
    word: "Mellifluous",
    sentence: "The singer's *mellifluous* voice filled the theater, calming the entire audience.",
    options: ["Sweet or musical; pleasant to hear", "Harsh and screeching", "Very quiet and whispering", "Monotonous and boring"],
    correct: "Sweet or musical; pleasant to hear",
    wordFamily: "mellifluously (adverb), mellifluousness (noun)",
    memory: "Melli- (honey) + fluous (flowing) = flowing sweet like honey!"
  },
  {
    word: "Obfuscate",
    sentence: "Politicians sometimes use complex jargon to *obfuscate* the real issue.",
    options: ["Render obscure, unclear, or unintelligible", "Explain simply and clearly", "Analyze mathematically", "Postpone indefinitely"],
    correct: "Render obscure, unclear, or unintelligible",
    wordFamily: "obfuscation (noun), obfuscatory (adjective)",
    memory: "Ob-fusc-ate makes things 'fuzzy' or confused!"
  },
  {
    word: "Sycophant",
    sentence: "The billionaire is surrounded by *sycophants* who praise his every minor remark.",
    options: ["A flatterer who seeks personal advantage", "A brilliant scientific mind", "A severe critic or opponent", "A financial consultant"],
    correct: "A flatterer who seeks personal advantage",
    wordFamily: "sycophantic (adjective), sycophancy (noun)",
    memory: "Sycophant sounds like 'sicko-fan' - an obsessive, fake flatterer!"
  },
  {
    word: "Taciturn",
    sentence: "The old sailor was extremely *taciturn*, rarely speaking more than two words at a time.",
    options: ["Reserved or uncommunicative in speech", "Loud and boisterous", "Extremely wise and philosophical", "Fierce and aggressive"],
    correct: "Reserved or uncommunicative in speech",
    wordFamily: "taciturnity (noun), taciturnly (adverb)",
    memory: "Taciturn is related to 'tacit' (silent/unspoken) and 'taciturn' individuals are silent!"
  },
  {
    word: "Cacophony",
    sentence: "The junior school orchestra made a terrible *cacophony* as they tuned their instruments.",
    options: ["A harsh, discordant mixture of sounds", "A beautiful, harmonious symphony", "A state of complete silence", "A style of rapid speech"],
    correct: "A harsh, discordant mixture of sounds",
    wordFamily: "cacophonous (adjective)",
    memory: "Caco- (bad) + phony (sound) = bad, noisy sounds!"
  },
  {
    word: "Equivocal",
    sentence: "The witness gave an *equivocal* answer, leaving both lawyers highly confused.",
    options: ["Ambiguous; open to multiple interpretations", "Completely clear and direct", "Based on scientific facts", "Under oath of truth"],
    correct: "Ambiguous; open to multiple interpretations",
    wordFamily: "equivocate (verb), equivocation (noun)",
    memory: "Equi- (equal) + vocal (voice) = saying two equal but opposite things to avoid commitment!"
  },
  {
    word: "Garrulous",
    sentence: "The *garrulous* passenger kept talking about her cats for the entire flight.",
    options: ["Excessively talkative on trivial matters", "Deeply quiet and contemplative", "Extremely elegant in style", "Rude and bad-tempered"],
    correct: "Excessively talkative on trivial matters",
    wordFamily: "garrulousness (noun), garrulously (adverb)",
    memory: "Garrulous sounds like gurgling - constantly spilling out unnecessary chatter!"
  },
  {
    word: "Inchoate",
    sentence: "His business plan is still in an *inchoate* state, consisting of just raw notes.",
    options: ["Just begun; not fully formed or developed", "Extremely successful and wealthy", "Highly complicated", "Obsolete and outdated"],
    correct: "Just begun; not fully formed or developed",
    wordFamily: "inchoateness (noun)",
    memory: "Inchoate is like 'in-cubate' - just starting out and unfinished!"
  },
  {
    word: "Inimical",
    sentence: "Excessive stress is *inimical* to physical and mental well-being.",
    options: ["Tending to obstruct or harm; unfriendly", "Highly beneficial and healthy", "Extremely predictable", "Unimportant or minor"],
    correct: "Tending to obstruct or harm; unfriendly",
    wordFamily: "inimically (adverb)",
    memory: "Inimical looks like 'enemy' (inimicus in Latin)!"
  },
  {
    word: "Nefarious",
    sentence: "The villain cooked up a *nefarious* plot to take over the city's power grid.",
    options: ["Wicked, criminal, or highly villainous", "Brilliant and innovative", "Silly and comical", "Extremely secret"],
    correct: "Wicked, criminal, or highly villainous",
    wordFamily: "nefariously (adverb), nefariousness (noun)",
    memory: "Nefarious sounds like 'no-fair-ious' - doing wicked, unfair things!"
  },
  {
    word: "Obdurate",
    sentence: "The governor was *obdurate*, refusing to compromise even when facing a massive strike.",
    options: ["Stubbornly refusing to change one's mind", "Kind and easily persuaded", "Highly intelligent", "Extremely emotional"],
    correct: "Stubbornly refusing to change one's mind",
    wordFamily: "obdurately (adverb), obduracy (noun)",
    memory: "Think of durable + obstacle = stubbornly standing strong like an obstacle!"
  },
  {
    word: "Pugnacious",
    sentence: "The drunk patron became *pugnacious*, looking to start a fight with anyone near him.",
    options: ["Eager or quick to argue or fight", "Quiet and peaceful", "Generous and helpful", "Extremely polite"],
    correct: "Eager or quick to argue or fight",
    wordFamily: "pugnaciously (adverb), pugnacity (noun)",
    memory: "Pugnacious sounds like a pug dog - small, barking, and always ready to fight!"
  },
  {
    word: "Scurrilous",
    sentence: "The tabloid published a *scurrilous* article attacking the actor's integrity.",
    options: ["Making scandalous, abusive claims about someone", "Highly complimentary and praises", "Factual and well-documented", "Difficult to read or understand"],
    correct: "Making scandalous, abusive claims about someone",
    wordFamily: "scurrilously (adverb), scurrility (noun)",
    memory: "Scurrilous is like 'scurrying' around spreading dirty lies!"
  },
  {
    word: "Vociferous",
    sentence: "The citizens made a *vociferous* protest against the destruction of the historic park.",
    options: ["Clamorous; expressing feelings in a loud or forceful way", "Silent and respectful", "Sarcastic and humorous", "Ineffective and weak"],
    correct: "Clamorous; expressing feelings in a loud or forceful way",
    wordFamily: "vociferously (adverb), vociferousness (noun)",
    memory: "Voice + Ferous (carrying/making) = carrying a loud, expressive voice!"
  }
];

// Badge List
export const badgesList: Badge[] = [
  {
    id: "first_steps",
    title: "First Steps",
    description: "Completed your first game!",
    iconName: "Compass",
    requirement: "Complete any single game"
  },
  {
    id: "spelling_star",
    title: "Spelling Star",
    description: "Scored 80% or higher in Word Fixer!",
    iconName: "PenTool",
    requirement: "80% in Word Fixer"
  },
  {
    id: "grammar_guru",
    title: "Grammar Guru",
    description: "Scored 80% or higher in Sentence Surgeon!",
    iconName: "ShieldAlert",
    requirement: "80% in Sentence Surgeon"
  },
  {
    id: "vocabulary_victor",
    title: "Vocabulary Victor",
    description: "Scored 80% or higher in Word Builder!",
    iconName: "GraduationCap",
    requirement: "80% in Word Builder"
  },
  {
    id: "word_order_wizard",
    title: "Word Order Wizard",
    description: "Scored 80% or higher in Mix & Match!",
    iconName: "Sliders",
    requirement: "80% in Mix & Match"
  },
  {
    id: "error_hunter",
    title: "Error Hunter",
    description: "Scored 80% or higher in Error Hunter!",
    iconName: "Search",
    requirement: "80% in Error Hunter"
  },
  {
    id: "pronunciation_pro",
    title: "Pronunciation Pro",
    description: "Scored 80% or higher in Word Mispronunciation!",
    iconName: "Volume2",
    requirement: "80% in Word Mispronunciation"
  },
  {
    id: "word_storm_badge",
    title: "Storm Chaser",
    description: "Typed 20+ valid words in a single Word Storm!",
    iconName: "CloudLightning",
    requirement: "20+ words in Word Storm"
  },
  {
    id: "word_master_badge",
    title: "Word Master",
    description: "Scored 80% or higher in Word Master!",
    iconName: "BookOpen",
    requirement: "80% in Word Master"
  },
  {
    id: "streak_starter",
    title: "Streak Starter",
    description: "Achieved a 3-day learning streak!",
    iconName: "Flame",
    requirement: "3-day streak"
  },
  {
    id: "streak_pro",
    title: "Streak Pro",
    description: "Achieved a 7-day learning streak!",
    iconName: "Zap",
    requirement: "7-day streak"
  },
  {
    id: "streak_legend",
    title: "Streak Legend",
    description: "Achieved an amazing 30-day learning streak!",
    iconName: "Award",
    requirement: "30-day streak"
  },
  {
    id: "all_games_badge",
    title: "Apprentice Legend",
    description: "Completed all 8 English mini-games!",
    iconName: "Trophy",
    requirement: "Complete all 8 games"
  }
];

// Level Calculations
export function getLevelFromPoints(points: number): {
  level: number;
  title: string;
  minPoints: number;
  maxPoints: number;
  nextPointsNeeded: number;
  progress: number; // 0 to 100
} {
  const levels = [
    { level: 1, title: "Beginner", min: 0, max: 100 },
    { level: 2, title: "Learner", min: 101, max: 300 },
    { level: 3, title: "Apprentice", min: 301, max: 600 },
    { level: 4, title: "Intermediate", min: 601, max: 1000 },
    { level: 5, title: "Advanced", min: 1001, max: 1500 },
    { level: 6, title: "Pro", min: 1501, max: 2100 },
    { level: 7, title: "Expert", min: 2101, max: 2800 },
    { level: 8, title: "Master", min: 2801, max: 3600 },
    { level: 9, title: "Genius", min: 3601, max: 4500 },
    { level: 10, title: "Legend 🏆", min: 4501, max: 99999 }
  ];

  const currentLevel = levels.find((l) => points >= l.min && points <= l.max) || levels[levels.length - 1];
  const nextLevel = levels[currentLevel.level] || currentLevel;
  
  const span = currentLevel.max - currentLevel.min;
  const currentLevelEarned = points - currentLevel.min;
  const progress = span > 0 ? Math.min(Math.max((currentLevelEarned / span) * 100, 0), 100) : 100;
  
  return {
    level: currentLevel.level,
    title: currentLevel.title,
    minPoints: currentLevel.min,
    maxPoints: currentLevel.max,
    nextPointsNeeded: currentLevel.level < 10 ? nextLevel.min - points : 0,
    progress: Math.round(progress)
  };
}

// Point reward configurations per game
export const GAME_POINT_REWARDS: Record<string, number> = {
  "Word Fixer": 10,
  "Sentence Surgeon": 15,
  "Word Builder": 10,
  "Mix & Match": 15,
  "Error Hunter": 20,
  "Word Mispronunciation": 15,
  "Word Storm": 5, // Per correct word
  "Word Master": 20
};
