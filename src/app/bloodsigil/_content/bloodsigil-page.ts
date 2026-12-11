/**
 * Copy for the Bloodsigil landing page.
 *
 * The text here is lifted from the page as it stood before the edge-language
 * redesign: same sentences, same typos. Nothing was reworded, corrected or
 * invented — if a claim is not in this file it does not appear on the page.
 *
 * Optional flags are written out on every member (`wip: false`, `more: false`)
 * rather than omitted: `as const` keeps the literal shape of each object, so a
 * flag declared on only one member would be missing from the union type.
 */

export const heroTagline = "A modern reimagining of GMODs Zombie Survival";

export const pullQuote =
  '"The world does not turn the way it used to. A disastrous event caused Time to break down into cursed cycles, each one featuring nights of suffering, paradoxes, and... The Undead. Between these cycles there is a narrow window. A chance to move forward. An opportunity to escape. Yet nobody manages to leave without the sigils."';

export const loreParagraphs = [
  "In the last days preceding the Crimson Eclipse, the world's most accomplished occultists met at the Pale Citadel, a fortress made of moonstone and bone. Under a sky divided by bleeding light they carried out the Rite of Severance, a rite so severe that it required the life essence of one hundred volunteers. It was only through their sacrifice that the first Bloodsigils were awakened from deep in the earth, thus establishing a connection between mortal souls and the superficial force of chaos.",
  "Time itself is shattered and the cycles are reset. The dead come back to life and the living are once again pursued. Only people who are close to the Bloodsigil are able to detect the slight differences between cycles. It emits false premonitions of events which have already happened, are happening, and will happen.",
  "Between gravescapes reality becomes thinner. At these transitional phases there are energy fields which only appear when the arcane energy reaches its peak. It is risky to enter one of them. People who do not keep to the sigil are ripped apart by revenants, while those who are affected by it are made to pursue the living forever.",
];

export const gravescapeLede =
  "Since the collapse, the world has fractured into zones of entrapment. Realities repeating in loops of unending bloodshed. Survivors call them Gravescapes. Arenas where the living must endure and protect... or perish.";

interface Gravescape {
  id: string;
  title: string;
  body: string;
}

export const gravescapes = [
  {
    id: "born-from-collapse",
    title: "Born from Collapse",
    body: "Gravescapes are born from the collapse of once living places. Cities, strongholds, temples. When a place falls, its final energies are absorbed by the Chaos fields, then reshaped into a haunted echo where the last stand of the living replays in endless agony.",
  },
  {
    id: "dominated-by-sigils",
    title: "Dominated by Sigils",
    body: "Every Gravescape is punctured by Arcane Sigils, powerful relics that emerge like splinters of hope. They are not placed, but grow. Called by the suffering embedded in the land. Wherever one rises, a conflict begins.",
  },
  {
    id: "wardens-of-the-dead",
    title: "Wardens of the Dead",
    body: "The undead roam every Gravescape, drawn to the arcane energies. They remember fragments of their former lives, and in the crystalline light they sense a promise unfulfilled, sustained by chaotic energies that warped them.",
  },
] as const satisfies readonly Gravescape[];

export type GravescapeId = (typeof gravescapes)[number]["id"];

export type SigilTone = "blood" | "arcane" | "corrupt";

interface Sigil {
  id: string;
  name: string;
  tone: SigilTone;
  wip?: boolean;
  intro: string;
  effects: readonly string[];
}

export const sigils = [
  {
    id: "bloodsigil",
    name: "Bloodsigil",
    tone: "blood",
    wip: true,
    intro:
      "An origin Arcane sigil. The Chaos fields imbue this crystal with otherworldly powers. Survivors near it feel threatened.",
    effects: [
      "Sacrifice health for trinkets with cursed effects",
      "Temporary arcane abilities that are powerful but unpredictable",
      "Weapon modifications with hidden costs",
    ],
  },
  {
    id: "arcane-sigil",
    name: "Arcane Sigil",
    tone: "arcane",
    wip: false,
    intro:
      "A pure azure crystal radiating protective light. This is a causal object of humanitys' will made manifest to protect and provide.",
    effects: [
      "Provides and Protects, but fragile",
      "The only means of Escaping",
      "A beacon of hope in each Gravescape",
    ],
  },
  {
    id: "corrupted-sigil",
    name: "Corrupted Sigil",
    tone: "corrupt",
    wip: false,
    intro:
      "An outcome of a Fallen Arcane Sigil. It contains weak chaos energy that assists the undead.",
    effects: [
      "Indirectly empowers the undead with necrotic energy",
      "Allows evil undead structures to assist the undead",
      "Purify them. A last chance before the Gravescape is lost.",
    ],
  },
] as const satisfies readonly Sigil[];

export type SigilId = (typeof sigils)[number]["id"];

export const bestiaryLede =
  "The undead are drawn to arcane energies. The chaos energies that dominate warp them into something completely different, granting them powers that disfigure and transform.";

interface BestiaryEntry {
  name: string;
  detail: string;
  more?: boolean;
}

interface BestiaryGroup {
  id: string;
  name: string;
  wip?: boolean;
  boss?: boolean;
  entries: readonly BestiaryEntry[];
}

export const bestiary = [
  {
    id: "basic-infected",
    name: "Basic Infected",
    wip: false,
    boss: false,
    entries: [
      {
        name: "Zombie.",
        detail: "Slow but durable, deals moderate damage",
        more: false,
      },
      { name: "Fast.", detail: "High speed, low health", more: false },
      {
        name: "Creeper.",
        detail: "Supportive, Places spawn point Nests for zombies",
        more: false,
      },
      { name: "+ MORE", detail: "", more: true },
    ],
  },
  {
    id: "evolutions",
    name: "Evolutions",
    wip: true,
    boss: false,
    entries: [
      {
        name: "Martyr.",
        detail:
          "Upon death, releases a burst of energy that heals nearby zombies and damages survivors",
        more: false,
      },
      {
        name: "Tainting.",
        detail: "Covers its claws in chaos energy. + DoT",
        more: false,
      },
      {
        name: "Leaper.",
        detail: "Slightly lower health, can do a leap attack",
        more: false,
      },
      { name: "+ MORE", detail: "", more: true },
    ],
  },
  {
    id: "nightmares",
    name: "Nightmares",
    wip: true,
    boss: true,
    entries: [
      {
        name: "Butcher.",
        detail: "Wields a giant cleaver, fast, and will eat your friends",
        more: false,
      },
      {
        name: "Tickle.",
        detail: "Stretched arms that can attack at a increased range",
        more: false,
      },
      {
        name: "Seethe.",
        detail: "A blackened entity that gives blindness to those it affects",
        more: false,
      },
      { name: "+ MORE", detail: "", more: true },
    ],
  },
] as const satisfies readonly BestiaryGroup[];

interface System {
  id: string;
  index: string;
  name: string;
  body: string;
  note: string;
  wip?: boolean;
}

export const systems = [
  {
    id: "waves",
    index: "01",
    name: "Wave System",
    wip: false,
    body: "Survivors face six waves of escalating undead assault. Each wave brings deadlier strains and more relentless attackers. The horde learns from your tactics, adapting their approach as the night wears on.",
    note: "If the final timer expires, Overtime triggers. The undead grow stronger every minute until extraction or extinction.",
  },
  {
    id: "barricades",
    index: "02",
    name: "Barricade System",
    wip: false,
    body: "Turn the environment against the horde. Prop fortifications, seal entry points, and hold the line against relentless assaults.",
    note: "Engineers raise automated defenses. Alchemists rig traps that slow or detonate the undead. Barricades hold only as long as their foundations stand.",
  },
  {
    id: "economy",
    index: "03",
    name: "Economy & Progression",
    wip: true,
    body: "Every action earns its weight. Destroying undead, healing allies, repairing fortifications, and supporting the team all build your resource pool.",
    note: "The Arsenal Shop offers weapons and equipment for those with enough points. Upgrade your arsenal with scrap, unlock skills to specialize your role, or embrace Ascending to reset your progress for greater challenges and unique rewards.",
  },
  {
    id: "victory",
    index: "04",
    name: "Victory Conditions",
    wip: false,
    body: "Defend the Arcane Sigil through the final assault to open a portal to the next linked Gravescape. The undead claim victory by overwhelming all human resistance and corrupting the sigil itself.",
    note: "The sigils form a network, each one protecting humanity by creating escape routes to other Gravescapes. Endure the Gravescape and be rewarded.",
  },
] as const satisfies readonly System[];

export const closingLine = "Will you carry the curse... Or Break it?";
