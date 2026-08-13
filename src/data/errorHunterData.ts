import { ErrorHunterQuestion } from "../types";

export const errorHunterQuestions: ErrorHunterQuestion[] = [
  {
    id: "eh_1",
    sentence: "She don't like apple juice.",
    error: "don't",
    correct: "doesn't",
    explanation: "'She' is third-person singular, so it requires 'doesn't' instead of 'don't'.",
    difficulty: "Easy"
  },
  {
    id: "eh_2",
    sentence: "They goes to the beach on weekends.",
    error: "goes",
    correct: "go",
    explanation: "'They' is a plural pronoun, so use the base verb form 'go' rather than 'goes'.",
    difficulty: "Easy"
  },
  {
    id: "eh_3",
    sentence: "I have two childs at home.",
    error: "childs",
    correct: "children",
    explanation: "The plural of 'child' is the irregular noun 'children', not 'childs'.",
    difficulty: "Easy"
  },
  {
    id: "eh_4",
    sentence: "He is more taller than his brother.",
    error: "more",
    correct: "(remove 'more')",
    explanation: "'Taller' is already comparative. Do not use 'more' with -er adjectives.",
    difficulty: "Easy"
  },
  {
    id: "eh_5",
    sentence: "We saw three mans in the yard.",
    error: "mans",
    correct: "men",
    explanation: "The plural form of 'man' is 'men'.",
    difficulty: "Easy"
  },
  {
    id: "eh_6",
    sentence: "She singed beautifully at the concert.",
    error: "singed",
    correct: "sang",
    explanation: "The simple past tense of the irregular verb 'sing' is 'sang'.",
    difficulty: "Easy"
  },
  {
    id: "eh_7",
    sentence: "My sister is a honest girl.",
    error: "a",
    correct: "an",
    explanation: "'Honest' starts with a silent 'h', so use the article 'an' before the vowel sound.",
    difficulty: "Easy"
  },
  {
    id: "eh_8",
    sentence: "There is many people in the room.",
    error: "is",
    correct: "are",
    explanation: "'People' is a plural noun, so use 'there are' instead of 'there is'.",
    difficulty: "Easy"
  },
  {
    id: "eh_9",
    sentence: "He runned very fast yesterday.",
    error: "runned",
    correct: "ran",
    explanation: "The irregular past tense of 'run' is 'ran'.",
    difficulty: "Easy"
  },
  {
    id: "eh_10",
    sentence: "I am agree with your proposal.",
    error: "am",
    correct: "(remove 'am')",
    explanation: "'Agree' is a verb on its own. Say 'I agree', not 'I am agree'.",
    difficulty: "Easy"
  },
  {
    id: "eh_11",
    sentence: "She can drives a manual car.",
    error: "drives",
    correct: "drive",
    explanation: "Modal verbs like 'can' must be followed by a bare infinitive ('drive').",
    difficulty: "Easy"
  },
  {
    id: "eh_12",
    sentence: "The news are very alarming.",
    error: "are",
    correct: "is",
    explanation: "'News' is an uncountable noun and takes a singular verb ('is').",
    difficulty: "Medium"
  },
  {
    id: "eh_13",
    sentence: "Neither of them were present.",
    error: "were",
    correct: "was",
    explanation: "'Neither' is grammatically singular and takes 'was'.",
    difficulty: "Medium"
  },
  {
    id: "eh_14",
    sentence: "Each of the students have a book.",
    error: "have",
    correct: "has",
    explanation: "'Each' is singular and requires 'has'.",
    difficulty: "Medium"
  },
  {
    id: "eh_15",
    sentence: "She is married with a doctor.",
    error: "with",
    correct: "to",
    explanation: "The preposition for marriage is 'married to', not 'married with'.",
    difficulty: "Easy"
  },
  {
    id: "eh_16",
    sentence: "He is senior than me.",
    error: "than",
    correct: "to",
    explanation: "Adjectives ending in -ior take 'to', not 'than'.",
    difficulty: "Medium"
  },
  {
    id: "eh_17",
    sentence: "I look forward to meet you.",
    error: "meet",
    correct: "meeting",
    explanation: "'Look forward to' is followed by a gerund ('meeting').",
    difficulty: "Medium"
  },
  {
    id: "eh_18",
    sentence: "She is good in playing chess.",
    error: "in",
    correct: "at",
    explanation: "Use 'good at' when referring to skills.",
    difficulty: "Easy"
  },
  {
    id: "eh_19",
    sentence: "He prevented me to enter.",
    error: "to enter",
    correct: "from entering",
    explanation: "The structure is 'prevent from doing something'.",
    difficulty: "Medium"
  },
  {
    id: "eh_20",
    sentence: "I have been living here since five years.",
    error: "since",
    correct: "for",
    explanation: "Use 'for' for duration of time ('five years').",
    difficulty: "Easy"
  },
  {
    id: "eh_21",
    sentence: "Unless you don't study, you will fail.",
    error: "don't",
    correct: "(remove 'don't')",
    explanation: "'Unless' already means 'if not'. Avoid double negation.",
    difficulty: "Medium"
  },
  {
    id: "eh_22",
    sentence: "He explained me the whole situation.",
    error: "explained me",
    correct: "explained to me",
    explanation: "'Explain' requires 'to me' before the recipient.",
    difficulty: "Medium"
  },
  {
    id: "eh_23",
    sentence: "The informations provided were inaccurate.",
    error: "informations",
    correct: "information",
    explanation: "'Information' is uncountable and has no plural form.",
    difficulty: "Easy"
  },
  {
    id: "eh_24",
    sentence: "She has less friends than last year.",
    error: "less",
    correct: "fewer",
    explanation: "Use 'fewer' for countable plural nouns like 'friends'.",
    difficulty: "Medium"
  },
  {
    id: "eh_25",
    sentence: "He works very hardly every single day.",
    error: "hardly",
    correct: "hard",
    explanation: "'Hard' means with effort; 'hardly' means almost not at all.",
    difficulty: "Easy"
  },
  {
    id: "eh_26",
    sentence: "I lost the flight because of traffic.",
    error: "lost",
    correct: "missed",
    explanation: "We 'miss' scheduled transport like flights.",
    difficulty: "Easy"
  },
  {
    id: "eh_27",
    sentence: "She is enough tall to play basketball.",
    error: "enough tall",
    correct: "tall enough",
    explanation: "'Enough' goes AFTER adjectives.",
    difficulty: "Easy"
  },
  {
    id: "eh_28",
    sentence: "He discussed about the issue yesterday.",
    error: "about",
    correct: "(remove 'about')",
    explanation: "'Discuss' already includes the concept of 'about'.",
    difficulty: "Easy"
  },
  {
    id: "eh_29",
    sentence: "The furniture are being moved today.",
    error: "are",
    correct: "is",
    explanation: "'Furniture' is an uncountable singular noun.",
    difficulty: "Easy"
  },
  {
    id: "eh_30",
    sentence: "I am used to get up early.",
    error: "get",
    correct: "getting",
    explanation: "'Be used to' is followed by a gerund ('getting').",
    difficulty: "Medium"
  },
  {
    id: "eh_31",
    sentence: "If I was you, I would accept.",
    error: "was",
    correct: "were",
    explanation: "Use subjunctive 'were' in hypothetical conditionals.",
    difficulty: "Medium"
  },
  {
    id: "eh_32",
    sentence: "She insists to pay the bill.",
    error: "to pay",
    correct: "on paying",
    explanation: "'Insist' takes 'on paying'.",
    difficulty: "Medium"
  },
  {
    id: "eh_33",
    sentence: "He died from malaria last year.",
    error: "from",
    correct: "of",
    explanation: "People die 'of' a specific disease.",
    difficulty: "Hard"
  },
  {
    id: "eh_34",
    sentence: "You had better to leave now.",
    error: "to leave",
    correct: "leave",
    explanation: "'Had better' takes a bare infinitive without 'to'.",
    difficulty: "Medium"
  },
  {
    id: "eh_35",
    sentence: "One of my teacher was absent today.",
    error: "teacher",
    correct: "teachers",
    explanation: "'One of' must be followed by a plural noun ('teachers').",
    difficulty: "Easy"
  },
  {
    id: "eh_36",
    sentence: "She denied to commit the theft.",
    error: "to commit",
    correct: "committing",
    explanation: "'Deny' takes a gerund object.",
    difficulty: "Medium"
  },
  {
    id: "eh_37",
    sentence: "He works as a doctor, isn't he?",
    error: "isn't he",
    correct: "doesn't he",
    explanation: "Main verb 'works' uses 'doesn't he?' in question tags.",
    difficulty: "Medium"
  },
  {
    id: "eh_38",
    sentence: "I prefer tea than coffee.",
    error: "than",
    correct: "to",
    explanation: "'Prefer' takes 'to', not 'than'.",
    difficulty: "Easy"
  },
  {
    id: "eh_39",
    sentence: "The cattle is in the barn.",
    error: "is",
    correct: "are",
    explanation: "'Cattle' is a plural collective noun.",
    difficulty: "Medium"
  },
  {
    id: "eh_40",
    sentence: "She suggested me to buy a car.",
    error: "suggested me to buy",
    correct: "suggested that I buy",
    explanation: "'Suggest' cannot be followed by direct object + infinitive.",
    difficulty: "Hard"
  },
  {
    id: "eh_41",
    sentence: "There is few hope left.",
    error: "few",
    correct: "little",
    explanation: "Use 'little' for uncountable nouns like 'hope'.",
    difficulty: "Medium"
  },
  {
    id: "eh_42",
    sentence: "He is accused for robbery.",
    error: "for",
    correct: "of",
    explanation: "The phrase is 'accused of' a crime.",
    difficulty: "Easy"
  },
  {
    id: "eh_43",
    sentence: "She made me to cry.",
    error: "to cry",
    correct: "cry",
    explanation: "Causative 'make' takes a bare infinitive.",
    difficulty: "Easy"
  },
  {
    id: "eh_44",
    sentence: "Although it was cold, but he went swimming.",
    error: "but",
    correct: "(remove 'but')",
    explanation: "Do not combine 'although' and 'but'.",
    difficulty: "Medium"
  },
  {
    id: "eh_45",
    sentence: "Suppose if it rains, what then?",
    error: "if",
    correct: "(remove 'if')",
    explanation: "Do not combine 'suppose' and 'if'.",
    difficulty: "Medium"
  },
  {
    id: "eh_46",
    sentence: "The scissors is on the desk.",
    error: "is",
    correct: "are",
    explanation: "'Scissors' is plural.",
    difficulty: "Easy"
  },
  {
    id: "eh_47",
    sentence: "He lacks of courage.",
    error: "of",
    correct: "(remove 'of')",
    explanation: "Verb 'lack' takes a direct object without 'of'.",
    difficulty: "Hard"
  },
  {
    id: "eh_48",
    sentence: "I have a good news.",
    error: "a",
    correct: "(remove 'a')",
    explanation: "'News' is uncountable.",
    difficulty: "Easy"
  },
  {
    id: "eh_49",
    sentence: "She described about her vacation.",
    error: "about",
    correct: "(remove 'about')",
    explanation: "'Describe' takes a direct object.",
    difficulty: "Easy"
  },
  {
    id: "eh_50",
    sentence: "He resembles to his father.",
    error: "to",
    correct: "(remove 'to')",
    explanation: "'Resemble' takes a direct object.",
    difficulty: "Easy"
  },
  {
    id: "eh_51",
    sentence: "Two dozens of apples were bought.",
    error: "dozens of",
    correct: "dozen",
    explanation: "After numbers, use 'dozen' singular.",
    difficulty: "Hard"
  },
  {
    id: "eh_52",
    sentence: "This house is belonging to me.",
    error: "is belonging",
    correct: "belongs",
    explanation: "Stative verb 'belong' is not progressive.",
    difficulty: "Easy"
  },
  {
    id: "eh_53",
    sentence: "She is capable to win.",
    error: "to win",
    correct: "of winning",
    explanation: "'Capable' takes 'of + gerund'.",
    difficulty: "Easy"
  },
  {
    id: "eh_54",
    sentence: "It is time we go home.",
    error: "go",
    correct: "went",
    explanation: "'It is time' takes past tense verb.",
    difficulty: "Hard"
  },
  {
    id: "eh_55",
    sentence: "Who did break the vase?",
    error: "did break",
    correct: "broke",
    explanation: "Subject question does not use auxiliary 'did'.",
    difficulty: "Medium"
  },
  {
    id: "eh_56",
    sentence: "The reason is because he was late.",
    error: "because",
    correct: "that",
    explanation: "Say 'The reason is that...'.",
    difficulty: "Hard"
  },
  {
    id: "eh_57",
    sentence: "She reached at the hall early.",
    error: "at",
    correct: "(remove 'at')",
    explanation: "'Reach' takes direct object.",
    difficulty: "Easy"
  },
  {
    id: "eh_58",
    sentence: "He congratulated me for my win.",
    error: "for",
    correct: "on",
    explanation: "Congratulate someone 'on' something.",
    difficulty: "Medium"
  },
  {
    id: "eh_59",
    sentence: "Ten miles are far to walk.",
    error: "are",
    correct: "is",
    explanation: "Distances take singular verb.",
    difficulty: "Medium"
  },
  {
    id: "eh_60",
    sentence: "She is married with an artist.",
    error: "with",
    correct: "to",
    explanation: "'Married to', not 'with'.",
    difficulty: "Easy"
  },
  {
    id: "eh_61",
    sentence: "He has 30 years old.",
    error: "has",
    correct: "is",
    explanation: "Express age with verb 'to be'.",
    difficulty: "Easy"
  },
  {
    id: "eh_62",
    sentence: "Where I can find a taxi?",
    error: "I can",
    correct: "can I",
    explanation: "Invert subject and modal in direct questions.",
    difficulty: "Easy"
  },
  {
    id: "eh_63",
    sentence: "She is more smarter than her peers.",
    error: "more",
    correct: "(remove 'more')",
    explanation: "Avoid double comparative.",
    difficulty: "Easy"
  },
  {
    id: "eh_64",
    sentence: "If I will see him, I will tell him.",
    error: "will see",
    correct: "see",
    explanation: "In first conditional if-clause, use simple present.",
    difficulty: "Medium"
  },
  {
    id: "eh_65",
    sentence: "He don't have no sense.",
    error: "no",
    correct: "any",
    explanation: "Avoid double negative.",
    difficulty: "Easy"
  },
  {
    id: "eh_66",
    sentence: "Me and my friend went shopping.",
    error: "Me and my friend",
    correct: "My friend and I",
    explanation: "Use subject pronoun 'I' and put yourself last.",
    difficulty: "Easy"
  },
  {
    id: "eh_67",
    sentence: "She go to work every morning.",
    error: "go",
    correct: "goes",
    explanation: "Third person singular subject verb agreement.",
    difficulty: "Easy"
  },
  {
    id: "eh_68",
    sentence: "He is senior than all of us.",
    error: "than",
    correct: "to",
    explanation: "'Senior to', not 'than'.",
    difficulty: "Medium"
  },
  {
    id: "eh_69",
    sentence: "I look forward to hear from you.",
    error: "hear",
    correct: "hearing",
    explanation: "'Look forward to hearing'.",
    difficulty: "Medium"
  },
  {
    id: "eh_70",
    sentence: "She prevents me to study.",
    error: "to study",
    correct: "from studying",
    explanation: "'Prevent from studying'.",
    difficulty: "Medium"
  },
  {
    id: "eh_71",
    sentence: "He is used to live in cold weather.",
    error: "live",
    correct: "living",
    explanation: "'Be used to living'.",
    difficulty: "Medium"
  },
  {
    id: "eh_72",
    sentence: "Neither candidate were elected.",
    error: "were",
    correct: "was",
    explanation: "'Neither' is singular.",
    difficulty: "Medium"
  },
  {
    id: "eh_73",
    sentence: "I wish I was richer.",
    error: "was",
    correct: "were",
    explanation: "Subjunctive 'were' for wishes.",
    difficulty: "Hard"
  },
  {
    id: "eh_74",
    sentence: "She works hardely.",
    error: "hardely",
    correct: "hard",
    explanation: "'Hard' for effort.",
    difficulty: "Easy"
  },
  {
    id: "eh_75",
    sentence: "The news were terrible.",
    error: "were",
    correct: "was",
    explanation: "'News' takes singular 'was'.",
    difficulty: "Easy"
  }
];
