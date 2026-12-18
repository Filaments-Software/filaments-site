export interface StatusEffectMeta {
  label: string;
  value: string;
}

export interface StatusEffectEntry {
  key: string;
  name: string;
  /** Public path to the cropped icon; null renders the placeholder tile. */
  icon: string | null;
  effect: string;
  meta?: readonly StatusEffectMeta[];
}

function statusIcon(name: string): string {
  return `/images/bloodsigil/wiki/status/${name}.png`;
}

export const bloodPerkBuffs: readonly StatusEffectEntry[] = [
  {
    key: "blood_perk_sanguine",
    name: "Sanguine Pact",
    icon: statusIcon("bleed"),
    effect: "Deal 15% more damage.",
    meta: [
      { label: "Cost", value: "20 max health" },
      { label: "Duration", value: "Permanent" },
    ],
  },
  {
    key: "blood_perk_frenzy",
    name: "Frenzied Pulse",
    icon: statusIcon("speed"),
    effect: "Move 12% faster.",
    meta: [
      { label: "Cost", value: "10 max health" },
      { label: "Duration", value: "Permanent" },
    ],
  },
  {
    key: "blood_perk_ironskin",
    name: "Iron Skin Rite",
    icon: statusIcon("shield"),
    effect: "Take 12% less damage.",
    meta: [
      { label: "Cost", value: "15 max health" },
      { label: "Duration", value: "Permanent" },
    ],
  },
  {
    key: "blood_perk_leech",
    name: "Leech Communion",
    icon: statusIcon("soften"),
    effect: "Receive 30% more healing.",
    meta: [
      { label: "Cost", value: "15 max health" },
      { label: "Duration", value: "Permanent" },
    ],
  },
  {
    key: "blood_perk_martyr",
    name: "Martyr's Echo",
    icon: statusIcon("sigil"),
    effect: "Deal 25% more damage, but take 10% more damage.",
    meta: [
      { label: "Cost", value: "25 max health" },
      { label: "Duration", value: "Permanent" },
    ],
  },
];

export const buffs: readonly StatusEffectEntry[] = [
  {
    key: "buff_speed",
    name: "Speed Boost",
    icon: statusIcon("speed"),
    effect: "Move 35% faster.",
    meta: [
      { label: "Duration", value: "10s" },
      { label: "Source", value: "Not currently granted" },
    ],
  },
  {
    key: "buff_gunk_rush",
    name: "Gunk Rush",
    icon: statusIcon("speed"),
    effect: "Zombie self-buff after spewing gunk. Move 15% faster.",
    meta: [
      { label: "Duration", value: "2s" },
      { label: "Source", value: "Gunk line" },
    ],
  },
  {
    key: "buff_throw_windup",
    name: "Winding Up",
    icon: statusIcon("anchor"),
    effect: "While winding up a throw, movement drops to 35%.",
    meta: [
      { label: "Duration", value: "1s" },
      { label: "Source", value: "Zombie ranged wind-up" },
    ],
  },
  {
    key: "knife_buff_speed",
    name: "Knife Speed",
    icon: statusIcon("speed"),
    effect: "Move 5% faster while the knife is drawn.",
    meta: [
      { label: "Duration", value: "While deployed" },
      { label: "Source", value: "Knife" },
    ],
  },
  {
    key: "sigil_human_regen",
    name: "Sigil Regen",
    icon: statusIcon("hsigilregen"),
    effect: "Regenerate 1 health every 3 seconds near an uncorrupted sigil.",
    meta: [
      { label: "Duration", value: "While in range" },
      { label: "Source", value: "Uncorrupted sigil (humans)" },
    ],
  },
  {
    key: "sigil_zombie_regen",
    name: "Corrupted Sigil Regen",
    icon: statusIcon("zsigilregen"),
    effect: "Regenerate 5 health every second near a corrupted sigil.",
    meta: [
      { label: "Duration", value: "While in range" },
      { label: "Source", value: "Corrupted sigil (undead)" },
    ],
  },
  {
    key: "zgas_spawn_shield",
    name: "ZGas Birth",
    icon: statusIcon("shield"),
    effect:
      "Invulnerable after spawning inside toxic gas. Attacking or pouncing ends the shield early.",
    meta: [
      { label: "Duration", value: "3s" },
      { label: "Source", value: "Toxic gas spawn" },
    ],
  },
];

export const debuffs: readonly StatusEffectEntry[] = [
  {
    key: "debuff_wound",
    name: "Wound",
    icon: statusIcon("bleed"),
    effect:
      "Bleeding stack pool. Every 1.5 seconds one stack is consumed and deals 1 damage. Medkits clear wound stacks before restoring health.",
    meta: [
      { label: "Stacks", value: "Up to 256" },
      { label: "Duration", value: "Until stacks run out" },
      { label: "Source", value: "Zombie attacks" },
    ],
  },
  {
    key: "debuff_hinder",
    name: "Hindered",
    icon: statusIcon("anchor"),
    effect: "Movement slowed by a zombie attack: move 35% slower.",
    meta: [
      { label: "Duration", value: "4s (base)" },
      { label: "Source", value: "Zombie attacks" },
    ],
  },
  {
    key: "debuff_soften",
    name: "Softened",
    icon: statusIcon("soften"),
    effect: "Defenses weakened: take 25% more damage.",
    meta: [
      { label: "Duration", value: "5s" },
      { label: "Source", value: "Zombie claws" },
    ],
  },
  {
    key: "debuff_sap",
    name: "Sapped",
    icon: statusIcon("down"),
    effect: "Strength drained: deal 25% less damage.",
    meta: [
      { label: "Duration", value: "6s" },
      { label: "Source", value: "Zombie attacks" },
    ],
  },
  {
    key: "debuff_goop_slow",
    name: "Goop",
    icon: statusIcon("slow"),
    effect: "Slowed by flung goop: move 40% slower.",
    meta: [
      { label: "Duration", value: "2.5s (base)" },
      { label: "Source", value: "Flung goop" },
    ],
  },
  {
    key: "debuff_gunk",
    name: "Gunk",
    icon: statusIcon("soften"),
    effect: "Coated in gunk: +1% damage taken per stack, up to +50%.",
    meta: [
      { label: "Stacks", value: "Up to 50" },
      { label: "Duration", value: "10s (base)" },
      { label: "Source", value: "Gunk and poison attacks" },
    ],
  },
  {
    key: "debuff_enfeeble",
    name: "Enfeebled",
    icon: statusIcon("down"),
    effect: "Zombies hit harder: +1% damage taken per stack, up to +40%.",
    meta: [
      { label: "Stacks", value: "Up to 40" },
      { label: "Duration", value: "10s (base)" },
      { label: "Source", value: "Zombie claws" },
    ],
  },
  {
    key: "debuff_poison",
    name: "Poison",
    icon: statusIcon("bleed"),
    effect:
      "Poison stack pool. Deals 1 damage on application; every 2 seconds consumes up to 3 stacks and deals 1 damage per stack. At 50 stacks, applies Sickness. Medkits also remove poison stacks.",
    meta: [
      { label: "Stacks", value: "Up to 50" },
      { label: "Duration", value: "Until stacks run out" },
      { label: "Source", value: "Poison and gunk attacks" },
    ],
  },
  {
    key: "debuff_sickness",
    name: "Sickness",
    icon: statusIcon("bleed"),
    effect: "Nauseous: move 8% slower and receive 50% less healing.",
    meta: [
      { label: "Duration", value: "5s" },
      { label: "Source", value: "Poison cap, headcrab drain, gunk blasts" },
    ],
  },
  {
    key: "zgas_slow",
    name: "ZGas Slow",
    icon: statusIcon("slow"),
    effect: "Move 50% slower while inside toxic gas. Ends on leaving the gas.",
    meta: [
      { label: "Duration", value: "While in gas" },
      { label: "Source", value: "Toxic gas" },
    ],
  },
  {
    key: "debuff_prey",
    name: "Prey",
    icon: statusIcon("bleed"),
    effect:
      "Marks a bitten survivor as prey. The status itself does not change speed or damage.",
    meta: [
      { label: "Duration", value: "Set by the bite" },
      { label: "Source", value: "Headcrab bite" },
    ],
  },
  {
    key: "debuff_tremor",
    name: "Tremor",
    icon: statusIcon("bleed"),
    effect: "A Wraith or Spectre scream shakes your aim.",
    meta: [
      { label: "Duration", value: "Set by the scream" },
      { label: "Source", value: "Wraith / Spectre scream" },
    ],
  },
  {
    key: "blood_affliction",
    name: "Affliction",
    icon: statusIcon("bleed"),
    effect:
      "The Blood Sigil feeds on you: move 30% slower, deal 15% less damage, take 25% more damage, receive 25% less healing, and take 1 damage every 2 seconds.",
    meta: [
      { label: "Duration", value: "5s" },
      { label: "Source", value: "Blood Sigil insanity" },
    ],
  },
  {
    key: "blood_dread",
    name: "Dread",
    icon: statusIcon("slow"),
    effect: "Move 20% slower and take 15% more damage.",
    meta: [
      { label: "Duration", value: "20s" },
      { label: "Source", value: "Blood Sigil insanity" },
    ],
  },
  {
    key: "blood_whispers",
    name: "Whispers",
    icon: statusIcon("sigil"),
    effect: "An omen from the Blood Sigil. It has no stat penalty of its own.",
    meta: [
      { label: "Duration", value: "8s" },
      { label: "Source", value: "Blood Sigil insanity" },
    ],
  },
  {
    key: "carry_slow",
    name: "Carrying Object",
    icon: statusIcon("grab"),
    effect:
      "Carrying a prop slows you: 6% per stack, up to 60% at 10 stacks. Heavier props add more stacks.",
    meta: [
      { label: "Stacks", value: "1–10 (by mass)" },
      { label: "Duration", value: "While carrying" },
    ],
  },
];
