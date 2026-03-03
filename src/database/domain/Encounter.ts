/**
 * Entidad de dominio que representa un Encuentro de combate o social.
 * Un encuentro agrupa monstruos, NPCs y define la dificultad del desafío.
 */
export interface Encounter {
  // Identificación
  id?: number;
  name: string;
  description?: string;

  // Pertenencia
  campaignId?: number; // ID de la campaña a la que pertenece

  // Tipo y configuración
  type?: 'combat' | 'social' | 'exploration' | 'mixed';
  difficulty?: 'trivial' | 'easy' | 'medium' | 'hard' | 'deadly';
  location?: string;

  // Participantes
  monsterIds?: number[]; // IDs de monstruos en el encuentro
  npcIds?: number[]; // IDs de NPCs en el encuentro

  // Estadísticas del encuentro
  partyLevel?: number; // Nivel promedio del grupo de jugadores
  partySize?: number; // Número de jugadores
  totalXP?: number; // XP total que otorga
  cr?: string; // Challenge Rating si aplica

  // Estado
  status?: 'planned' | 'active' | 'completed';
  round?: number; // Ronda actual de combate
  notes?: string;

  // Fechas
  createdAt?: string;
  completedAt?: string;
}
