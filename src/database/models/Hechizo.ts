// Hechizos.ts

export type SpellSchool =
  | "Abjuration"
  | "Conjuration"
  | "Divination"
  | "Enchantment"
  | "Evocation"
  | "Illusion"
  | "Necromancy"
  | "Transmutation"
  | "Universal";

export type SpellDescriptor =
  | "Acid" | "Air" | "Chaotic" | "Cold" | "Curse"
  | "Darkness" | "Death" | "Disease" | "Earth"
  | "Electricity" | "Emotion" | "Evil" | "Fear"
  | "Fire" | "Force" | "Good" | "Language-Dependent"
  | "Lawful" | "Light" | "Mind-Affecting"
  | "Pain" | "Poison" | "Shadow" | "Sonic"
  | "Water";

export type SpellComponent = "V" | "S" | "M" | "F" | "DF";

export interface SpellSave {
  type?: "Fortitude" | "Reflex" | "Will";
  effect?: string; // negates, half, partial, etc
}

export interface Spell {
  id: string;
  name: string;
  level: number;

  school: SpellSchool;
  subschool?: string;
  descriptors?: SpellDescriptor[];

  castingTime: string;
  components: SpellComponent[];
  materialComponentDescription?: string;

  range: string;
  target?: string;
  area?: string;
  effect?: string;

  duration: string;
  dismissible?: boolean;

  savingThrow?: SpellSave;
  spellResistance?: boolean;

  description: string;

  source?: string; // manual fuente
}

export interface MetamagicEffect {
  name: string;
  levelAdjustment: number;
  description?: string;
}

export interface SpellSlot {
  level: number;
  totalSlots: number;
  usedSlots: number;
  bonusSlots?: number;
}

export interface SpellLevelData {
  level: number;

  // Para lanzadores preparados
  preparedSpells?: Spell[];

  // Para lanzadores espontáneos
  knownSpells?: Spell[];

  spellSlots?: SpellSlot;
}

export interface SpellcastingProgression {
  casterLevel: number;
  concentrationBonus: number;
  castingAbility: "INT" | "WIS" | "CHA";
  spellFailureChance?: number;

  saveDCBase: number; // 10 + nivel + modificador

  progressionType: "Prepared" | "Spontaneous" | "SLA";

  spellLevels: SpellLevelData[];

  // Dominios / escuela especializada
  domains?: string[];
  bloodline?: string;
  patron?: string;
  oppositionSchools?: string[];
  specializedSchool?: SpellSchool;

  metamagicFeats?: MetamagicEffect[];
}