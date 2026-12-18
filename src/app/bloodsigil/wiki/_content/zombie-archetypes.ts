export type ZombieRole =
  "destruction" | "support" | "assault" | "bosses" | "others";

export interface ZombieRoleInfo {
  key: ZombieRole;
  /** The matching section key in the page's `headings` export. */
  lede: string;
}

export const zombieRoleInfo: readonly ZombieRoleInfo[] = [
  {
    key: "destruction",
    lede: "These types specialize in having a heafty bill of health and deal decent damage to barricades.",
  },
  {
    key: "support",
    lede: "Not built to win alone. These ones debuff the humans or set up the rest of the undead in equal measure.",
  },
  {
    key: "assault",
    lede: "Fast and agile, these ones have tactics in mind to attack quickly or in your blind spots.",
  },
  {
    key: "bosses",
    lede: "These ones arent your normal cut of the mill zombies. These ones are dangerous, dont fall easily, and are your worst nightmares. Their abilities can empower themselves or the undead. Demibosses are miniature variants.",
  },
  {
    key: "others",
    lede: "These ones are either versatile, misfits of the cast, or serve a highly specific purpose.",
  },
];

export interface ZombieMechanic {
  label: string;
  value: string;
}

export interface ZombieVariant {
  name: string;
  wave: number;
}

export interface ZombieArchetype {
  key: string;
  name: string;
  /** What the undead call it, shown beside the archetype name. */
  alias: string;
  role: ZombieRole;
  /** Class selection art. Empty while an archetype has no card of its own. */
  image: string;
  /** Art that is not a class selection card carries its own dimensions. */
  imageWidth?: number;
  imageHeight?: number;
  /** Wave the archetype opens at, or null while it has no definition yet. */
  unlockWave: number | null;
  /**
   * Later forms of the same archetype, listed inside the card. Upgrades keep
   * the archetype: they are the same body, unlocked higher up the wave ladder.
   */
  variants: readonly ZombieVariant[];
  /** Bosses and demibosses share a section but do not share a tier. */
  tier?: "demiboss" | "boss";
  mechanics: readonly ZombieMechanic[];
  description: string;
  /** Flip to true to mark an archetype as unfinished in the page. */
  wip: boolean;
}

export const zombieArchetypes: readonly ZombieArchetype[] = [
  {
    key: "fresh",
    name: "Fresh",
    alias: "",
    role: "assault",
    image: "/images/bloodsigil/wiki/zombies/baldzombie.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 1,
    variants: [],
    mechanics: [
      { label: "LMB", value: "Claws" },
      { label: "Shift", value: "Sprint" },
    ],
    description:
      "A freshly dead, converted human. They can sprint, but are really weak.",
    wip: false,
  },
  {
    key: "fast-zombie",
    name: "Fast Zombie",
    alias: "",
    role: "assault",
    image: "/images/bloodsigil/wiki/zombies/fastzombie.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 3,
    variants: [
      { name: "Violator", wave: 5 },
      { name: "Crimson Render", wave: 6 },
    ],
    mechanics: [
      { label: "LMB", value: "Fast Claws" },
      { label: "RMB", value: "Pounce" },
      { label: "On hit", value: "Wound" },
    ],
    description:
      "A decrepid withered zombie that is mainly made up of strips of muscle and tendon, abandoning everything else for speed.",
    wip: false,
  },
  {
    key: "wraith",
    name: "Wraith",
    alias: "",
    role: "assault",
    image: "/images/bloodsigil/wiki/zombies/transparent-stalker.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 2,
    variants: [
      { name: "Tormented Wraith", wave: 3 },
      { name: "Spectre", wave: 5 },
    ],
    mechanics: [
      { label: "LMB", value: "Claws" },
      { label: "On hit", value: "Sap" },
      { label: "Look", value: "Translucent" },
    ],
    description:
      "Dont blink or you'll miss it. This zombie can go almost invisible when still and slightly more when moving. They always try to ambush you from behind, so watch your back.",
    wip: false,
  },
  {
    key: "headcrab",
    name: "Headcrab",
    alias: "",
    role: "support",
    image: "/images/bloodsigil/wiki/zombies/headcrab.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 1,
    variants: [
      { name: "Fast Headcrab", wave: 2 },
      { name: "Brood Crab", wave: 4 },
      { name: "Poison Headcrab", wave: 4 },
      { name: "Bloodsucker Headcrab", wave: 4 },
      { name: "Carrion Headcrab", wave: 6 },
      { name: "Barbed Headcrab", wave: 6 },
    ],
    mechanics: [
      { label: "LMB", value: "Pounce" },
      { label: "RMB", value: "Call" },
      { label: "R", value: "Burrow" },
      { label: "On hit", value: "Wound and sap" },
      { label: "Profile", value: "Low, hard to hit" },
    ],
    description:
      "Looks like a mutated tick, so the point it has fangs and a maw that could fit a head. They can surprising pounce far for their size and are small enough to squeeze in tight spaces.",
    wip: false,
  },
  {
    key: "ghoul",
    name: "Ghoul",
    alias: "",
    role: "support",
    image: "/images/bloodsigil/wiki/zombies/ghoul.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 1,
    variants: [
      { name: "Elder Ghoul", wave: 2 },
      { name: "Noxious Ghoul", wave: 4 },
    ],
    mechanics: [
      { label: "LMB", value: "Ghoul Claws" },
      { label: "On hit", value: "Wound" },
      { label: "Leg hits", value: "Hinder" },
    ],
    description:
      "A zombie that had been decaying awhile, their innards liquifying and filled with rot. They've been seen flinging goop that sickens and infects whatever it touches.",
    wip: false,
  },
  {
    key: "flesh-creeper",
    name: "Flesh Creeper",
    alias: "",
    role: "support",
    image: "/images/bloodsigil/wiki/zombies/fleshcreeper.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 2,
    variants: [{ name: "Flesh Weaver", wave: 4 }],
    mechanics: [
      { label: "LMB", value: "Head Smash" },
      { label: "RMB", value: "Pounce" },
      { label: "Q", value: "Nest" },
      { label: "On hit", value: "Soften" },
    ],
    description:
      "A monstrous insect creature that looks like it as if its some sort of dog, except... alien. Strange coincedence we see them close to group of Zombies.",
    wip: false,
  },
  {
    key: "gunk-fiend",
    name: "Gunk Fiend",
    alias: "",
    role: "support",
    image: "/images/bloodsigil/wiki/zombies/gunk.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 1,
    variants: [
      { name: "Gunk Zombie", wave: 3 },
      { name: "Gunk Breacher", wave: 5 },
    ],
    mechanics: [
      { label: "LMB", value: "Gunk Claws" },
      { label: "On hit", value: "Soften and sap" },
      { label: "Leg hits", value: "Hinder" },
    ],
    description:
      "You can smell the ooze before you can see them. This one is covered with a substance extruding from its body, it pushes it out like its nothing but upon contact with a surface instantly becomes molasses.",
    wip: false,
  },
  {
    key: "zombie",
    name: "Zombie",
    alias: "",
    role: "destruction",
    image: "/images/bloodsigil/wiki/zombies/zombie-classic.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 1,
    variants: [
      { name: "Brood Zombie", wave: 3 },
      { name: "Eradicator", wave: 5 },
      { name: "Annihilator", wave: 6 },
    ],
    mechanics: [
      { label: "LMB", value: "Claws" },
      { label: "On hit", value: "Wound, heavy" },
      { label: "Leg hits", value: "Hinder" },
    ],
    description:
      "A dead human or fallen one that eventually is transformed into... this. Its hands deformed and its body oozing blood constantly. What happened to this person?",
    wip: false,
  },
  {
    key: "skeletal-walker",
    name: "Skeletal Walker",
    alias: "",
    role: "destruction",
    image: "/images/bloodsigil/wiki/zombies/SKELETON.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 1,
    variants: [{ name: "Skeletal Shambler", wave: 4 }],
    mechanics: [
      { label: "LMB", value: "Bone Claws" },
      { label: "On hit", value: "Wound" },
      { label: "Leg hits", value: "Hinder" },
      { label: "Pressure", value: "Bleed and poison resisted" },
    ],
    description:
      "Like out of a fiction, this bony one is animated and alive. We dont know how, but its speculated that its driven by Chaos energies acting like muscles.",
    wip: false,
  },
  {
    key: "poison-zombie",
    name: "Poison Zombie",
    alias: "",
    role: "destruction",
    image: "/images/bloodsigil/wiki/zombies/poison.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 4,
    variants: [
      { name: "Chem Fiend", wave: 5 },
      { name: "Wild Poison Zombie", wave: 6 },
    ],
    mechanics: [
      { label: "LMB", value: "Poison Claws" },
      { label: "On hit", value: "Sap and wound" },
      { label: "Leg hits", value: "Hinder" },
    ],
    description:
      "A bloated, headcrab-ridden tank that was injected with so much of its poison, that it concentrates in and around them, getting any of it on you is toxic.",
    wip: false,
  },
  {
    key: "charger",
    name: "Charger",
    alias: "",
    role: "destruction",
    image: "/images/bloodsigil/wiki/zombies/charger.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: 4,
    variants: [{ name: "Chem Charger", wave: 6 }],
    mechanics: [
      { label: "LMB", value: "Charger Slam" },
      { label: "RMB", value: "Pounce" },
      { label: "On hit", value: "Soften" },
      { label: "Leg hits", value: "Hinder" },
    ],
    description:
      "A unique type that really like charging and hitting things at full speed. It seems the soldiers they once were are also hard-headed.",
    wip: false,
  },
  {
    key: "bilemire",
    name: "Bilemire",
    alias: "",
    role: "bosses",
    image: "/images/bloodsigil/wiki/zombies/bilemire.png",
    unlockWave: null,
    variants: [],
    tier: "demiboss",
    mechanics: [
      { label: "LMB", value: "Puke" },
      { label: "RMB", value: "Slowing bile" },
      { label: "On damage", value: "Poison spray" },
      { label: "On death", value: "Poison burst" },
    ],
    description:
      "A lesser version of the Puke Pus, still capable of making people miserable.\nIt's capable of vomiting chunks of poison puke at a time making it fairly dangerous.",
    wip: false,
  },
  {
    key: "darkmare",
    name: "Darkmare",
    alias: "",
    role: "bosses",
    image: "/images/bloodsigil/wiki/zombies/darkmare.webp",
    unlockWave: null,
    variants: [],
    tier: "demiboss",
    mechanics: [
      { label: "LMB", value: "Nightmare claws" },
      { label: "RMB", value: "Quick claw" },
      { label: "Shift", value: "Shadow run, burst" },
      { label: "Consecutive hits", value: "Harder each time" },
    ],
    description:
      "A somewhat similar but weaker version of the Nightmare, still dangerous in its own right.",
    wip: false,
  },
  {
    key: "the-butcher",
    name: "The Butcher",
    alias: "Cleaver",
    role: "bosses",
    image: "/images/bloodsigil/wiki/zombies/the-butcher.webp",
    unlockWave: null,
    variants: [],
    tier: "boss",
    mechanics: [
      { label: "LMB", value: "Leeching slice" },
      { label: "On hit", value: "Builds rage" },
      { label: "RMB", value: "Throw knife" },
      { label: "R", value: "Enrage" },
    ],
    description:
      "A vengeful one that gets hungry for bloodlust and for eating your friends. It swings and runs fast. Watch out as this one will ambush you quickly if you dont check your corners.",
    wip: false,
  },
  {
    key: "the-tickle",
    name: "The Tickle Monster",
    alias: "Elastic reach",
    role: "bosses",
    image: "/images/bloodsigil/wiki/zombies/the-tickle.webp",
    unlockWave: null,
    variants: [],
    tier: "boss",
    mechanics: [
      { label: "LMB", value: "Elastic claws" },
      { label: "RMB", value: "Tickle" },
      { label: "Against props", value: "Bonus damage" },
    ],
    description:
      "This abomination of arms are slender, strong and extremely long. It can reach a long ways away, sitting in cover while it whittles down your defences.",
    wip: false,
  },
  {
    key: "the-nightmare",
    name: "The Nightmare",
    alias: "Shadow run",
    role: "bosses",
    image: "/images/bloodsigil/wiki/zombies/chapel.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: null,
    variants: [],
    tier: "boss",
    mechanics: [
      { label: "LMB", value: "Nightmare claws" },
      { label: "RMB", value: "Quick claw" },
      { label: "Shift", value: "Shadow run, burst" },
      { label: "Consecutive hits", value: "Harder each time" },
    ],
    description:
      "A rare mutation that stopped being a zombie and became a shape. It can move fast, hit hard, blind and has quite a bit of HP to match.",
    wip: false,
  },
  {
    key: "crow",
    name: "Crow",
    alias: "",
    role: "others",
    image: "/images/bloodsigil/wiki/zombies/crow.png",
    imageWidth: 1080,
    imageHeight: 1080,
    unlockWave: null,
    variants: [],
    mechanics: [
      { label: "LMB", value: "Peck" },
      { label: "RMB", value: "Caw" },
      { label: "Flight", value: "Space, Ctrl" },
    ],
    description:
      "In the calm annoying caws and flutters surround you, warning you of the impending doom.",
    wip: false,
  },
];
