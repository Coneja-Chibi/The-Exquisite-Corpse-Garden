import roleCallIngredients from './ingredients-rc.mjs';

export default [
  {
    id: "egregore",
    edition: "st",
    editionDescription: "SillyTavern edition with bundled display rules and a Quick Reply memory dashboard.",
    guideUrl: "#/guide/st",
    quickRepliesSource: "editions/st/plot-2.0-quick-replies.json",
    additionalEditions: [{
      id: "rc",
      plot: "2.0",
      ingredients: roleCallIngredients,
      source: "editions/rc/plot-2.0.json",
      regexSource: "editions/rc/plot-2.0-regex-refresh.json",
      description: "Keeps story notes between replies, including secrets, people, beliefs and unfinished threads. Read or correct them in RoleCall’s Macros tab.",
      guideUrl: "#/guide/rc",
    }],
    changelogUrl: "data/changelog/egregore.json",
    name: "Parasocial",
    shareSlug: "parasocial",
    socialImage: "assets/parasocial-cover.png",
    socialImageAlt: "Lit rooms in a pixel-art townhouse and conservatory at dusk",
    plot: "2.0",
    sprite: "watcher-hellebore",
    seedIcon: "assets/parasocial-window.png",
    seedArt: "assets/parasocial-hellebore.png",
    source: "editions/st/plot-2.0.json",
    regexSource: "editions/st/plot-2.0-regex.json",
    tagline: "Lives of their own.",
    packetCaption: "Goals, beliefs & secrets",
    description:
      "A roleplay preset for characters with their own goals, beliefs, and secrets. They act on what they know and carry the consequences into later scenes.",
    testedOn: ["Gemini 4", "DeepSeek 4", "Claude Opus 4.6-5.5"],
    notes:
      "A playground for experiments, not a promise of perfect model behavior. Other models can use the preset, but have not been tested by the author.",
    ingredients: roleCallIngredients.map(ingredient => ({
      ...ingredient,
      description: {
        cognition: 'Characters interpret what they hear and judge it against what they know. The assessment can show competing explanations and why a character favors one.',
        causal: 'The ST memory ledger keeps events and claims in separate records. Each claim links a character’s account to the relevant event. Open the Quick Reply dashboard to read the saved records.',
      }[ingredient.id] ?? ingredient.description,
    })),
    gallery: [
      [
        "missing-seed-knowledge.png",
        "Knowledge & secrets",
        "An undiscovered secret and Ivo’s mistaken belief about the seed.",
      ],
      [
        "missing-seed-attention.png",
        "Greek Chorus",
        "Mara and Ivo respond differently to an empty seed packet.",
      ],
      [
        "missing-seed-objectives.png",
        "NPC objectives",
        "Mara wants to finish the inventory while Ivo looks for the missing seed.",
      ],
      [
        "missing-seed-cognition.png",
        "Cognition",
        "Ivo weighs two explanations for the missing seed.",
      ],
      [
        "missing-seed-pacing.png",
        "Narrative pacing",
        "The search is unfinished and the shop is about to close.",
      ],
    ],
  },
];
