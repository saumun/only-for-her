// src/config/journey.config.ts
// =====================================================
//  ✏️ EDIT THIS FILE — all text & data lives here
// =====================================================

export type ButterflySpecies =
  | "monarch"
  | "blueMorpho"
  | "swallowtail"
  | "pinkRose"
  | "goldenBird"
  | "violet";

export interface ButterflyItem {
  id: string;
  species: ButterflySpecies;
  x: number;
  y: number;
  scale: number;
  duration: number;
  delay: number;
  tilt: number;
}

export interface StorybookPage {
  id: string;
  title: string;
  lines: string[];
  ornament?: string;
  signature?: string;
}

export interface StorybookChapter {
  id: string;
  number: string;
  title: string;
  pages: StorybookPage[];
}

export interface GiftOption {
  id: string;
  label: string;
  icon: string;
  chance: number;
  color: string;
  description: string;
}

export const journeyConfig = {
  welcome: {
    eyebrow: "A LITTLE WORLD, MADE JUST FOR YOU",
    title: "Hey, Tanbin! ♡",
    subtitle: "A little surprise is waiting for you.",
    button: "Enter My Little World",
    footer: "Made with a little bit of magic.",
  },

  // ============ FOREST ============
  forest: {
    hudTitle: "Touch the butterflies",
    hudProgressLabel: "Touched",
    needed: 3,
    hint: "Any 3 butterflies will open the way ✦",
    butterflies: [
      { id: "bf-01", species: "monarch",     x: 12, y: 30, scale: 1.0,  duration: 9,    delay: 0.0, tilt: -6 },
      { id: "bf-02", species: "blueMorpho",  x: 82, y: 22, scale: 0.95, duration: 11,   delay: 0.5, tilt: 8 },
      { id: "bf-03", species: "swallowtail", x: 28, y: 62, scale: 1.05, duration: 10,   delay: 1.0, tilt: -4 },
      { id: "bf-04", species: "pinkRose",    x: 68, y: 58, scale: 0.9,  duration: 12,   delay: 0.3, tilt: 6 },
      { id: "bf-05", species: "goldenBird",  x: 48, y: 40, scale: 1.1,  duration: 9.5,  delay: 0.8, tilt: 0 },
      { id: "bf-06", species: "violet",      x: 58, y: 74, scale: 1.0,  duration: 10.5, delay: 1.4, tilt: 5 },
      { id: "bf-07", species: "monarch",     x: 20, y: 46, scale: 0.9,  duration: 11,   delay: 0.2, tilt: -8 },
      { id: "bf-08", species: "blueMorpho",  x: 88, y: 42, scale: 0.95, duration: 9.5,  delay: 0.9, tilt: 4 },
      { id: "bf-09", species: "pinkRose",    x: 42, y: 78, scale: 1.0,  duration: 10,   delay: 0.6, tilt: -3 },
    ] as ButterflyItem[],
  },

  // ============ TWO DOORS ============
  doors: {
    heading: "Two doors have appeared...",
    subheading: "Choose the one your heart wants.",
    left: {
      id: "door-book",
      title: "The Book of Whispers",
      subtitle: "Pages written only for you",
      hint: "A quiet place full of soft words.",
      cta: "Open this door",
    },
    right: {
      id: "door-spin",
      title: "The Wheel of Fortune",
      subtitle: "A wish for the year ahead",
      hint: "One spin. One wish.",
      cta: "Enter this door",
    },
  },

  // ============ STORYBOOK ============
  bookReveal: {
    eyebrow: "A LITTLE BOOK",
    title: "About You, Tanbin",
    subtitle: "Every page is something I truly mean.",
  },

  chapters: [
    {
      id: "ch-1",
      number: "01",
      title: "Hello Tanbin",
      pages: [
        {
          id: "p-1-1",
          title: "Hello, Tanbin",
          ornament: "✿",
          lines: [
            "Some people arrive in your life",
            "and quietly make everything warmer.",
            "",
            "You are one of them.",
          ],
          signature: "— with a little magic",
        },
      ],
    },
    {
      id: "ch-2",
      number: "02",
      title: "Little Things About You",
      pages: [
        {
          id: "p-2-1",
          title: "The way you are",
          ornament: "❀",
          lines: [
            "You have a gentle way of caring",
            "that feels like soft morning light.",
            "",
            "The little things you notice,",
            "the little things you say —",
            "they stay longer than you think.",
          ],
        },
        {
          id: "p-2-2",
          title: "Your smile",
          ornament: "♡",
          lines: [
            "Your smile is the kind of thing",
            "that makes ordinary days",
            "feel a little more special.",
            "",
            "Keep smiling. Always.",
          ],
        },
      ],
    },
    {
      id: "ch-3",
      number: "03",
      title: "A Collection of Smiles",
      pages: [
        {
          id: "p-3-1",
          title: "Smiles worth keeping",
          ornament: "✦",
          lines: [
            "A few smiles I remember:",
            "",
            "• the shy one",
            "• the laughing one",
            "• the tiny one you don't notice",
            "",
            "All of them are beautiful.",
          ],
        },
      ],
    },
    {
      id: "ch-4",
      number: "04",
      title: "A Few Beautiful Words",
      pages: [
        {
          id: "p-4-1",
          title: "Beautiful words",
          ornament: "✿",
          lines: [
            "You are more than enough.",
            "You are more than your bad days.",
            "You are more than what you think.",
            "",
            "You are, simply,",
            "wonderful.",
          ],
        },
        {
          id: "p-4-2",
          title: "Stay wonderful",
          ornament: "♡",
          lines: ["Stay wonderful, Tanbin.", "", "Always."],
          signature: "— always, your little world",
        },
      ],
    },
  ] as StorybookChapter[],

  // ============ SPIN WHEEL ============
  spin: {
    heading: "Spin the Wheel",
    subheading: "One spin. One gift for 2027.",
    spinButton: "Spin now",
    spinningLabel: "Spinning...",
    alreadySpunLabel: "You have already spun",
    onlyOnceNote: "Only one spin is allowed per device.",
    prizes: [
      { id: "p-iphone",  label: "iPhone (any model)", icon: "📱", chance: 20, color: "#B8A1E3", description: "A brand new iPhone — any model you wish." },
      { id: "p-kinder",  label: "Kinder Joy ×20",     icon: "🍫", chance: 30, color: "#F2C77E", description: "Twenty little Kinder Joy surprises." },
      { id: "p-outfit",  label: "Favourite Outfit",   icon: "👗", chance: 20, color: "#F6A8C4", description: "Your favourite outfit, gifted." },
      { id: "p-50",      label: "$50",                 icon: "💵", chance: 10, color: "#A9D4B3", description: "A crisp $50 just for you." },
      { id: "p-flower",  label: "A Flower",            icon: "🌷", chance: 10, color: "#F7B8C8", description: "A flower that never wilts." },
      { id: "p-nothing", label: "Nothing",             icon: "✨", chance: 5,  color: "#C7D8CC", description: "Sometimes nothing is a tiny lesson." },
    ] as GiftOption[],
    resultHeading: "You won",
    resultSub: "Take a screenshot and show Tasin.",
    downloadButton: "Download screenshot",
    againButton: "Back to the forest",
  },

  // ============ CAT ============
  // journey.config.ts-এর cat অংশে REPLACE করো:

  cat: {
    message: "Take the screenshot and send it to Tasin right now.",
    tapHint: "Tap me",
  },

  // ============ VERSION ============
  version: {
    badge: "v1.0 Beta",
    note: "Upcoming updates coming soon ✨",
  },

  // ============ SECRET SECTION ============
  secret: {
    heading: "Tasin's Secret Room",
    subheading: "A little cat holds a few secrets...",
    catName: "Mochi",
    catGreeting:
      "Meow! I'm Mochi, Tasin's little AI cat. Tap the button below — I'll whisper one of his secrets to you.",
    catNextButton: "Whisper another secret",
    reactionPrompt: "How does that make you feel?",
    reactions: ["🥺 aww", "😂 lol", "❤️ love it", "😳 shy", "🥰 cute"],
    commentHeading: "Write something to Tasin",
    commentPlaceholder: "Tell Tasin anything...",
    commentButton: "Send to Tasin",
    commentSent: "Sent ♡ Tasin will see it.",
    searchHeading: "Search his secrets",
    searchPlaceholder: "Try: smile, 2027, laugh...",
    searchEmpty: "No secret matched that word.",
    searchFound: "Secrets I found:",
    adminLink: "Admin",
    adminHeading: "Admin — edit secrets",
    adminPasswordPrompt: "Enter admin password",
    adminWrongPassword: "Wrong password.",
    adminAddNew: "Add a new secret",
    adminSave: "Save",
    adminDelete: "Delete",
    adminMessageLabel: "Secret message",
    adminKeywordsLabel: "Keywords (comma separated)",

// secret: { ... } এর ভিতরে যোগ করো:

    qnaHeading: "Questions for you",
    qnaSubtitle: "Tasin left a few questions. Answer whenever you like ♡",
    qnaAnswerPlaceholder: "Write your answer...",
    qnaAnswerButton: "Send answer",
    qnaAdminLabel: "New question for Tanbin",
    qnaAdminAddNew: "Add question",


  },


  // ============ PERSONALITY TEST ============
  personalityTest: {
    badge: "Personality Quiz",
    title: "What kind of soul are you?",
    intro:
      "15 fun little questions. I'll try to guess something about you as we go — let's see if I'm right.",
    startButton: "Start the quiz",
    resultEyebrow: "The result is in",
    retryButton: "Take it again",

    predictions: {
      thinking: "Hmm... I'm watching the way you choose...",
      dreamy: "Hmm, I sense a dreamer in you...",
      kind: "I'm getting a very kind feeling...",
      chaotic: "There's a little spark of chaos in you, I can tell...",
      creative: "I'm sensing a creative soul...",
      warm: "You feel warm, like the sun...",
      brave: "Something brave is shining through...",
    },

    results: {
      dreamy: {
        emoji: "🌙",
        title: "The Dreamy Soul",
        subtitle: "You live a little in the clouds — and that's beautiful.",
        description:
          "You notice quiet things: the color of a late sky, a song that feels like a memory. You have a soft world inside you, and you make it feel like a safe place for others.",
        traits: ["Imaginative", "Gentle", "Poetic", "Soft-hearted"],
        signoff: "Keep dreaming, Tanbin. The world needs more of it. ♡",
      },
      kind: {
        emoji: "🕊️",
        title: "The Gentle Heart",
        subtitle: "You are the kind of person who notices people.",
        description:
          "You feel things deeply and you carry a quiet kindness that makes everyone around you feel seen. You don't need to be loud to leave a mark — you already do.",
        traits: ["Caring", "Empathetic", "Loyal", "Patient"],
        signoff: "Your kindness is a gift, Tanbin. Never lose it. ♡",
      },
      chaotic: {
        emoji: "⚡",
        title: "The Little Storm",
        subtitle: "You're a spark — a little wild, a little magic.",
        description:
          "You laugh loudly, love fiercely, and are never boring. Some days you're sunshine, some days you're a tiny thunderstorm — and both are beautiful. You make life feel alive.",
        traits: ["Playful", "Energetic", "Honest", "Adventurous"],
        signoff: "Stay wild, Tanbin. It suits you. ♡",
      },
      creative: {
        emoji: "🎨",
        title: "The Quiet Artist",
        subtitle: "You see the world differently — and it's stunning.",
        description:
          "You have a way of turning ordinary moments into something special. You notice colors, feelings, little patterns no one else sees. You're a walking little story.",
        traits: ["Imaginative", "Curious", "Expressive", "Original"],
        signoff: "Keep creating, Tanbin. The world is prettier with you. ♡",
      },
      warm: {
        emoji: "☀️",
        title: "The Warm Sunlight",
        subtitle: "You make people feel at home.",
        description:
          "You're the friend people come to when they need comfort. You listen, you remember little things, and you love in small, steady ways that mean everything. You are so easy to love.",
        traits: ["Warm", "Loyal", "Comforting", "Steady"],
        signoff: "Never forget how much light you bring, Tanbin. ♡",
      },
      brave: {
        emoji: "🔥",
        title: "The Brave One",
        subtitle: "You're stronger than you give yourself credit for.",
        description:
          "You've gone through things quietly and still chose to be soft. That's real strength. You keep going, and you keep being good — that's a rare kind of brave.",
        traits: ["Resilient", "Courageous", "Honest", "Loyal"],
        signoff: "I see you, Tanbin. Keep going — you're doing amazing. ♡",
      },
    },

    questions: [
      {
        id: "q1",
        question: "It's raining and you're home alone. What do you do?",
        options: [
          { id: "q1a", label: "Make tea and watch the rain", emoji: "☕", traits: { dreamy: 2, warm: 1 } },
          { id: "q1b", label: "Dance in it", emoji: "💃", traits: { chaotic: 2, brave: 1 } },
          { id: "q1c", label: "Draw / write something", emoji: "🎨", traits: { creative: 2, dreamy: 1 } },
          { id: "q1d", label: "Call a friend and talk", emoji: "📞", traits: { warm: 2, kind: 1 } },
        ],
      },
      {
        id: "q2",
        question: "Your dream weekend looks like:",
        options: [
          { id: "q2a", label: "Cozy café + a book", emoji: "📖", traits: { dreamy: 2, creative: 1 } },
          { id: "q2b", label: "Roadtrip with friends", emoji: "🚗", traits: { chaotic: 2, brave: 1 } },
          { id: "q2c", label: "Netflix + snacks", emoji: "🍿", traits: { warm: 2, kind: 1 } },
          { id: "q2d", label: "A long walk alone", emoji: "🍃", traits: { dreamy: 1, creative: 2 } },
        ],
      },
      {
        id: "q3",
        question: "When someone is sad, you...",
        options: [
          { id: "q3a", label: "Listen quietly", emoji: "👂", traits: { kind: 2, warm: 1 } },
          { id: "q3b", label: "Make them laugh", emoji: "😂", traits: { chaotic: 2, warm: 1 } },
          { id: "q3c", label: "Send them something sweet", emoji: "🎁", traits: { kind: 2, creative: 1 } },
          { id: "q3d", label: "Sit with them in silence", emoji: "🌙", traits: { warm: 2, dreamy: 1 } },
        ],
      },
      {
        id: "q4",
        question: "Your friends would describe you as:",
        options: [
          { id: "q4a", label: "The dreamer", emoji: "☁️", traits: { dreamy: 2, creative: 1 } },
          { id: "q4b", label: "The sunshine", emoji: "☀️", traits: { warm: 2, kind: 1 } },
          { id: "q4c", label: "The wild one", emoji: "⚡", traits: { chaotic: 2, brave: 1 } },
          { id: "q4d", label: "The listener", emoji: "🕯️", traits: { kind: 2, warm: 1 } },
        ],
      },
      {
        id: "q5",
        question: "You're most afraid of:",
        options: [
          { id: "q5a", label: "Losing people I love", emoji: "💔", traits: { warm: 2, kind: 1 } },
          { id: "q5b", label: "Being ordinary", emoji: "🎭", traits: { brave: 2, chaotic: 1 } },
          { id: "q5c", label: "Not being understood", emoji: "🌫️", traits: { dreamy: 2, creative: 1 } },
          { id: "q5d", label: "Hurting someone", emoji: "🥺", traits: { kind: 2, warm: 1 } },
        ],
      },
      {
        id: "q6",
        question: "Your favorite kind of day is:",
        options: [
          { id: "q6a", label: "Quiet, soft, and slow", emoji: "🌿", traits: { dreamy: 2, kind: 1 } },
          { id: "q6b", label: "Full of plans and people", emoji: "🎉", traits: { chaotic: 2, warm: 1 } },
          { id: "q6c", label: "A creative day", emoji: "✏️", traits: { creative: 2, dreamy: 1 } },
          { id: "q6d", label: "A day with one special person", emoji: "💕", traits: { warm: 2, kind: 1 } },
        ],
      },
      {
        id: "q7",
        question: "Pick a color that feels like you:",
        options: [
          { id: "q7a", label: "Soft pink", emoji: "🌸", traits: { kind: 2, dreamy: 1 } },
          { id: "q7b", label: "Lavender purple", emoji: "💜", traits: { dreamy: 2, creative: 1 } },
          { id: "q7c", label: "Deep red", emoji: "❤️", traits: { brave: 2, chaotic: 1 } },
          { id: "q7d", label: "Sunny yellow", emoji: "🌞", traits: { warm: 2, chaotic: 1 } },
        ],
      },
      {
        id: "q8",
        question: "Your way of loving is:",
        options: [
          { id: "q8a", label: "Quiet, steady, and sure", emoji: "🤍", traits: { kind: 2, warm: 1 } },
          { id: "q8b", label: "Loud, playful, and honest", emoji: "🔥", traits: { chaotic: 2, brave: 1 } },
          { id: "q8c", label: "In little notes and details", emoji: "💌", traits: { creative: 2, kind: 1 } },
          { id: "q8d", label: "All-in, every single day", emoji: "💖", traits: { warm: 2, brave: 1 } },
        ],
      },
      {
        id: "q9",
        question: "When you're overwhelmed, you:",
        options: [
          { id: "q9a", label: "Write it out", emoji: "📝", traits: { creative: 2, dreamy: 1 } },
          { id: "q9b", label: "Talk to someone", emoji: "💬", traits: { warm: 2, kind: 1 } },
          { id: "q9c", label: "Go outside and walk", emoji: "🚶", traits: { brave: 2, dreamy: 1 } },
          { id: "q9d", label: "Blast music / dance", emoji: "🎧", traits: { chaotic: 2, brave: 1 } },
        ],
      },
      {
        id: "q10",
        question: "A perfect gift for you would be:",
        options: [
          { id: "q10a", label: "Handwritten letter", emoji: "📜", traits: { dreamy: 2, kind: 1 } },
          { id: "q10b", label: "A surprise trip", emoji: "✈️", traits: { brave: 2, chaotic: 1 } },
          { id: "q10c", label: "Something I can create with", emoji: "🎨", traits: { creative: 2, dreamy: 1 } },
          { id: "q10d", label: "A whole day together", emoji: "🫶", traits: { warm: 2, kind: 1 } },
        ],
      },
      {
        id: "q11",
        question: "Which little thing makes you happiest?",
        options: [
          { id: "q11a", label: "Sunlight through leaves", emoji: "🌤️", traits: { dreamy: 2, creative: 1 } },
          { id: "q11b", label: "A text from someone you love", emoji: "📱", traits: { warm: 2, kind: 1 } },
          { id: "q11c", label: "Laughing until you can't breathe", emoji: "🤣", traits: { chaotic: 2, warm: 1 } },
          { id: "q11d", label: "Finally finishing something", emoji: "✅", traits: { brave: 2, creative: 1 } },
        ],
      },
      {
        id: "q12",
        question: "Your energy in a room is:",
        options: [
          { id: "q12a", label: "Soft, calm, and quiet", emoji: "🌙", traits: { dreamy: 2, kind: 1 } },
          { id: "q12b", label: "Bright and loud", emoji: "🌟", traits: { chaotic: 2, warm: 1 } },
          { id: "q12c", label: "Warm and safe", emoji: "🕯️", traits: { warm: 2, kind: 1 } },
          { id: "q12d", label: "Quiet but sharp", emoji: "🎯", traits: { brave: 2, creative: 1 } },
        ],
      },
      {
        id: "q13",
        question: "If you were a season, you'd be:",
        options: [
          { id: "q13a", label: "Spring — soft and new", emoji: "🌸", traits: { kind: 2, dreamy: 1 } },
          { id: "q13b", label: "Summer — loud and bright", emoji: "☀️", traits: { chaotic: 2, warm: 1 } },
          { id: "q13c", label: "Autumn — thoughtful and warm", emoji: "🍂", traits: { creative: 2, dreamy: 1 } },
          { id: "q13d", label: "Winter — calm and strong", emoji: "❄️", traits: { brave: 2, kind: 1 } },
        ],
      },
      {
        id: "q14",
        question: "Your favorite kind of silence is:",
        options: [
          { id: "q14a", label: "With someone I love", emoji: "🤍", traits: { warm: 2, kind: 1 } },
          { id: "q14b", label: "Alone with my thoughts", emoji: "🌫️", traits: { dreamy: 2, creative: 1 } },
          { id: "q14c", label: "In nature, listening", emoji: "🌲", traits: { dreamy: 1, brave: 1, creative: 1 } },
          { id: "q14d", label: "I don't like silence much", emoji: "🎶", traits: { chaotic: 2, warm: 1 } },
        ],
      },
      {
        id: "q15",
        question: "If someone described you in one word, you'd want it to be:",
        options: [
          { id: "q15a", label: "Kind", emoji: "🕊️", traits: { kind: 3 } },
          { id: "q15b", label: "Memorable", emoji: "✨", traits: { chaotic: 2, brave: 1, creative: 1 } },
          { id: "q15c", label: "Warm", emoji: "☀️", traits: { warm: 3 } },
          { id: "q15d", label: "Real", emoji: "🌱", traits: { brave: 2, kind: 1 } },
        ],
      },
    ],
  },





  
};