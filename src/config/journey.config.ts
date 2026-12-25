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

  // src/config/journey.config.ts

// ... (আগের części: welcome, forest, doors, spin, cat, version, secret)

  chapters: [
    {
      id: "ch-1",
      number: "01",
      title: "A Beautifully Mature Soul",
      pages: [
        {
          id: "p-1-1",
          title: "The Little Things That Make Tanbin, Tanbin",
          ornament: "✦ ❀ ✦",
          lines: [
            "Some people grow older.",
            "Some people grow wiser.",
            "You belong to the second kind.",
            "",
            "You talk to anyone —",
            "younger, older, or different —",
            "and make them feel respected.",
            "",
            "Maturity isn't about knowing everything.",
            "It's about knowing how to listen,",
            "when to speak, and when to stay.",
          ],
          signature: "— Someone who notices the little things.",
        },
      ],
    },
    {
      id: "ch-2",
      number: "02",
      title: "The Girl Who Carries More Than She Says",
      pages: [
        {
          id: "p-2-1",
          title: "Quiet strength",
          ornament: "❀ ── ✧ ── ❀",
          lines: [
            "Behind that smile, you carry more",
            "than people might imagine.",
            "",
            "Family, problems, small things",
            "that quietly become your responsibility.",
            "",
            "You don't announce how much you do.",
            "You just do it.",
          ],
          signature: "— A reminder that you deserve care too.",
        },
      ],
    },
    {
      id: "ch-3",
      number: "03",
      title: "A Little Anger, A Lot of Charm",
      pages: [
        {
          id: "p-3-1",
          title: "The little storm",
          ornament: "♡ ── ✦ ── ♡",
          lines: [
            "Oh, your anger!",
            "The way you react when something",
            "doesn't go your way —",
            "",
            "somehow, it's adorable.",
            "",
            "You aren't someone who smiles",
            "just to keep everyone comfortable.",
            "You have opinions, boundaries, storms.",
            "And that makes you more interesting.",
          ],
          signature: "— Even your little storms have charm.",
        },
      ],
    },
    {
      id: "ch-4",
      number: "04",
      title: "The Introvert Behind the First Impression",
      pages: [
        {
          id: "p-4-1",
          title: "First impressions",
          ornament: "☾ ✧ ☽",
          lines: [
            "At first, I thought you were a little egoistic.",
            "Perhaps it was the distance,",
            "or simply because I hadn't understood you yet.",
            "",
            "But as we got closer, I realized —",
            "you weren't arrogant.",
            "You were just a little introverted.",
            "",
            "The quietest people",
            "have the most interesting worlds inside.",
          ],
          signature: "— First impressions don't tell the whole story.",
        },
      ],
    },
    {
      id: "ch-5",
      number: "05",
      title: "My Unofficial Life Advisor",
      pages: [
        {
          id: "p-5-1",
          title: "Noticing things",
          ornament: "✧ ── ❀ ── ✧",
          lines: [
            "You have a talent for noticing.",
            "Especially my little mistakes.",
            "",
            "You point out what I could do better.",
            "You share advice, updates, small thoughts",
            "that seem ordinary to you",
            "but make a difference to me.",
            "",
            "You never asked to be a life advisor.",
            "But your opinions have started to matter.",
          ],
          signature: "— From your unofficial student, Tasin.",
        },
      ],
    },
    {
      id: "ch-6",
      number: "06",
      title: "The Random Beginning",
      pages: [
        {
          id: "p-6-1",
          title: "How it started",
          ornament: "⋆｡°✩ ⋆｡°✩ ⋆｡°✩",
          lines: [
            "Some friendships begin with a plan.",
            "Ours didn't.",
            "",
            "No grand introduction.",
            "No shared interest.",
            "Just two strangers",
            "who somehow became familiar.",
            "",
            "Maybe some things don't need an explanation.",
            "Maybe Allah just writes certain people",
            "into our stories.",
          ],
          signature: "— A coincidence that became meaningful.",
        },
      ],
    },
    {
      id: "ch-7",
      number: "07",
      title: "The Art of Being Absent",
      pages: [
        {
          id: "p-7-1",
          title: "The silence",
          ornament: "♡ ───── ☁ ───── ♡",
          lines: [
            "Now, let's talk about your most confusing habit.",
            "Ignoring me.",
            "",
            "Sometimes you reply late.",
            "Sometimes you disappear.",
            "Sometimes it feels like you've forgotten I exist.",
            "",
            "You're busy. You have your own world.",
            "That's understandable.",
            "But a tiny notification once in a while",
            "wouldn't hurt, Tanbin!",
          ],
          signature: "— A slightly annoyed but understanding friend.",
        },
      ],
    },
    {
      id: "ch-8",
      number: "08",
      title: "A Body That Needs a Little More Care",
      pages: [
        {
          id: "p-8-1",
          title: "Take care of yourself",
          ornament: "❀ ☾ ❀",
          lines: [
            "One thing about you deserves extra attention.",
            "You get sick quite often.",
            "",
            "You take care of everyone,",
            "but not always yourself.",
            "",
            "You deserve peaceful mornings,",
            "healthy days, proper rest.",
            "You deserve someone reminding you",
            "to rest, too.",
          ],
          signature: "— Wishing you healthier, happier days.",
        },
      ],
    },
    {
      id: "ch-9",
      number: "09",
      title: "Imperfectly, Uniquely Tanbin",
      pages: [
        {
          id: "p-9-1",
          title: "All the contradictions",
          ornament: "✦ ♡ ✦",
          lines: [
            "You aren't perfect.",
            "You get angry. You go quiet.",
            "You disappear. You're stubborn.",
            "You're confusing. Hard to read.",
            "",
            "But perfection was never the point.",
            "",
            "You're a collection of contradictions,",
            "emotions, and little details.",
            "You're not one adjective.",
            "You're simply Tanbin.",
            "And that is enough.",
          ],
          signature: "— Someone who appreciates you beyond perfection.",
        },
      ],
    },
    {
      id: "ch-10",
      number: "10",
      title: "A Place in Someone's Story",
      pages: [
        {
          id: "p-10-1",
          title: "Becoming important",
          ornament: "☾ ── ♡ ── ☾",
          lines: [
            "I might never explain",
            "how you became such a big part of my world.",
            "",
            "Maybe through conversations.",
            "Maybe through little arguments.",
            "Shared jokes. Random updates.",
            "",
            "You have your world.",
            "I have my imperfections.",
            "We won't always agree.",
            "But we've built something unplanned.",
            "And that's beautiful.",
          ],
          signature: "— Tasin.",
        },
      ],
    },
    {
      id: "ch-11",
      number: "11",
      title: "A Wish for the Girl Behind These Pages",
      pages: [
        {
          id: "p-11-1",
          title: "Dear Tanbin",
          ornament: "❀ ── ✨ ── ❀",
          lines: [
            "I hope life treats you gently.",
            "I hope your worries become smaller",
            "and your health stronger.",
            "",
            "I hope you never lose your kindness.",
            "I hope someone notices your quiet efforts",
            "the way I do.",
            "",
            "Be a little selfish sometimes.",
            "Rest without guilt.",
            "Laugh for no reason.",
            "",
            "You deserve to be happy,",
            "not just responsible.",
          ],
          signature: "— With warm wishes, Tasin.",
        },
      ],
    },
    {
      id: "ch-12",
      number: "12",
      title: "No Special Reason, Just You",
      pages: [
        {
          id: "p-12-1",
          title: "Just you",
          ornament: "♡ ✧ ♡ ✧ ♡",
          lines: [
            "This book was never meant to prove",
            "that you're extraordinary in every way.",
            "",
            "It was written to capture",
            "the little things that make you, you.",
            "",
            "You don't need a special reason",
            "to be appreciated.",
            "You don't need to be perfect",
            "to be valued.",
            "",
            "These pages exist simply because",
            "you are you.",
          ],
          signature: "— Tasin ♡",
        },
      ],
    },
    {
      id: "ch-13",
      number: "13",
      title: "The Night Owl's Little Habits",
      pages: [
        {
          id: "p-13-1",
          title: "Late nights & little addictions",
          ornament: "🌙 ── ✨ ── 🌙",
          lines: [
            "You rarely sleep on time.",
            "The night feels like your quiet little kingdom.",
            "",
            "Somewhere between late-night scrolling,",
            "endless reels, and one more video —",
            "morning arrives before you notice.",
            "",
            "And food? Sometimes you forget it exists.",
            "Sometimes you remember it far too late.",
            "",
            "Please, Tanbin — take care of yourself.",
            "Even owls need rest.",
          ],
          signature: "— From someone who worries about your midnight habits.",
        },
      ],
    },
    {
      id: "ch-14",
      number: "14",
      title: "A Mind Full of Thoughts, A Heart That Stays Quiet",
      pages: [
        {
          id: "p-14-1",
          title: "The thoughts you don't say",
          ornament: "☁ ── ❀ ── ☁",
          lines: [
            "There are so many thoughts in your mind.",
            "So many things you notice.",
            "So many feelings you carry.",
            "",
            "But you don't always share them.",
            "You keep them inside,",
            "smiling like everything is fine.",
            "",
            "You don't have to say everything.",
            "But remember —",
            "you don't have to carry everything alone either.",
          ],
          signature: "— Someone who sees the quiet behind your smile.",
        },
        {
          id: "p-14-2",
          title: "Health & little things",
          ornament: "♡ ── ✿ ── ♡",
          lines: [
            "You forget meals sometimes.",
            "You ignore sleep like it's optional.",
            "You act like your body is invincible.",
            "",
            "But you deserve better than that.",
            "You deserve warm food,",
            "proper rest,",
            "and someone reminding you to drink water.",
            "",
            "Your health isn't a small thing.",
            "Please treat it like something precious.",
          ],
          signature: "— A gentle reminder, with care.",
        },
      ],
    },
    {
      id: "ch-15",
      number: "15",
      title: "Fashion, Playlists & Aesthetic Vibes",
      pages: [
        {
          id: "p-15-1",
          title: "Your aesthetic",
          ornament: "♡ ✧ ♡ ✧ ♡",
          lines: [
            "Your fashion sense is honestly beautiful.",
            "Sometimes nostalgic — soft and old-soul.",
            "Sometimes modern — sharp and trendy.",
            "",
            "You move between both worlds",
            "and make both look like you.",
            "",
            "And your playlist?",
            "Mostly old songs.",
            "The kind that feel like memories",
            "you've never actually lived.",
          ],
          signature: "— Someone who notices your vibe.",
        },
        {
          id: "p-15-2",
          title: "Sci-fi, K-dramas & stories",
          ornament: "✦ ── ☾ ── ✦",
          lines: [
            "You love sci-fi.",
            "You love K-dramas.",
            "You love English movies that pull you",
            "into worlds that feel bigger than this one.",
            "",
            "Stories are your escape.",
            "Dreams are your home.",
            "",
            "And you're also good at studies —",
            "quietly, without needing to prove it.",
            "",
            "A girl who dreams deeply,",
            "thinks endlessly,",
            "and still shines in her own way.",
          ],
          signature: "— Someone who admires every side of you.",
        },
      ],
    },


  ],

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