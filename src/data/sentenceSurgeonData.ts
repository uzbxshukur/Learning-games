import { SentenceSurgeonQuestion } from "../types";

export const sentenceSurgeonQuestions: SentenceSurgeonQuestion[] = [
  {
    id: "ss_1",
    incorrect: "She go to school yesterday.",
    correct: "She went to school yesterday.",
    rule: "Simple Past Tense",
    explanation: "'Yesterday' is a finished past time marker. Use the simple past irregular verb form 'went' instead of the present 'go/goes'.",
    difficulty: "Easy"
  },
  {
    id: "ss_2",
    incorrect: "Me and him are friends.",
    correct: "He and I are friends.",
    rule: "Subject Pronouns",
    explanation: "Use subject pronouns 'he' and 'I' as the subject of the verb 'are', and always place yourself ('I') last out of politeness.",
    difficulty: "Easy"
  },
  {
    id: "ss_3",
    incorrect: "Every students like the teacher.",
    correct: "Every student likes the teacher.",
    rule: "Subject-Verb Agreement with 'Every'",
    explanation: "'Every' is followed by a singular noun ('student') and a singular verb ('likes').",
    difficulty: "Easy"
  },
  {
    id: "ss_4",
    incorrect: "I have seen her last week.",
    correct: "I saw her last week.",
    rule: "Simple Past vs. Present Perfect",
    explanation: "When a specific past time ('last week') is stated, use simple past ('saw'), not present perfect ('have seen').",
    difficulty: "Medium"
  },
  {
    id: "ss_5",
    incorrect: "He don't have no money.",
    correct: "He doesn't have any money.",
    rule: "Double Negatives",
    explanation: "Avoid double negatives ('don't' + 'no'). Use the third-person singular 'doesn't have' combined with 'any'.",
    difficulty: "Easy"
  },
  {
    id: "ss_6",
    incorrect: "She is more taller than her sister.",
    correct: "She is taller than her sister.",
    rule: "Double Comparatives",
    explanation: "'Taller' is already a comparative adjective. Adding 'more' is redundant and incorrect.",
    difficulty: "Easy"
  },
  {
    id: "ss_7",
    incorrect: "If I will study hard, I will pass.",
    correct: "If I study hard, I will pass.",
    rule: "First Conditional",
    explanation: "In conditional 'if' clauses referring to the future, use the simple present tense ('study'), not 'will study'.",
    difficulty: "Medium"
  },
  {
    id: "ss_8",
    incorrect: "He speak English very good.",
    correct: "He speaks English very well.",
    rule: "Adverb vs. Adjective Usage",
    explanation: "Use the adverb 'well' to describe how he speaks (the verb), and add 's' to 'speaks' for third-person singular subject agreement.",
    difficulty: "Easy"
  },
  {
    id: "ss_9",
    incorrect: "I look forward to meet you.",
    correct: "I look forward to meeting you.",
    rule: "Preposition Followed by Gerund",
    explanation: "The phrase 'look forward to' contains the preposition 'to', which must be followed by a gerund noun form ('meeting').",
    difficulty: "Medium"
  },
  {
    id: "ss_10",
    incorrect: "They are married since five years.",
    correct: "They have been married for five years.",
    rule: "Present Perfect with For/Since",
    explanation: "Use present perfect ('have been married') for ongoing states, and use 'for' to describe a duration of time ('five years').",
    difficulty: "Medium"
  },
  {
    id: "ss_11",
    incorrect: "She has less friends than me.",
    correct: "She has fewer friends than I do.",
    rule: "Countable vs. Uncountable Nouns",
    explanation: "Use 'fewer' for countable plural nouns ('friends') and 'less' for uncountable nouns ('water', 'money').",
    difficulty: "Medium"
  },
  {
    id: "ss_12",
    incorrect: "I lost the bus this morning.",
    correct: "I missed the bus this morning.",
    rule: "Verb Collocation",
    explanation: "We 'miss' scheduled public transit (bus, train, flight) when we arrive late. We 'lose' items we cannot locate.",
    difficulty: "Easy"
  },
  {
    id: "ss_13",
    incorrect: "Where I can buy a ticket?",
    correct: "Where can I buy a ticket?",
    rule: "Question Word Order",
    explanation: "In direct questions in English, place the auxiliary/modal verb ('can') before the subject pronoun ('I').",
    difficulty: "Easy"
  },
  {
    id: "ss_14",
    incorrect: "He has 25 years old.",
    correct: "He is 25 years old.",
    rule: "Expressing Age",
    explanation: "In English, we express age using the verb 'to be' ('is/am/are') rather than 'to have' ('has/have').",
    difficulty: "Easy"
  },
  {
    id: "ss_15",
    incorrect: "You play soccer very well, isn't it?",
    correct: "You play soccer very well, don't you?",
    rule: "Question Tag Agreement",
    explanation: "The tag question must agree with the verb in the main clause. For 'you play' (present simple), use 'don't you?'.",
    difficulty: "Medium"
  },
  {
    id: "ss_16",
    incorrect: "I am agree with your opinion.",
    correct: "I agree with your opinion.",
    rule: "Verb vs. Adjective",
    explanation: "'Agree' is already a verb. Adding 'am' before it is grammatically incorrect in the present simple tense.",
    difficulty: "Easy"
  },
  {
    id: "ss_17",
    incorrect: "The house is enough big for us.",
    correct: "The house is big enough for us.",
    rule: "Adverb 'Enough' Placement",
    explanation: "The adverb 'enough' must be placed AFTER adjectives ('big enough'), not before them.",
    difficulty: "Easy"
  },
  {
    id: "ss_18",
    incorrect: "She explained me the math problem.",
    correct: "She explained the math problem to me.",
    rule: "Indirect Object Structure",
    explanation: "The verb 'explain' requires the preposition 'to' before the recipient of the explanation ('explained to me').",
    difficulty: "Medium"
  },
  {
    id: "ss_19",
    incorrect: "I prefer tea than coffee.",
    correct: "I prefer tea to coffee.",
    rule: "Preference Preposition",
    explanation: "The verb 'prefer' takes the preposition 'to' when comparing two options, not 'than'.",
    difficulty: "Easy"
  },
  {
    id: "ss_20",
    incorrect: "He has been living here since ten years.",
    correct: "He has been living here for ten years.",
    rule: "Duration vs. Point in Time",
    explanation: "Use 'for' with a duration of time ('ten years') and 'since' only with a specific starting point in time ('since 2015').",
    difficulty: "Medium"
  },
  {
    id: "ss_21",
    incorrect: "Although it was raining, but we went out.",
    correct: "Although it was raining, we went out.",
    rule: "Redundant Conjunctions",
    explanation: "Do not combine 'although' and 'but' in the same sentence; using both is redundant.",
    difficulty: "Medium"
  },
  {
    id: "ss_22",
    incorrect: "Everybody have finished their work.",
    correct: "Everybody has finished their work.",
    rule: "Indefinite Pronouns Agreement",
    explanation: "Indefinite pronouns like 'everybody', 'everyone', and 'someone' are singular and take the singular verb 'has'.",
    difficulty: "Medium"
  },
  {
    id: "ss_23",
    incorrect: "Neither the manager nor the employees was present.",
    correct: "Neither the manager nor the employees were present.",
    rule: "Proximity Rule with Neither/Nor",
    explanation: "When subjects are joined by 'neither... nor', the verb agrees with the subject closer to it ('employees' -> 'were').",
    difficulty: "Hard"
  },
  {
    id: "ss_24",
    incorrect: "Having finished the assignment, the TV was turned on.",
    correct: "Having finished the assignment, he turned on the TV.",
    rule: "Dangling Participle",
    explanation: "The modifier 'Having finished...' must clearly refer to the person performing the action ('he'), not 'the TV'.",
    difficulty: "Hard"
  },
  {
    id: "ss_25",
    incorrect: "I wish I was taller.",
    correct: "I wish I were taller.",
    rule: "Subjunctive Mood",
    explanation: "Unreal conditional or wishful statements take the subjunctive past form 'were' for all persons ('I wish I were').",
    difficulty: "Hard"
  },
  {
    id: "ss_26",
    incorrect: "Hardly had I left when it started raining.",
    correct: "Hardly had I left when it started raining.",
    rule: "Inversion after Negative Adverbials",
    explanation: "Sentences starting with 'Hardly' require inverted auxiliary verb order ('Hardly had I left').",
    difficulty: "Hard"
  },
  {
    id: "ss_27",
    incorrect: "He asked me where did I live.",
    correct: "He asked me where I lived.",
    rule: "Indirect Question Word Order",
    explanation: "Indirect questions do not use auxiliary question word order. Use standard subject + verb ('where I lived').",
    difficulty: "Medium"
  },
  {
    id: "ss_28",
    incorrect: "The news are very shocking today.",
    correct: "The news is very shocking today.",
    rule: "Uncountable Noun Agreement",
    explanation: "'News' is an uncountable singular noun despite ending in 's', and takes a singular verb ('is').",
    difficulty: "Easy"
  },
  {
    id: "ss_29",
    incorrect: "She suggested me to take a break.",
    correct: "She suggested that I take a break.",
    rule: "Subjunctive Structure after Suggest",
    explanation: "'Suggest' cannot take 'person + infinitive'. Use 'suggested that [subject] [verb]' or 'suggested taking'.",
    difficulty: "Hard"
  },
  {
    id: "ss_30",
    incorrect: "I am used to get up early.",
    correct: "I am used to getting up early.",
    rule: "Be Used To + Gerund",
    explanation: "'Be used to' (accustomed to) takes a gerund verb form ('getting'), whereas 'used to' (past habit) takes an infinitive.",
    difficulty: "Medium"
  },
  {
    id: "ss_31",
    incorrect: "If I would have known, I would have helped.",
    correct: "If I had known, I would have helped.",
    rule: "Third Conditional",
    explanation: "In the 'if' clause of a third conditional, use past perfect ('had known'), not 'would have known'.",
    difficulty: "Hard"
  },
  {
    id: "ss_32",
    incorrect: "One of my friend is coming over.",
    correct: "One of my friends is coming over.",
    rule: "One of + Plural Noun",
    explanation: "The phrase 'one of' must be followed by a plural noun ('friends') and a singular verb ('is').",
    difficulty: "Easy"
  },
  {
    id: "ss_33",
    incorrect: "He denied to steal the watch.",
    correct: "He denied stealing the watch.",
    rule: "Verb Patterns (Gerund vs Infinitive)",
    explanation: "The verb 'deny' is followed by a gerund ('stealing'), not an infinitive.",
    difficulty: "Medium"
  },
  {
    id: "ss_34",
    incorrect: "She works as a lawyer, isn't she?",
    correct: "She works as a lawyer, doesn't she?",
    rule: "Question Tag Agreement",
    explanation: "In present simple with main verbs like 'works', the tag uses 'doesn't she?' rather than 'isn't she?'.",
    difficulty: "Easy"
  },
  {
    id: "ss_35",
    incorrect: "There is few milk in the fridge.",
    correct: "There is little milk in the fridge.",
    rule: "Little vs Few with Uncountable Nouns",
    explanation: "Use 'little' for uncountable nouns ('milk') and 'few' for countable plural nouns ('apples').",
    difficulty: "Medium"
  },
  {
    id: "ss_36",
    incorrect: "He is senior than me at work.",
    correct: "He is senior to me at work.",
    rule: "Comparative Preposition with Senior/Junior",
    explanation: "Adjectives ending in '-ior' like senior, junior, superior, inferior take 'to' instead of 'than'.",
    difficulty: "Hard"
  },
  {
    id: "ss_37",
    incorrect: "Suppose if it rains, what will we do?",
    correct: "Suppose it rains, what will we do?",
    rule: "Redundant Supposing/If",
    explanation: "Do not combine 'suppose' and 'if' in the same clause; using both is grammatically redundant.",
    difficulty: "Medium"
  },
  {
    id: "ss_38",
    incorrect: "The scissor is on the table.",
    correct: "The scissors are on the table.",
    rule: "Plural-Only Nouns",
    explanation: "Nouns like scissors, trousers, glasses are always plural and take a plural verb ('are').",
    difficulty: "Easy"
  },
  {
    id: "ss_39",
    incorrect: "She insisted to pay for the dinner.",
    correct: "She insisted on paying for the dinner.",
    rule: "Preposition Pattern after Insist",
    explanation: "The verb 'insist' takes the preposition 'on' followed by a gerund ('insisted on paying').",
    difficulty: "Medium"
  },
  {
    id: "ss_40",
    incorrect: "He lacks of experience in management.",
    correct: "He lacks experience in management.",
    rule: "Transitive Verb Usage",
    explanation: "When 'lack' is used as a verb, it takes a direct object without the preposition 'of'.",
    difficulty: "Hard"
  },
  {
    id: "ss_41",
    incorrect: "I have a good news for you.",
    correct: "I have good news for you.",
    rule: "Articles with Uncountable Nouns",
    explanation: "'News' is uncountable and cannot take the indefinite article 'a'. Say 'a piece of news' or 'good news'.",
    difficulty: "Easy"
  },
  {
    id: "ss_42",
    incorrect: "The cattle is grazing in the meadow.",
    correct: "The cattle are grazing in the meadow.",
    rule: "Collective Plural Nouns",
    explanation: "'Cattle' is a plural collective noun that always takes a plural verb ('are').",
    difficulty: "Medium"
  },
  {
    id: "ss_43",
    incorrect: "He described about his trip to Rome.",
    correct: "He described his trip to Rome.",
    rule: "Redundant Prepositions",
    explanation: "The verb 'describe' takes a direct object directly without the preposition 'about'.",
    difficulty: "Easy"
  },
  {
    id: "ss_44",
    incorrect: "She resembles to her mother.",
    correct: "She resembles her mother.",
    rule: "Transitive Verbs without Preposition",
    explanation: "'Resemble' is a transitive verb that takes a direct object without 'to'.",
    difficulty: "Easy"
  },
  {
    id: "ss_45",
    incorrect: "Unless you don't try, you won't succeed.",
    correct: "Unless you try, you won't succeed.",
    rule: "Negative Meaning of Unless",
    explanation: "'Unless' already means 'if not'. Do not add an extra negative 'don't' inside the unless clause.",
    difficulty: "Medium"
  },
  {
    id: "ss_46",
    incorrect: "He was accused for cheating.",
    correct: "He was accused of cheating.",
    rule: "Preposition Agreement after Accuse",
    explanation: "The adjective/verb structure is 'accused of [something]', not 'accused for'.",
    difficulty: "Medium"
  },
  {
    id: "ss_47",
    incorrect: "I bought two dozens of eggs.",
    correct: "I bought two dozen eggs.",
    rule: "Numerical Quantifiers",
    explanation: "When preceded by a specific number (two, three), 'dozen' remains singular ('two dozen eggs').",
    difficulty: "Hard"
  },
  {
    id: "ss_48",
    incorrect: "She prevented me to go out.",
    correct: "She prevented me from going out.",
    rule: "Prevent + From + Gerund",
    explanation: "The structure is 'prevent [someone] from [doing something]'.",
    difficulty: "Medium"
  },
  {
    id: "ss_49",
    incorrect: "This house is belonging to my uncle.",
    correct: "This house belongs to my uncle.",
    rule: "Stative Verbs in Continuous Tense",
    explanation: "Stative verbs expressing ownership ('belong') are not used in continuous tenses.",
    difficulty: "Easy"
  },
  {
    id: "ss_50",
    incorrect: "Neither of the two candidates are qualified.",
    correct: "Neither of the two candidates is qualified.",
    rule: "Singular Agreement with Neither",
    explanation: "'Neither' as a pronoun referring to two items is grammatically singular and takes 'is'.",
    difficulty: "Hard"
  },
  {
    id: "ss_51",
    incorrect: "She is capable to do anything.",
    correct: "She is capable of doing anything.",
    rule: "Capable + Of + Gerund",
    explanation: "The adjective 'capable' pairs with 'of' followed by a gerund ('capable of doing').",
    difficulty: "Easy"
  },
  {
    id: "ss_52",
    incorrect: "He died from cancer last month.",
    correct: "He died of cancer last month.",
    rule: "Died Of vs Died From",
    explanation: "We say someone 'died of' a disease/illness (direct internal cause).",
    difficulty: "Hard"
  },
  {
    id: "ss_53",
    incorrect: "I am working here since five years.",
    correct: "I have been working here for five years.",
    rule: "Present Perfect Continuous with For",
    explanation: "Use present perfect continuous ('have been working') with 'for' to describe ongoing actions.",
    difficulty: "Medium"
  },
  {
    id: "ss_54",
    incorrect: "She made me to cry during the movie.",
    correct: "She made me cry during the movie.",
    rule: "Bare Infinitive after Make",
    explanation: "The causative verb 'make' takes a bare infinitive without 'to' ('made me cry').",
    difficulty: "Medium"
  },
  {
    id: "ss_55",
    incorrect: "It is time we go home.",
    correct: "It is time we went home.",
    rule: "Unreal Past Tense after 'It is time'",
    explanation: "The phrase 'It is time [subject]...' requires a past tense verb form ('went') to convey urgency.",
    difficulty: "Hard"
  },
  {
    id: "ss_56",
    incorrect: "Who did wrote this letter?",
    correct: "Who wrote this letter?",
    rule: "Subject Questions",
    explanation: "When 'who' is the subject of the question, do not use auxiliary 'did'. Use simple past verb directly ('wrote').",
    difficulty: "Easy"
  },
  {
    id: "ss_57",
    incorrect: "He works hardly every day.",
    correct: "He works hard every day.",
    rule: "Hard vs Hardly",
    explanation: "'Hard' means with great effort. 'Hardly' is a negative adverb meaning 'scarcely or almost not at all'.",
    difficulty: "Medium"
  },
  {
    id: "ss_58",
    incorrect: "The reason is because he was sick.",
    correct: "The reason is that he was sick.",
    rule: "Redundant Reason/Because",
    explanation: "Use 'The reason is that...' rather than 'The reason is because...'.",
    difficulty: "Hard"
  },
  {
    id: "ss_59",
    incorrect: "She reached at the station on time.",
    correct: "She reached the station on time.",
    rule: "Reach Direct Object",
    explanation: "The verb 'reach' takes a direct object without the preposition 'at' or 'to'.",
    difficulty: "Easy"
  },
  {
    id: "ss_60",
    incorrect: "He congratulates me for my victory.",
    correct: "He congratulates me on my victory.",
    rule: "Congratulate + On",
    explanation: "We congratulate someone 'on' an achievement, not 'for'.",
    difficulty: "Medium"
  },
  {
    id: "ss_61",
    incorrect: "Ten miles are a long distance to walk.",
    correct: "Ten miles is a long distance to walk.",
    rule: "Distances as Singular Units",
    explanation: "Measurements of distance, money, or time are treated as singular units ('Ten miles is...').",
    difficulty: "Medium"
  },
  {
    id: "ss_62",
    incorrect: "She is married with a doctor.",
    correct: "She is married to a doctor.",
    rule: "Married To",
    explanation: "In English, we say 'married to someone', never 'married with'.",
    difficulty: "Easy"
  },
  {
    id: "ss_63",
    incorrect: "You had better to stay inside.",
    correct: "You had better stay inside.",
    rule: "Had Better + Bare Infinitive",
    explanation: "The modal phrase 'had better' is followed by a bare infinitive without 'to' ('had better stay').",
    difficulty: "Hard"
  },
  {
    id: "ss_64",
    incorrect: "The teacher made us to write an essay.",
    correct: "The teacher made us write an essay.",
    rule: "Causative Verbs",
    explanation: "'Make' takes a object + bare infinitive ('made us write').",
    difficulty: "Easy"
  },
  {
    id: "ss_65",
    incorrect: "I prefer walking than driving.",
    correct: "I prefer walking to driving.",
    rule: "Prefer Gerund To Gerund",
    explanation: "When comparing two activities with 'prefer', use 'to' between them ('walking to driving').",
    difficulty: "Medium"
  },
  {
    id: "ss_66",
    incorrect: "He discussed about the proposal.",
    correct: "He discussed the proposal.",
    rule: "Discuss Direct Object",
    explanation: "'Discuss' means to talk about, so adding 'about' is redundant.",
    difficulty: "Easy"
  },
  {
    id: "ss_67",
    incorrect: "She is good in playing guitar.",
    correct: "She is good at playing guitar.",
    rule: "Good At Skills",
    explanation: "Express proficiency using 'good at', not 'good in'.",
    difficulty: "Easy"
  },
  {
    id: "ss_68",
    incorrect: "He enjoys to play basketball.",
    correct: "He enjoys playing basketball.",
    rule: "Enjoy + Gerund",
    explanation: "The verb 'enjoy' must be followed by a gerund ('playing').",
    difficulty: "Easy"
  },
  {
    id: "ss_69",
    incorrect: "Unless you study, you will not pass.",
    correct: "Unless you study, you will not pass.",
    rule: "Correct Conditional Rule Check",
    explanation: "Standard unless clause with positive verb condition.",
    difficulty: "Easy"
  },
  {
    id: "ss_70",
    incorrect: "Either you or he are responsible.",
    correct: "Either you or he is responsible.",
    rule: "Proximity Rule with Either/Or",
    explanation: "The verb agrees with the closer subject 'he' -> 'is'.",
    difficulty: "Hard"
  },
  {
    id: "ss_71",
    incorrect: "She is suffering from fever.",
    correct: "She is suffering from fever.",
    rule: "Suffering From Illness",
    explanation: "Standard preposition usage for illness.",
    difficulty: "Easy"
  },
  {
    id: "ss_72",
    incorrect: "The doctor suggested me to rest.",
    correct: "The doctor suggested that I rest.",
    rule: "Suggest Structure",
    explanation: "Suggest takes a clause or gerund, not direct object + infinitive.",
    difficulty: "Medium"
  },
  {
    id: "ss_73",
    incorrect: "I am looking forward to see you.",
    correct: "I am looking forward to seeing you.",
    rule: "Look Forward To + Gerund",
    explanation: "To is a preposition here, requiring the gerund 'seeing'.",
    difficulty: "Medium"
  },
  {
    id: "ss_74",
    incorrect: "He was accused for theft.",
    correct: "He was accused of theft.",
    rule: "Accused Of",
    explanation: "Always use 'accused of' a crime.",
    difficulty: "Easy"
  },
  {
    id: "ss_75",
    incorrect: "She entered into the room quietly.",
    correct: "She entered the room quietly.",
    rule: "Enter Direct Object",
    explanation: "When entering a physical place, 'enter' takes no preposition.",
    difficulty: "Medium"
  }
];
