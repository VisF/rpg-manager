/**
 * Entidad de dominio que representa una Campaña de RPG.
 * Una campaña agrupa NPCs, encuentros y otros elementos de una aventura.
 */
export interface Campaign {
  // Identificación
  id?: number;
  name: string;
  description?: string;

  // Metadata
  masterName?: string; // Nombre del DM/GM
  setting?: string; // Ambientación (ej: "Forgotten Realms", "Greyhawk")
  system?: string; // Sistema de juego (ej: "D&D 5e", "Pathfinder")

  // Relaciones
  npcIds?: number[]; // IDs de NPCs asociados a esta campaña
  encounterIds?: number[]; // IDs de encuentros asociados a esta campaña

  // Fechas
  createdAt?: string;
  updatedAt?: string;

  // Notas
  notes?: string;
  worldNotes?: string; // Notas sobre el mundo/lore
  sessionNotes?: string; // Notas de sesiones

  // Estado
  isActive?: boolean;
  currentSession?: number;
}
