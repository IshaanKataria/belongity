// Mock data for Belongity — a realistic pod for an international Business
// student moving from Jakarta. Everything here is seeded to feel warm + real.

export type QuizOption = { v: string; e: string };
export type QuizStep = {
  id: "from" | "course" | "vibes" | "nervous";
  q: string;
  sub?: string;
  emoji: string;
  type: "single" | "multi";
  options: QuizOption[];
};

export const QUIZ: QuizStep[] = [
  {
    id: "from",
    q: "Where are you moving from?",
    emoji: "🌏",
    type: "single",
    options: [
      { v: "Indonesia", e: "🇮🇩" },
      { v: "Malaysia", e: "🇲🇾" },
      { v: "India", e: "🇮🇳" },
      { v: "China", e: "🇨🇳" },
      { v: "Vietnam", e: "🇻🇳" },
      { v: "Singapore", e: "🇸🇬" },
      { v: "Australia", e: "🇦🇺" },
      { v: "Somewhere else", e: "🌏" },
    ],
  },
  {
    id: "course",
    q: "What will you study?",
    emoji: "🎓",
    type: "single",
    options: [
      { v: "Business", e: "💼" },
      { v: "Commerce", e: "📊" },
      { v: "IT", e: "💻" },
      { v: "Engineering", e: "⚙️" },
      { v: "Design", e: "🎨" },
      { v: "Science", e: "🔬" },
      { v: "Arts", e: "📚" },
      { v: "Health", e: "🩺" },
    ],
  },
  {
    id: "vibes",
    q: "Pick your vibe",
    sub: "Choose a few — we match your pod on these.",
    emoji: "✨",
    type: "multi",
    options: [
      { v: "gym", e: "💪" },
      { v: "gaming", e: "🎮" },
      { v: "foodie", e: "🍜" },
      { v: "art", e: "🎨" },
      { v: "startups", e: "🚀" },
      { v: "music", e: "🎧" },
      { v: "anime", e: "🎌" },
      { v: "hiking", e: "🥾" },
      { v: "coffee", e: "☕" },
      { v: "film", e: "🎬" },
      { v: "sport", e: "⚽" },
      { v: "reading", e: "📖" },
    ],
  },
  {
    id: "nervous",
    q: "What are you most nervous about?",
    sub: "Be honest — your pod probably feels it too.",
    emoji: "🫶",
    type: "single",
    options: [
      { v: "making friends", e: "👋" },
      { v: "the weather", e: "🌧️" },
      { v: "money", e: "💸" },
      { v: "being far from home", e: "🏠" },
      { v: "the workload", e: "📚" },
    ],
  },
];

export type Person = {
  id: string;
  name: string;
  flag: string;
  city: string;
  course: string;
  interest: string; // shared interest tag, e.g. "gym 💪"
  nervous: string; // matches a quiz "nervous" value
  line: string; // warm one-liner
  grad: [string, string];
  initials: string;
};

export const POD: Person[] = [
  {
    id: "rafa",
    name: "Rafa Tan",
    flag: "🇮🇩",
    city: "Jakarta",
    course: "Business",
    interest: "gym 💪",
    nervous: "making friends",
    line: "Already scouted the campus gym. Spot me?",
    grad: ["#ff8a65", "#ff5e7e"],
    initials: "RT",
  },
  {
    id: "mei",
    name: "Mei Lin",
    flag: "🇲🇾",
    city: "Kuala Lumpur",
    course: "Business",
    interest: "foodie 🍜",
    nervous: "being far from home",
    line: "On a mission to find the best laksa in Melbourne.",
    grad: ["#ffb74d", "#ff7043"],
    initials: "ML",
  },
  {
    id: "priya",
    name: "Priya Nair",
    flag: "🇮🇳",
    city: "Mumbai",
    course: "Commerce",
    interest: "coffee ☕",
    nervous: "the workload",
    line: "Will trade lecture notes for a good flat white.",
    grad: ["#ba68c8", "#7e57c2"],
    initials: "PN",
  },
  {
    id: "jack",
    name: "Jack Whitmore",
    flag: "🇦🇺",
    city: "Geelong",
    course: "Business",
    interest: "gaming 🎮",
    nervous: "making friends",
    line: "Local-ish. Happy to show you around (and lose at Valorant).",
    grad: ["#4dd0c4", "#23b3a4"],
    initials: "JW",
  },
  {
    id: "sofia",
    name: "Sofia Rossi",
    flag: "🇮🇹",
    city: "Milan",
    course: "Business",
    interest: "art 🎨",
    nervous: "making friends",
    line: "Sketching my way across a brand-new city.",
    grad: ["#f06292", "#ba68c8"],
    initials: "SR",
  },
  {
    id: "daniel",
    name: "Daniel Okafor",
    flag: "🇳🇬",
    city: "Lagos",
    course: "Business Analytics",
    interest: "startups 🚀",
    nervous: "money",
    line: "Building something. Low-key looking for a co-founder.",
    grad: ["#5c9df5", "#7e57c2"],
    initials: "DO",
  },
];

export const MENTOR: Person = {
  id: "aisha",
  name: "Aisha Rahman",
  flag: "🇧🇩",
  city: "Dhaka",
  course: "2nd-year Business",
  interest: "your pod mentor",
  nervous: "",
  line: "Been exactly where you are. Ask me anything.",
  grad: ["#ff6b5c", "#ef523c"],
  initials: "AR",
};

export const YOU: Person = {
  id: "you",
  name: "You",
  flag: "🇮🇩",
  city: "Jakarta",
  course: "Business",
  interest: "",
  nervous: "",
  line: "",
  grad: ["#2c2336", "#6c6379"],
  initials: "Y",
};

export type FeedMsg = {
  id: string;
  authorId: string;
  text: string;
  mentor?: boolean;
};

export const SEED_FEED: FeedMsg[] = [
  {
    id: "m1",
    authorId: "aisha",
    text: "hey pod!! i'm Aisha, your mentor — 2nd-year Business, also moved here from Dhaka 🇧🇩. ask me literally anything, no question is too small 💛",
    mentor: true,
  },
  {
    id: "m2",
    authorId: "rafa",
    text: "Rafa here 👋 flying in from Jakarta. already found the campus gym — who's coming 💪",
  },
  {
    id: "m3",
    authorId: "mei",
    text: "hi everyone!! Mei from KL 🇲🇾 accepting friends in exchange for laksa spots 🍜",
  },
  {
    id: "m4",
    authorId: "priya",
    text: "Priya 🙋‍♀️ from Mumbai. mildly terrified of the workload but VERY ready for the cafés ☕",
  },
  {
    id: "m5",
    authorId: "sofia",
    text: "ok real talk… is it lonely being an international student? 🥺",
  },
  {
    id: "m6",
    authorId: "aisha",
    text: "honestly? my first two weeks were. but i found my people fast once i stopped waiting for it to just happen — that's literally why pods exist. by week 3 you won't remember being nervous. you've got this, and you've got us 💛",
    mentor: true,
  },
];

export type Quest = {
  id: number;
  title: string;
  emoji: string;
  mins: number;
  locked?: boolean;
};

export const QUESTS: Quest[] = [
  { id: 1, title: "Say hi to your pod", emoji: "👋", mins: 2 },
  {
    id: 2,
    title: "Watch Mei's honest 'day in my life'",
    emoji: "🎥",
    mins: 3,
    locked: true,
  },
  {
    id: 3,
    title: "Ask the question the website won't answer",
    emoji: "💬",
    mins: 2,
    locked: true,
  },
];

export type Stamp = { id: string; label: string; emoji: string };

export const STAMPS: Stamp[] = [
  { id: "showed-up", label: "I showed up", emoji: "🙌" },
  { id: "my-people", label: "I found my people", emoji: "🫶" },
  { id: "scary-q", label: "I asked the scary question", emoji: "💬" },
  { id: "week-one", label: "I planned week one", emoji: "🗺️" },
  { id: "society", label: "I joined a society", emoji: "🎉" },
  { id: "mentor", label: "I met my mentor", emoji: "🧭" },
  { id: "campus", label: "I know the campus", emoji: "🏫" },
  { id: "belong", label: "I belong", emoji: "⭐" },
];

export const PEOPLE: Record<string, Person> = Object.fromEntries(
  [...POD, MENTOR, YOU].map((p) => [p.id, p]),
);
