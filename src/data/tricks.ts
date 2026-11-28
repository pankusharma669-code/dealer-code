export type Technique =
  | "story"
  | "rhyme"
  | "acronym"
  | "visual"
  | "peg"
  | "palace";

export type Category =
  | "history"
  | "geography"
  | "science"
  | "polity"
  | "sports"
  | "india";

export interface TrickCard {
  id: string;
  category: Category;
  technique: Technique;
  question: string;
  answer: string;
  hook: string;
  trick: string;
  remember: string;
  emojiCue: string;
}

export const TECHNIQUE_META: Record<
  Technique,
  { label: string; hindi: string; tip: string; color: string }
> = {
  story: {
    label: "Story Method",
    hindi: "कहानी वाला तरीका",
    tip: "Fact ko chhoti film banao — dimaag film yaad rakhta hai.",
    color: "#FF8A5B",
  },
  rhyme: {
    label: "Rhyme & Beat",
    hindi: "तुक + बीट",
    tip: "Jab baat gaati hai, dimaag chipka leta hai.",
    color: "#3D9CF0",
  },
  acronym: {
    label: "Acronym",
    hindi: "शॉर्टकोड",
    tip: "Lambi list ka chhota naam — ek word = pura answer.",
    color: "#F0B429",
  },
  visual: {
    label: "Visual Hook",
    hindi: "तस्वीर वाला हुक",
    tip: "Ajeeb picture dimaag mein chipkao — weird = sticky.",
    color: "#7B61FF",
  },
  peg: {
    label: "Number Peg",
    hindi: "नंबर हैंगर्स",
    tip: "Har number pe hanger — uspe fact hang karo.",
    color: "#22A06B",
  },
  palace: {
    label: "Memory Palace",
    hindi: "याद महल",
    tip: "Apne ghar ke rooms mein facts chhupaao.",
    color: "#E24B4A",
  },
};

export const CATEGORY_META: Record<
  Category,
  { label: string; hindi: string; accent: string }
> = {
  history: { label: "History", hindi: "इतिहास", accent: "#C45C26" },
  geography: { label: "Geography", hindi: "भूगोल", accent: "#2F6FED" },
  science: { label: "Science", hindi: "विज्ञान", accent: "#0F6B5C" },
  polity: { label: "Polity", hindi: "राजनीति", accent: "#8A3FFC" },
  sports: { label: "Sports", hindi: "खेल", accent: "#E67E22" },
  india: { label: "India GK", hindi: "भारत GK", accent: "#D64045" },
};

export const TRICKS: TrickCard[] = [
  {
    id: "h1",
    category: "history",
    technique: "story",
    question: "1857 ki kranti kab shuru hui?",
    answer: "10 May 1857, Meerut",
    hook: "Meerut ke sipahi ne calendar phaad diya",
    trick:
      "Socho: Meerut ke parade ground pe ek sipahi calendar uthata hai — page pe likha hai 10 MAY. Woh page phaad ke chillata hai '1857!'. Calendar + Meerut + 10 May ek hi scene mein chipak jaayega.",
    remember: "Meerut → 10 May calendar tear → 1857",
    emojiCue: "📅",
  },
  {
    id: "h2",
    category: "history",
    technique: "rhyme",
    question: "Ashoka ka dhamma prachar kisne kiya?",
    answer: "Ashoka (Maurya) — rock / pillar edicts",
    hook: "Ashoka bola — 'pathar pe likho, logon tak pahunchao'",
    trick:
      "Rhyme: 'Ashoka ka dhamma, pathar pe gamma' — gamma = message. Har jagah rock/pillar pe message = edicts. Pathar + dhamma = Ashoka.",
    remember: "Ashoka + pathar pe gamma = edicts",
    emojiCue: "🪨",
  },
  {
    id: "h3",
    category: "history",
    technique: "acronym",
    question: "Mughal emperors ka order (Babur se Aurangzeb)?",
    answer: "Babur → Humayun → Akbar → Jahangir → Shah Jahan → Aurangzeb",
    hook: "BHAJ SA",
    trick:
      "Acronym BHAJ SA: Babur, Humayun, Akbar, Jahangir, Shah Jahan, Aurangzeb. Yaad: 'BHAJ' karta hai 'SA' — BHAJ-SA. Order bilkul clear.",
    remember: "BHAJ SA",
    emojiCue: "👑",
  },
  {
    id: "g1",
    category: "geography",
    technique: "visual",
    question: "India ka sabse lamba river kaunsa hai?",
    answer: "Ganga",
    hook: "Ganga maa ke baal lambe hain",
    trick:
      "Visual: Ganga maa ke sir pe bahut lambe flowing baal — woh baal poora India cross karte hain. Lamba baal = longest river = Ganga. Yamuna chhoti choti = shorter sister.",
    remember: "Lambe baal = Ganga longest",
    emojiCue: "🌊",
  },
  {
    id: "g2",
    category: "geography",
    technique: "story",
    question: "Tropic of Cancer India ke kitne states se guzarta hai?",
    answer: "8 states",
    hook: "Cancer ke 8 tentacles",
    trick:
      "Story: Ek bada 'Cancer crab' India pe baitha hai — uske EXACT 8 tentacles 8 states pe lage hain: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, Mizoram. Crab = Cancer, 8 arms = 8 states.",
    remember: "Cancer crab ke 8 arms = 8 states",
    emojiCue: "🦀",
  },
  {
    id: "g3",
    category: "geography",
    technique: "peg",
    question: "Mount Everest ki height?",
    answer: "8848 metre",
    hook: "88-48 → double 8, then 48",
    trick:
      "Peg: 8 = snowman. Do snowmen (88) Everest pe khade hain, unke peeche ek jeep gaadi number 48. Double snowman + 48 = 8848. Weird picture = chipak jaayegi.",
    remember: "88 snowmen + jeep 48 = 8848m",
    emojiCue: "🏔️",
  },
  {
    id: "s1",
    category: "science",
    technique: "rhyme",
    question: "Paani ka chemical formula?",
    answer: "H₂O",
    hook: "H₂O — 'Hai do, O'",
    trick:
      "Rhyme/beat: 'Hai-Do-O!' (H2O). Do hydrogen dost ek oxygen uncle ke ghar pe. Jab bolte ho 'Hai do, O' — formula mouth mein baith jaata hai.",
    remember: "Hai-Do-O = H₂O",
    emojiCue: "💧",
  },
  {
    id: "s2",
    category: "science",
    technique: "visual",
    question: "Light ki speed kitni hai?",
    answer: "3 × 10⁸ m/s",
    hook: "Teen rocket, 8 zeros ki race",
    trick:
      "Visual: 3 bright rockets space mein ude — unke peeche 8 zero balloons. 3 × 10⁸. Rockets = light-fast. Teen + aath zero = speed of light.",
    remember: "3 rockets × 8 zeros = 3×10⁸",
    emojiCue: "🚀",
  },
  {
    id: "s3",
    category: "science",
    technique: "acronym",
    question: "Rainbow ke colours ka order?",
    answer: "VIBGYOR — Violet, Indigo, Blue, Green, Yellow, Orange, Red",
    hook: "VIBGYOR = ek naam",
    trick:
      "Ek hi word: VIBGYOR. Ya phir story: 'Vijay Is Bringing Green Yellow Oranges Red'. Order top-to-bottom ya outside-in — V se R.",
    remember: "VIBGYOR",
    emojiCue: "🌈",
  },
  {
    id: "p1",
    category: "polity",
    technique: "story",
    question: "Indian Constitution kab adopt hua?",
    answer: "26 November 1949",
    hook: "Constitution Day pe gift pack",
    trick:
      "Story: 26 November ko Bapu ke ghar gift aaya — bada book 'Constitution'. Gift open = Adopt. Republic Day (26 Jan) pe woh book 'kaam pe lagaya' = enforce. Adopt Nov, Enforce Jan — same 26.",
    remember: "26 Nov adopt · 26 Jan enforce",
    emojiCue: "📜",
  },
  {
    id: "p2",
    category: "polity",
    technique: "palace",
    question: "Fundamental Rights kitne hain?",
    answer: "6 (Originally 7, Right to Property hata)",
    hook: "Ghar ke 6 rooms = 6 rights",
    trick:
      "Memory palace: Apne ghar ke 6 rooms — har room ek right: Drawing (Equality), Kitchen (Freedom), Bedroom (Exploit se free), Puja room (Religion), Study (Culture/Edu), Gate (Constitutional remedies). Property wala store room band ho gaya = hata diya.",
    remember: "6 rooms open, store locked = 6 rights",
    emojiCue: "🏠",
  },
  {
    id: "p3",
    category: "polity",
    technique: "acronym",
    question: "Preamble ke key words?",
    answer: "Justice, Liberty, Equality, Fraternity",
    hook: "JLEF — 'JALEBI Fraternity'",
    trick:
      "Acronym JLEF: Justice, Liberty, Equality, Fraternity. Funny hook: 'Jalebi Friendship' — jalebi khate hue dost banate ho = JLEF. Soft sticky sweet = sticky memory.",
    remember: "JLEF = Jalebi Friendship",
    emojiCue: "⚖️",
  },
  {
    id: "sp1",
    category: "sports",
    technique: "story",
    question: "Olympics kitne saal baad hote hain?",
    answer: "Har 4 saal",
    hook: "Olympic rings pe 4 seasons",
    trick:
      "Story: Olympic rings pe 4 mausam chipke hain — garmi, barsaat, sardi, bahaar. Jab 4 seasons complete hote hain, rings phir se chamakte hain. 4 seasons cycle = 4 years.",
    remember: "4 seasons on rings = every 4 years",
    emojiCue: "🏅",
  },
  {
    id: "sp2",
    category: "sports",
    technique: "rhyme",
    question: "Cricket mein ek over mein kitni balls?",
    answer: "6 balls",
    hook: "Over = sixer ready",
    trick:
      "Rhyme: 'Over mein chhe, sixer de!' Har over 6 balls — aur sixer bhi 6 runs. Over aur six ek family.",
    remember: "Over = 6 · Sixer = 6",
    emojiCue: "🏏",
  },
  {
    id: "i1",
    category: "india",
    technique: "visual",
    question: "India ka national animal?",
    answer: "Bengal Tiger",
    hook: "Tiranga pe sher",
    trick:
      "Visual: Tirange ke saffron pe ek bada Bengal tiger baitha hai — stripes jaise tirange ki lines. Tiger + India flag = national animal. Lion Ashoka pe hai (emblem), tiger animal hai — confuse mat hona.",
    remember: "Flag pe tiger · Emblem pe lion",
    emojiCue: "🐯",
  },
  {
    id: "i2",
    category: "india",
    technique: "peg",
    question: "India ke states kitne hain?",
    answer: "28 states + 8 UTs",
    hook: "28 = two ducks, 8 = snowman UT",
    trick:
      "Peg: 2 = swan/duck. Do ducks (28) India map pe tair rahe hain = 28 states. Alag corner pe ek snowman (8) khaki coat mein = 8 Union Territories. Ducks = states, snowman officer = UT.",
    remember: "28 ducks + 8 snowman UT",
    emojiCue: "🗺️",
  },
  {
    id: "i3",
    category: "india",
    technique: "story",
    question: "India ka national song?",
    answer: "Vande Mataram",
    hook: "Maa ko vandana",
    trick:
      "Story: Subah uthte hi maa ko 'Vande Mataram' bolke pranam — yeh national SONG hai (Bankim Chandra). Raat ko Jana Gana Mana sunke soote ho = national ANTHEM. Song = Vande, Anthem = Jana.",
    remember: "Song = Vande · Anthem = Jana Gana Mana",
    emojiCue: "🎵",
  },
  {
    id: "i4",
    category: "india",
    technique: "acronym",
    question: "SAARC countries?",
    answer: "Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan, Sri Lanka",
    hook: "ABBIMNPS — 'A Bhim naps'",
    trick:
      "Acronym ABBIMNPS: Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan, Sri Lanka. Hook: 'A Bhim naps' — Bhim thak ke so raha hai SAARC meeting mein. Weird = sticky.",
    remember: "ABBIMNPS · A Bhim naps",
    emojiCue: "🤝",
  },
  {
    id: "g4",
    category: "geography",
    technique: "palace",
    question: "Thar desert kis state mein hai?",
    answer: "Rajasthan (mainly)",
    hook: "Rajasthan ke aangan mein ret",
    trick:
      "Palace: Apne ghar ka aangan socho — poora peela ret, camel baitha hai, Rajasthani turban pehne. Aangan = Thar. Jaise hi 'Thar' suno, wahi sandy aangan flash hoga = Rajasthan.",
    remember: "Sandy aangan = Thar = Rajasthan",
    emojiCue: "🏜️",
  },
  {
    id: "s4",
    category: "science",
    technique: "story",
    question: "Photosynthesis mein plant kya banata hai?",
    answer: "Glucose (sugar) + Oxygen",
    hook: "Plant kitchen = sugar + fresh air",
    trick:
      "Story: Plant ki kitchen mein sun-chef aata hai. Ingredients: CO₂ + paani. Output plate pe: meetha glucose aur side mein oxygen balloons. Kitchen = photosynthesis, meetha + balloons = sugar + O₂.",
    remember: "Sun kitchen → sugar + O₂ balloons",
    emojiCue: "🌿",
  },
];

export const DAILY_TIP =
  "Aaj ka rule: Fact ko boring mat padho — uski ek 5-second cartoon banao. Cartoon chipak jaayega, fact free mein aa jaayega.";
