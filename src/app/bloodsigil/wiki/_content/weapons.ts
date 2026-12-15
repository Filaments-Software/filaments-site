export interface WeaponSlot {
  name: string;
  icon: string;
  example: string;
}

export const weaponSlots: readonly WeaponSlot[] = [
  { name: "Primary", icon: "/images/bloodsigil/m4a1.png", example: "M4A1" },
  { name: "Secondary", icon: "/images/bloodsigil/usp.png", example: "USP" },
  { name: "Melee", icon: "/images/bloodsigil/fists.png", example: "Fists" },
  { name: "Tool", icon: "/images/bloodsigil/hammer.png", example: "Hammer" },
  {
    name: "Consumables",
    icon: "/images/bloodsigil/grenade.png",
    example: "Grenade",
  },
  {
    name: "Deployable",
    icon: "/images/bloodsigil/arsenalcrate.png",
    example: "Arsenal Crate",
  },
];

export interface AmmoType {
  name: string;
  icon: string;
}

export const ammoTypes: readonly AmmoType[] = [
  { name: "Pistol", icon: "/images/bloodsigil/wiki/ammo/pistol.png" },
  { name: "Shotgun", icon: "/images/bloodsigil/wiki/ammo/shotgun.png" },
  { name: "SMG", icon: "/images/bloodsigil/wiki/ammo/smg.png" },
  { name: "Assault", icon: "/images/bloodsigil/wiki/ammo/assault.png" },
  { name: "Sniper", icon: "/images/bloodsigil/wiki/ammo/sniper.png" },
  { name: "Energy", icon: "/images/bloodsigil/wiki/ammo/energy.png" },
  { name: "Scrap", icon: "/images/bloodsigil/wiki/ammo/scrap.png" },
  { name: "Nail", icon: "/images/bloodsigil/wiki/ammo/nail.png" },
  { name: "Medicine", icon: "/images/bloodsigil/wiki/ammo/medicine.png" },
];

export interface CombatLoopEntry {
  title: string;
  side: "humans" | "zombies";
  steps: readonly string[];
  body: string;
}

export const combatLoops: readonly CombatLoopEntry[] = [
  {
    title: "What do I do as a Human?",
    side: "humans",
    steps: ["Survive", "Kill Zombies", "Buy things", "Collaborate"],
    body: "Essentially just stay alive, buy weapons to progress your arsenal or heal your team, and maybe drop nails for your cader. No seriously, drop the nails.",
  },
  {
    title: "and if Im a zombie?",
    side: "zombies",
    steps: ["Die", "Attack cades and eat brains", "Buy Upgrades", "Rally"],
    body: "Be clever and close the distance. Your claws have many uses than just attacking humans, they can bleed, slow, decay cades, and more. Rally together for pushes against the humans, it tends to work better.",
  },
];

export interface WeaponCategory {
  name: string;
  slot: string;
  role: string;
  examples: string;
}

export const weaponCategories: readonly WeaponCategory[] = [
  {
    name: "Pistols",
    slot: "Secondary",
    role: "Mostly semi-auto, cheap and always available. Also kinda bad... well some of them.",
    examples:
      "Peashooter · Glock · USP · Tempest · Waraxe · Deagle · Longarm · Slinger",
  },
  {
    name: "SMGs",
    slot: "Primary",
    role: "Low damage per hit, high volume. Practically a super pistol.",
    examples: "Tosser · Bulletstorm · Silencer · MP5 · MP7",
  },
  {
    name: "Assault rifles",
    slot: "Primary",
    role: "Mid-range lower firerate workhorses.",
    examples:
      "M4A1 · AKBAR · Amigo · Inferno · Quicksilver · Renegade · Stalker · Juggernaut",
  },
  {
    name: "Shotguns",
    slot: "Primary",
    role: "Short range, high burst damage, .12 ga eviserators.",
    examples: "Blaster · Ender · Sweeper · Boomstick",
  },
  {
    name: "Snipers & energy",
    slot: "Primary",
    role: "Slow high power rifles capable of piercing multiple Zombies.",
    examples: "Hunter · Stubber · Quasar · Zeus",
  },
  {
    name: "Melee",
    slot: "Melee",
    role: "Start swinging, melee mains are gonna cry until we add more xddd",
    examples: "Fists · Knife · Crowbar",
  },
  {
    name: "Tools & utility",
    slot: "Utility",
    role: "Not damage first: the Hammer repairs and nails, the Medkit heals, the crates restock, the grenade clears a room.",
    examples: "Hammer · Medkit · Grenade · Arsenal Crate · Resupply Crate",
  },
];

export interface UndeadWeapon {
  weapon: string;
  use: string;
}

export const undeadWeapons: readonly UndeadWeapon[] = [
  { weapon: "Claws", use: "Zombie line" },
  { weapon: "Bone Claws", use: "Skeletal line" },
  { weapon: "Ghoul Claws", use: "Ghoul line" },
  { weapon: "Fast Claws", use: "Fast Zombie line" },
  { weapon: "Wraith Claws", use: "Wraith line" },
  { weapon: "Gunk Claws", use: "Gunk Fiend, Gunk Zombie" },
  { weapon: "Gunk Slam", use: "Gunk Breacher" },
  { weapon: "Poison Claws", use: "Poison line" },
  { weapon: "Charger Slam", use: "Charger line" },
  { weapon: "Bites", use: "the seven headcrabs" },
  { weapon: "Peck", use: "Crow" },
  { weapon: "Butcher's Cleaver", use: "The Butcher, leeches on hit" },
];
