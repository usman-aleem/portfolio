// Typed "code editor" tabs shown in the hero. Each line is a list of
// [text, tokenType] pairs; token types map to colours in HeroCodeLine.jsx.
export const HERO_TABS = [
  {
    key: "dart",
    file: "developer.dart",
    lines: [
      [["class ", "kw"], ["Developer ", "type"], ["{", "plain"]],
      [["  final ", "kw"], ["name ", "plain"], ["= ", "plain"], ["'Usman Aleem'", "str"], [";", "plain"]],
      [["  final ", "kw"], ["focus ", "plain"], ["= ", "plain"], ["['Flutter', 'Web', 'GenAI']", "str"], [";", "plain"]],
      [["  bool get ", "kw"], ["openToWork ", "fn"], ["=> ", "plain"], ["true", "kw"], [";", "plain"]],
      [["}", "plain"]],
    ],
  },
  {
    key: "python",
    file: "usman.py",
    lines: [
      [["developer ", "plain"], ["= ", "plain"], ["{", "plain"]],
      [['    "name"', "str"], [": ", "plain"], ['"Usman Aleem"', "str"], [",", "plain"]],
      [['    "stack"', "str"], [": ", "plain"], ['["Flutter", "Python", "JS"]', "str"], [",", "plain"]],
      [['    "learning"', "str"], [": ", "plain"], ['"every single day"', "str"], [",", "plain"]],
      [["}", "plain"]],
      [["print", "fn"], ["(", "plain"], ['"Let\'s build something great"', "str"], [")", "plain"]],
    ],
  },
];

export const HERO_FLOAT_CHIPS = [
  { label: "Flutter", position: "-top-4 -right-3 sm:-right-6", delay: 0 },
  { label: "Python", position: "top-1/2 -left-5 sm:-left-10", delay: 1.2 },
  { label: "GenAI", position: "-bottom-5 right-6", delay: 2.1 },
];

export const HERO_PANELS = [
  { key: "code", label: "Code" },
  { key: "flow", label: "App flow" },
  { key: "deploy", label: "Deploy" },
];

// Animated "request flow" diagram: Flutter app -> backend -> GenAI -> response
export const HERO_FLOW = {
  path: "M70,50 L250,50 L250,120 L400,120 L400,190 L250,190 L250,260 L70,260",
  nodes: [
    { x: 10, y: 26, w: 120, label: "Client", sub: "Flutter / JS" },
    { x: 190, y: 96, w: 120, label: "Backend", sub: "Python / PHP" },
    { x: 360, y: 166, w: 80, label: "GenAI", sub: "LLM API" },
    { x: 10, y: 236, w: 120, label: "Response", sub: "JSON" },
  ],
  chips: [
    { v: "200", l: "status" },
    { v: "JSON", l: "format" },
    { v: "LLM", l: "engine" },
  ],
};

export const HERO_DEPLOY_LINES = [
  { prefix: "$", text: "npm run build" },
  { text: "Optimising for production..." },
  { ok: true, text: "Build complete" },
  { prefix: "$", text: "vercel --prod" },
  { ok: true, text: "Live · azu-wear-store.vercel.app" },
  { prefix: "$", text: "firebase deploy" },
  { ok: true, text: "Live · roz-hisab-c7e71.web.app" },
];
