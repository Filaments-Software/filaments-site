export type SigilTone = "arcane" | "corrupted" | "blood";

export interface SigilMechanic {
  label: string;
  value: string;
}

export interface SigilCardData {
  key: SigilTone;
  name: string;
  alias: string;
  /** Alias colour, matching the art. */
  tone: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  description: string;
  mechanics: readonly SigilMechanic[];
}

export const sigils: readonly SigilCardData[] = [
  {
    key: "arcane",
    name: "Arcane Sigils",
    alias: "Protect them at all costs",
    tone: "text-wiki-blue-bright",
    image: "/images/bloodsigil/wiki/sigils/arcane-sigil.webp",
    imageWidth: 510,
    imageHeight: 1024,
    description:
      "Humanities' will made manifest. Its the main objective for the survivors of the gravescapes. It provides health, sometimes some resources, and the main way of escape. If you have none of these untainted, you cannot leave.",
    mechanics: [
      { label: "Corrupted by", value: "Undead" },
      { label: "Aura", value: "Human regen" },
      { label: "Ends", value: "Escape portal" },
    ],
  },
  {
    key: "corrupted",
    name: "Corrupted Sigils",
    alias: "Empowers the undead",
    tone: "text-wiki-green",
    image: "/images/bloodsigil/wiki/sigils/corrupted-sigil.webp",
    imageWidth: 601,
    imageHeight: 1154,
    description:
      "A Twisted, Tainted, Broken variant of the Arcane Sigil. When the undead break an Arcane Sigil, it empowers themselves against the survivors. From it they gain strength and the means to create wicked constructs of Chaos.",
    mechanics: [
      { label: "Corrupted by", value: "Undead melee" },
      { label: "Restored by", value: "Human melee" },
      { label: "Aura", value: "Undead regen" },
      { label: "Supports", value: "Undead constructs" },
    ],
  },
  {
    key: "blood",
    name: "The Blood Sigil",
    alias: "Parasitic Divination",
    tone: "text-wiki-red-bright",
    image: "/images/bloodsigil/wiki/sigils/blood-sigil.webp",
    imageWidth: 510,
    imageHeight: 1024,
    description:
      "A Primordial Arcane Sigil. Not much is known from this terrible object, however it whispers power in exchange for destruction. When approached, it feels like it scratches your skull with thoughts of premonitions, threats, and promises.",
    mechanics: [
      { label: "Function", value: "Wants to trade" },
      { label: "Cost", value: "Soul (Max Health)" },
      { label: "Risk", value: "Insanity" },
    ],
  },
];
