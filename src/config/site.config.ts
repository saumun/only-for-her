// src/config/site.config.ts
export const siteConfig = {
  recipientName: "Tanbin",
  siteTitle: "Tanbin's Little World",
  tagline: "A little world, made just for you.",
  theme: {
    colors: {
      background: "#FFF9F5",
      cream: "#FFF4E9",
      pink: "#F6C9D5",
      rose: "#D98FA5",
      lavender: "#DCD3F5",
      sage: "#C9D8C2",
      sageDeep: "#A8C09F",
      gold: "#D8B879",
      text: "#554650",
      muted: "#9A8490",
      paper: "#FFFDF7",
      ink: "#4A3C45",
      path: "#EAD9C9",
      pathEdge: "#D9C0AC",
    },
  },
  motion: {
    enabled: true,
    reducedMotionRespect: true,
    pageTransition: 0.65,
  },
} as const;