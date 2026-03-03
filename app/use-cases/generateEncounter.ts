import { Encounter } from '../../src/database/domain/Encounter';
import { monsterRepository } from '../../src/database/repositories/monsterRepository';
import { encounterService } from '../services/EncounterService';

/**
 * Caso de uso: Generar un encuentro balanceado
 * Crea encuentros basados en el nivel y tamaño del grupo de jugadores.
 */

export interface GenerateEncounterInput {
  name: string;
  partyLevel: number;
  partySize: number;
  difficulty?: 'trivial' | 'easy' | 'medium' | 'hard' | 'deadly';
  type?: 'combat' | 'social' | 'exploration' | 'mixed';
  campaignId?: number;
  location?: string;
  description?: string;
}

/**
 * Tabla de multiplicadores de XP por dificultad (basado en D&D 5e)
 */
const DIFFICULTY_XP_MULTIPLIERS = {
  trivial: 0.25,
  easy: 0.5,
  medium: 1.0,
  hard: 1.5,
  deadly: 2.0
};

/**
 * Tabla de XP por nivel de personaje (basado en D&D 5e)
 */
const XP_BY_LEVEL: Record<number, { easy: number, medium: number, hard: number, deadly: number }> = {
  1: { easy: 25, medium: 50, hard: 75, deadly: 100 },
  2: { easy: 50, medium: 100, hard: 150, deadly: 200 },
  3: { easy: 75, medium: 150, hard: 225, deadly: 400 },
  4: { easy: 125, medium: 250, hard: 375, deadly: 500 },
  5: { easy: 250, medium: 500, hard: 750, deadly: 1100 },
  6: { easy: 300, medium: 600, hard: 900, deadly: 1400 },
  7: { easy: 350, medium: 750, hard: 1100, deadly: 1700 },
  8: { easy: 450, medium: 900, hard: 1400, deadly: 2100 },
  9: { easy: 550, medium: 1100, hard: 1600, deadly: 2400 },
  10: { easy: 600, medium: 1200, hard: 1900, deadly: 2800 },
  11: { easy: 800, medium: 1600, hard: 2400, deadly: 3600 },
  12: { easy: 1000, medium: 2000, hard: 3000, deadly: 4500 },
  13: { easy: 1100, medium: 2200, hard: 3400, deadly: 5100 },
  14: { easy: 1250, medium: 2500, hard: 3800, deadly: 5700 },
  15: { easy: 1400, medium: 2800, hard: 4300, deadly: 6400 },
  16: { easy: 1600, medium: 3200, hard: 4800, deadly: 7200 },
  17: { easy: 2000, medium: 3900, hard: 5900, deadly: 8800 },
  18: { easy: 2100, medium: 4200, hard: 6300, deadly: 9500 },
  19: { easy: 2400, medium: 4900, hard: 7300, deadly: 10900 },
  20: { easy: 2800, medium: 5700, hard: 8500, deadly: 12700 }
};

/**
 * Genera un encuentro balanceado para un grupo
 */
export async function generateEncounter(input: GenerateEncounterInput): Promise<Encounter> {
  const difficulty = input.difficulty ?? 'medium';
  const type = input.type ?? 'combat';

  // Calcula el presupuesto de XP para el encuentro
  const xpByDifficulty = XP_BY_LEVEL[input.partyLevel] ?? XP_BY_LEVEL[1];
  const xpPerPlayer = Math.floor(
    xpByDifficulty.medium * DIFFICULTY_XP_MULTIPLIERS[difficulty]
  );
  const totalXpBudget = xpPerPlayer * input.partySize;

  // Calcula el CR aproximado del encuentro
  const averageCR = calculateAverageCR(input.partyLevel, difficulty);

  // Crea el encuentro
  const encounter: Omit<Encounter, 'id'> = {
    name: input.name,
    description: input.description ?? `Encuentro de dificultad ${difficulty} para ${input.partySize} jugadores de nivel ${input.partyLevel}`,
    campaignId: input.campaignId,
    type: type,
    difficulty: difficulty,
    location: input.location,
    partyLevel: input.partyLevel,
    partySize: input.partySize,
    totalXP: totalXpBudget,
    cr: averageCR,
    monsterIds: [],
    npcIds: [],
    status: 'planned',
    round: 0,
    createdAt: new Date().toISOString()
  };

  return await encounterService.createEncounter(encounter);
}

/**
 * Genera un encuentro y lo puebla automáticamente con monstruos
 */
export async function generateEncounterWithMonsters(
  input: GenerateEncounterInput
): Promise<Encounter> {
  const encounter = await generateEncounter(input);

  // Obtiene monstruos disponibles
  const availableMonsters = await monsterRepository.findAll();

  if (availableMonsters.length === 0) {
    console.warn('No hay monstruos disponibles para poblar el encuentro');
    return encounter;
  }

  // Selecciona monstruos aleatoriamente
  // TODO: Implementar lógica más sofisticada para seleccionar monstruos basándose en CR
  const numberOfMonsters = Math.max(1, Math.floor(input.partySize / 2));
  const selectedMonsters = [];

  for (let i = 0; i < numberOfMonsters && i < availableMonsters.length; i++) {
    const randomIndex = Math.floor(Math.random() * availableMonsters.length);
    const monster = availableMonsters[randomIndex];
    if (monster.id) {
      selectedMonsters.push(monster.id);
      await encounterService.addMonsterToEncounter(encounter.id!, monster.id);
    }
  }

  return await encounterService.getEncounterById(encounter.id!) ?? encounter;
}

/**
 * Calcula el CR promedio del encuentro basándose en el nivel y dificultad
 */
function calculateAverageCR(partyLevel: number, difficulty: string): string {
  const multipliers = {
    trivial: -2,
    easy: -1,
    medium: 0,
    hard: 1,
    deadly: 2
  };

  const crAdjustment = multipliers[difficulty as keyof typeof multipliers] ?? 0;
  const cr = Math.max(0, partyLevel + crAdjustment);

  // Convierte a formato de CR (fracciones para niveles bajos)
  if (cr === 0) return '1/4';
  if (cr < 1) return '1/2';
  return cr.toString();
}

/**
 * Genera un encuentro rápido de dificultad media
 */
export async function generateQuickEncounter(
  name: string,
  partyLevel: number,
  partySize: number = 4
): Promise<Encounter> {
  return await generateEncounter({
    name,
    partyLevel,
    partySize,
    difficulty: 'medium'
  });
}

/**
 * Genera un encuentro para una campaña específica
 */
export async function generateCampaignEncounter(
  campaignId: number,
  name: string,
  partyLevel: number,
  partySize: number,
  difficulty?: 'trivial' | 'easy' | 'medium' | 'hard' | 'deadly'
): Promise<Encounter> {
  return await generateEncounter({
    name,
    partyLevel,
    partySize,
    difficulty,
    campaignId
  });
}
