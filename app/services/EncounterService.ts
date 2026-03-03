import { Encounter } from '../../src/database/domain/Encounter';
import { Monster } from '../../src/database/domain/Monster';
import { Npc } from '../../src/database/domain/Npc';
import { campaignRepository } from '../../src/database/repositories/campaignRepository';
import { encounterRepository } from '../../src/database/repositories/encounterRepository';
import { monsterRepository } from '../../src/database/repositories/monsterRepository';
import { npcRepository } from '../../src/database/repositories/npcRepository';

/**
 * Servicio para gestionar encuentros de RPG.
 * Coordina operaciones entre Encounter, Monsters y NPCs.
 */
export class EncounterService {
  /**
   * Crea un nuevo encuentro
   */
  async createEncounter(encounter: Omit<Encounter, 'id'>): Promise<Encounter> {
    const newEncounter: Encounter = {
      ...encounter,
      monsterIds: encounter.monsterIds ?? [],
      npcIds: encounter.npcIds ?? [],
      status: encounter.status ?? 'planned',
      round: encounter.round ?? 0,
      createdAt: new Date().toISOString()
    };

    await encounterRepository.insert(newEncounter);
    const encounters = await encounterRepository.findAll();
    const created = encounters[encounters.length - 1]; // Retorna el último insertado

    // Si el encuentro pertenece a una campaña, agrégalo
    if (created.campaignId) {
      await campaignRepository.addEncounter(created.campaignId, created.id!);
    }

    return created;
  }

  /**
   * Obtiene un encuentro por ID
   */
  async getEncounterById(id: number): Promise<Encounter | null> {
    return await encounterRepository.findById(id);
  }

  /**
   * Obtiene todos los encuentros
   */
  async getAllEncounters(): Promise<Encounter[]> {
    return await encounterRepository.findAll();
  }

  /**
   * Obtiene encuentros activos
   */
  async getActiveEncounters(): Promise<Encounter[]> {
    return await encounterRepository.getActiveEncounters();
  }

  /**
   * Obtiene encuentros de una campaña
   */
  async getEncountersByCampaign(campaignId: number): Promise<Encounter[]> {
    return await encounterRepository.getByCampaignId(campaignId);
  }

  /**
   * Actualiza un encuentro
   */
  async updateEncounter(id: number, updates: Partial<Encounter>): Promise<void> {
    await encounterRepository.update(id, updates);
  }

  /**
   * Elimina un encuentro
   */
  async deleteEncounter(id: number): Promise<void> {
    // Remueve de la campaña si está asociado
      const encounter = await encounterRepository.findById(id);
    if (encounter?.campaignId) {
      await campaignRepository.removeEncounter(encounter.campaignId, id);
    }

      await encounterRepository.deleteById(id);
  }

  /**
   * Agrega un monstruo a un encuentro
   */
  async addMonsterToEncounter(encounterId: number, monsterId: number): Promise<void> {
    // Verifica que el monstruo existe
      const monster = await monsterRepository.findById(monsterId);
    if (!monster) {
      throw new Error(`Monster con id ${monsterId} no encontrado`);
    }

    await encounterRepository.addMonster(encounterId, monsterId);
  }

  /**
   * Remueve un monstruo de un encuentro
   */
  async removeMonsterFromEncounter(encounterId: number, monsterId: number): Promise<void> {
    await encounterRepository.removeMonster(encounterId, monsterId);
  }

  /**
   * Obtiene todos los monstruos de un encuentro
   */
  async getEncounterMonsters(encounterId: number): Promise<Monster[]> {
    const encounter = await encounterRepository.findById(encounterId);
    if (!encounter) {
      throw new Error(`Encounter con id ${encounterId} no encontrado`);
    }

    const monsterIds = encounter.monsterIds ?? [];
    const monsters: Monster[] = [];

    for (const monsterId of monsterIds) {
      const monster = await monsterRepository.findById(monsterId);
      if (monster) {
        monsters.push(monster);
      }
    }

    return monsters;
  }

  /**
   * Agrega un NPC a un encuentro
   */
  async addNpcToEncounter(encounterId: number, npcId: number): Promise<void> {
    // Verifica que el NPC existe
    const npc = await npcRepository.findById(npcId);
    if (!npc) {
      throw new Error(`NPC con id ${npcId} no encontrado`);
    }

    await encounterRepository.addNpc(encounterId, npcId);
  }

  /**
   * Remueve un NPC de un encuentro
   */
  async removeNpcFromEncounter(encounterId: number, npcId: number): Promise<void> {
    await encounterRepository.removeNpc(encounterId, npcId);
  }

  /**
   * Obtiene todos los NPCs de un encuentro
   */
  async getEncounterNpcs(encounterId: number): Promise<Npc[]> {
    const encounter = await encounterRepository.findById(encounterId);
    if (!encounter) {
      throw new Error(`Encounter con id ${encounterId} no encontrado`);
    }

    const npcIds = encounter.npcIds ?? [];
    const npcs: Npc[] = [];

    for (const npcId of npcIds) {
      const npc = await npcRepository.findById(npcId);
      if (npc) {
        npcs.push(npc);
      }
    }

    return npcs;
  }

  /**
   * Inicia un encuentro (cambia el estado a activo)
   */
  async startEncounter(encounterId: number): Promise<void> {
    await encounterRepository.update(encounterId, { 
      status: 'active',
      round: 1
    });
  }

  /**
   * Avanza una ronda en el encuentro
   */
  async nextRound(encounterId: number): Promise<void> {
    const encounter = await encounterRepository.findById(encounterId);
    if (!encounter) {
      throw new Error(`Encounter con id ${encounterId} no encontrado`);
    }

    const currentRound = encounter.round ?? 0;
    await encounterRepository.update(encounterId, { round: currentRound + 1 });
  }

  /**
   * Completa un encuentro
   */
  async completeEncounter(encounterId: number): Promise<void> {
    await encounterRepository.complete(encounterId);
  }

  /**
   * Calcula el XP total de un encuentro basándose en los monstruos
   */
  async calculateTotalXP(encounterId: number): Promise<number> {
    const monsters = await this.getEncounterMonsters(encounterId);
    // TODO: Implementar cálculo de XP basado en CR de los monstruos
    // Esto requeriría una tabla de conversión CR -> XP
    return 0;
  }
}

export const encounterService = new EncounterService();
