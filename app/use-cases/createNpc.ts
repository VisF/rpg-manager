import { AbilityScores, Alignment, CombatStats, DefenseStats, Npc, SavingThrows, Size, Speed } from '../../src/database/domain/Npc';
import { npcService } from '../services/NpcService';

/**
 * Caso de uso: Crear un nuevo NPC
 * Simplifica la creación de NPCs con valores por defecto razonables.
 */

export interface CreateNpcInput {
  // Datos básicos requeridos
  name: string;
  race: string;
  level: number;

  // Datos opcionales con defaults
  class?: string;
  archetype?: string;
  alignment?: Alignment;
  deity?: string;
  size?: Size;
  gender?: string;
  age?: number;

  // Stats
  abilityScores?: AbilityScores;
  hitPoints?: number;
  hitDice?: string;

  // Descripción
  description?: string;
  background?: string;
  personality?: string;
  motivation?: string;

  // Combate
  speed?: Speed;
  combat?: CombatStats;
  defense?: DefenseStats;
  savingThrows?: SavingThrows;
  perception?: number;

  // Otros
  languages?: string[];
  faction?: string;
  notes?: string;
}

/**
 * Crea un NPC con valores por defecto para campos opcionales
 */
export async function createNpc(input: CreateNpcInput): Promise<Npc> {
  // Valores por defecto para ability scores (arrays de 10)
  const defaultAbilityScores: AbilityScores = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };

  // Valores por defecto para velocidad
  const defaultSpeed: Speed = {
    base: 30
  };

  // Calcula el modificador de constitución para HP
  const conScore = input.abilityScores?.con ?? defaultAbilityScores.con;
  const conModifier = Math.floor((conScore - 10) / 2);
  const defaultHitPoints = input.level * (8 + conModifier); // Asume d8 como hit die promedio

  // Calcula el modificador de Dex para iniciativa
  const dexScore = input.abilityScores?.dex ?? defaultAbilityScores.dex;
  const dexModifier = Math.floor((dexScore - 10) / 2);

  // Combat stats por defecto
  const defaultCombat: CombatStats = {
    baseAttackBonus: Math.floor(input.level * 0.75), // BAB medio
    initiative: dexModifier,
    cmb: Math.floor(input.level * 0.75),
    cmd: 10 + Math.floor(input.level * 0.75) + dexModifier
  };

  // Defense stats por defecto
  const defaultDefense: DefenseStats = {
    ac: 10 + dexModifier,
    touch: 10 + dexModifier,
    flatFooted: 10
  };

  // Saving throws por defecto
  const wisScore = input.abilityScores?.wis ?? defaultAbilityScores.wis;
  const wisModifier = Math.floor((wisScore - 10) / 2);
  const defaultSavingThrows: SavingThrows = {
    fort: Math.floor(input.level / 3) + conModifier,
    ref: Math.floor(input.level / 3) + dexModifier,
    will: Math.floor(input.level / 3) + wisModifier
  };

  // Genera un ID único
  const allNpcs = await npcService.getAllNpcs();
  const maxId = allNpcs.reduce((max, npc) => Math.max(max, npc.id ?? 0), 0);

  const npc: Npc = {
    id: maxId + 1,
    name: input.name,
    race: input.race,
    level: input.level,
    class: input.class,
    archetype: input.archetype,
    alignment: input.alignment ?? 'N',
    deity: input.deity,
    size: input.size ?? 'Medium',
    gender: input.gender,
    age: input.age,
    description: input.description,
    background: input.background,
    personality: input.personality,
    motivation: input.motivation,
    abilityScores: input.abilityScores ?? defaultAbilityScores,
    hitPoints: input.hitPoints ?? defaultHitPoints,
    hitDice: input.hitDice ?? `${input.level}d8`,
    speed: input.speed ?? defaultSpeed,
    combat: input.combat ?? defaultCombat,
    defense: input.defense ?? defaultDefense,
    savingThrows: input.savingThrows ?? defaultSavingThrows,
    perception: input.perception ?? wisModifier,
    languages: input.languages ?? ['Common'],
    faction: input.faction,
    notes: input.notes
  };

  return await npcService.createNpc(npc);
}

/**
 * Crea un NPC rápido con valores mínimos
 */
export async function createQuickNpc(
  name: string,
  race: string,
  level: number = 1
): Promise<Npc> {
  return await createNpc({ name, race, level });
}

/**
 * Crea un NPC con stats personalizados
 */
export async function createNpcWithStats(
  name: string,
  race: string,
  level: number,
  str: number,
  dex: number,
  con: number,
  int: number,
  wis: number,
  cha: number
): Promise<Npc> {
  const abilityScores: AbilityScores = { str, dex, con, int, wis, cha };
  return await createNpc({ name, race, level, abilityScores });
}
