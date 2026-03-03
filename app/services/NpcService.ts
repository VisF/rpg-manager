import { Npc } from '../../src/database/domain/Npc';
import { campaignRepository } from '../../src/database/repositories/campaignRepository';
import { encounterRepository } from '../../src/database/repositories/encounterRepository';
import { npcRepository } from '../../src/database/repositories/npcRepository';

/**
 * Servicio para gestionar NPCs.
 * Coordina operaciones entre NPCs, Campaigns y Encounters.
 */
export class NpcService {
  /**
   * Crea un nuevo NPC
   */
  async createNpc(npc: Omit<Npc, 'id'>): Promise<Npc> {
    // Genera un ID único si no se proporciona
      const allNpcs = await npcRepository.findAll();
    const maxId = allNpcs.reduce((max, n) => Math.max(max, n.id ?? 0), 0);

    const newNpc: Npc = {
      ...npc,
      id: maxId + 1
    };

    await npcRepository.insert(newNpc);
    return newNpc;
  }

  /**
   * Obtiene un NPC por ID
   */
  async getNpcById(id: number): Promise<Npc | null> {
    return await npcRepository.findById(id);
  }

  /**
   * Obtiene todos los NPCs
   */
  async getAllNpcs(): Promise<Npc[]> {
    return await npcRepository.findAll();
  }

  /**
   * Actualiza un NPC
   */
  async updateNpc(id: number, updates: Partial<Npc>): Promise<void> {
    await npcRepository.update(id, updates);
  }

  /**
   * Elimina un NPC
   */
  async deleteNpc(id: number): Promise<void> {
    // Remueve el NPC de todas las campañas
      const campaigns = await campaignRepository.findAll();
    for (const campaign of campaigns) {
      if (campaign.npcIds?.includes(id)) {
        await campaignRepository.removeNpc(campaign.id!, id);
      }
    }

    // Remueve el NPC de todos los encuentros
    const encounters = await encounterRepository.findAll();
    for (const encounter of encounters) {
      if (encounter.npcIds?.includes(id)) {
        await encounterRepository.removeNpc(encounter.id!, id);
      }
    }

  await npcRepository.deleteById(id);
  }

  /**
   * Busca NPCs por nombre
   */
  async searchNpcsByName(name: string): Promise<Npc[]> {
    const allNpcs = await npcRepository.findAll();
    return allNpcs.filter(npc => 
      npc.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  /**
   * Busca NPCs por raza
   */
  async getNpcsByRace(race: string): Promise<Npc[]> {
    const allNpcs = await npcRepository.findAll();
    return allNpcs.filter(npc => 
      npc.race.toLowerCase() === race.toLowerCase()
    );
  }

  /**
   * Busca NPCs por clase
   */
  async getNpcsByClass(className: string): Promise<Npc[]> {
    const allNpcs = await npcRepository.findAll();
    return allNpcs.filter(npc => 
      npc.class?.toLowerCase() === className.toLowerCase()
    );
  }

  /**
   * Busca NPCs por nivel
   */
  async getNpcsByLevel(minLevel: number, maxLevel?: number): Promise<Npc[]> {
    const allNpcs = await npcRepository.findAll();
    return allNpcs.filter(npc => {
      if (maxLevel !== undefined) {
        return npc.level >= minLevel && npc.level <= maxLevel;
      }
      return npc.level >= minLevel;
    });
  }

  /**
   * Busca NPCs por alineamiento
   */
  async getNpcsByAlignment(alignment: string): Promise<Npc[]> {
    const allNpcs = await npcRepository.findAll();
    return allNpcs.filter(npc => 
      npc.alignment === alignment
    );
  }

  /**
   * Busca NPCs por facción
   */
  async getNpcsByFaction(faction: string): Promise<Npc[]> {
    const allNpcs = await npcRepository.findAll();
    return allNpcs.filter(npc => 
      npc.faction?.toLowerCase() === faction.toLowerCase()
    );
  }

  /**
   * Agrega un NPC a una campaña
   */
  async addNpcToCampaign(npcId: number, campaignId: number): Promise<void> {
    const npc = await npcRepository.findById(npcId);
    if (!npc) {
      throw new Error(`NPC con id ${npcId} no encontrado`);
    }

    await campaignRepository.addNpc(campaignId, npcId);
  }

  /**
   * Agrega un NPC a un encuentro
   */
  async addNpcToEncounter(npcId: number, encounterId: number): Promise<void> {
    const npc = await npcRepository.findById(npcId);
    if (!npc) {
      throw new Error(`NPC con id ${npcId} no encontrado`);
    }

    await encounterRepository.addNpc(encounterId, npcId);
  }

  /**
   * Obtiene las campañas de un NPC
   */
  async getNpcCampaigns(npcId: number): Promise<number[]> {
    const campaigns = await campaignRepository.findAll();
    return campaigns
      .filter(campaign => campaign.npcIds?.includes(npcId))
      .map(campaign => campaign.id!);
  }

  /**
   * Obtiene los encuentros de un NPC
   */
  async getNpcEncounters(npcId: number): Promise<number[]> {
    const encounters = await encounterRepository.findAll();
    return encounters
      .filter(encounter => encounter.npcIds?.includes(npcId))
      .map(encounter => encounter.id!);
  }
}

export const npcService = new NpcService();
