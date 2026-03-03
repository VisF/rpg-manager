// Npc.ts

export type Alignment =
  | "LG" | "NG" | "CG"
  | "LN" | "N"  | "CN"
  | "LE" | "NE" | "CE";

export type Size =
  | "Fine" | "Diminutive" | "Tiny" | "Small"
  | "Medium" | "Large" | "Huge"
  | "Gargantuan" | "Colossal";

export interface AbilityScores {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface SavingThrows {
  fort: number;
  ref: number;
  will: number;
}

export interface Speed {
  base: number;
  fly?: number;
  swim?: number;
  climb?: number;
  burrow?: number;
  flyManeuverability?: string;
}

export interface Attack {
  name: string;
  attackBonus: number;
  damage: string; // "1d8+4"
  critical?: string; // "19-20/x2"
  type?: string; // slashing, piercing, etc
  range?: string;
  special?: string;
}

export interface Skill {
  name: string;
  bonus: number;
  racialBonus?: number;
  miscBonus?: number;
  isClassSkill?: boolean;
}

export interface Feat {
  name: string;
  description?: string;
}

export interface Trait {
  name: string;
  description?: string;
}

export interface SpecialAbility {
  name: string;
  type: "Ex" | "Su" | "Sp";
  description: string;
}

export interface Spell {
  name: string;
  level: number;
  school?: string;
  prepared?: boolean;
  usesPerDay?: number;
  dc?: number;
}

export interface Spellcasting {
  casterLevel: number;
  concentrationBonus?: number;
  spellResistancePenetration?: number;
  spellsByLevel: {
    [spellLevel: number]: Spell[];
  };
}

export interface GearItem {
  name: string;
  quantity?: number;
  description?: string;
  equipped?: boolean;
  value?: number;
}

export interface CombatStats {
  baseAttackBonus: number;
  cmb?: number;
  cmd?: number;
  initiative: number;
  meleeAttacks?: Attack[];
  rangedAttacks?: Attack[];
  space?: string;
  reach?: string;
}

export interface DefenseStats {
  ac: number;
  touch: number;
  flatFooted: number;
  naturalArmor?: number;
  deflectionBonus?: number;
  dodgeBonus?: number;
  armorBonus?: number;
  shieldBonus?: number;
  damageReduction?: string;
  spellResistance?: number;
  immunities?: string[];
  resistances?: string[];
  weaknesses?: string[];
}

export interface Economy {
  gp?: number;
  sp?: number;
  cp?: number;
  treasure?: string;
}

export interface Npc {
  // Identificación
  id: number;
  name: string;
  race: string;
  class?: string;
  archetype?: string;
  alignment: Alignment;
  deity?: string;

  // Datos básicos
  level: number;
  challengeRating?: string;
  experience?: number;
  size: Size;
  gender?: string;
  age?: number;

  // Descripción narrativa
  description?: string;
  background?: string;
  personality?: string;
  motivation?: string;

  // Stats
  abilityScores: AbilityScores;
  hitPoints: number;
  hitDice?: string;

  // Combate
  speed: Speed;
  combat: CombatStats;
  defense: DefenseStats;
  savingThrows: SavingThrows;

  // Percepción
  perception?: number;
  senses?: string[];
  aura?: string;

  // Skills & Feats
  skills?: Skill[];
  feats?: Feat[];
  traits?: Trait[];

  // Habilidades especiales
  specialAbilities?: SpecialAbility[];

  // Hechicería
  spellcasting?: Spellcasting;

  // Equipo
  gear?: GearItem[];

  // Idiomas
  languages?: string[];

  // Economía
  economy?: Economy;

  // Relaciones
  faction?: string;
  allies?: string[];
  enemies?: string[];

  // Notas para DM
  notes?: string;
}