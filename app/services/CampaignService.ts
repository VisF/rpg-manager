import { Campaign } from '../../src/database/domain/Campaign';
import { Encounter } from '../../src/database/domain/Encounter';
import { Npc } from '../../src/database/domain/Npc';
import { campaignRepository } from '../../src/database/repositories/campaignRepository';
import { encounterRepository } from '../../src/database/repositories/encounterRepository';
import { npcRepository } from '../../src/database/repositories/npcRepository';

/**
 * Servicio para gestionar campañas de RPG.
 * Coordina operaciones entre Campaign, NPCs y Encounters.
 */
export class CampaignService {
  /**
   * Crea una nueva campaña
   */
  async createCampaign(campaign: Omit<Campaign, 'id'>): Promise<Campaign> {
    const newCampaign: Campaign = {
      ...campaign,
      npcIds: campaign.npcIds ?? [],
      encounterIds: campaign.encounterIds ?? [],
      isActive: campaign.isActive ?? true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await campaignRepository.insert(newCampaign);
    const campaigns = await campaignRepository.findAll();
    return campaigns[campaigns.length - 1]; // Retorna la última insertada
  }

  /**
   * Obtiene una campaña por ID
   */
  async getCampaignById(id: number): Promise<Campaign | null> {
    return await campaignRepository.findById(id);
  }

  /**
   * Obtiene todas las campañas
   */
  async getAllCampaigns(): Promise<Campaign[]> {
    return await campaignRepository.findAll();
  }

  /**
   * Obtiene todas las campañas activas
   */
  async getActiveCampaigns(): Promise<Campaign[]> {
    return await campaignRepository.getActiveCampaigns();
  }

  /**
   * Actualiza una campaña
   */
  async updateCampaign(id: number, updates: Partial<Campaign>): Promise<void> {
    await campaignRepository.update(id, updates);
  }

  /**
   * Elimina una campaña
   */
  async deleteCampaign(id: number): Promise<void> {
    await campaignRepository.deleteById(id);
  }

  /**
   * Agrega un NPC a una campaña
   */
  async addNpcToCampaign(campaignId: number, npcId: number): Promise<void> {
    // Verifica que el NPC existe
    const npc = await npcRepository.findById(npcId);
    if (!npc) {
      throw new Error(`NPC con id ${npcId} no encontrado`);
    }

    await campaignRepository.addNpc(campaignId, npcId);
  }

  /**
   * Remueve un NPC de una campaña
   */
  async removeNpcFromCampaign(campaignId: number, npcId: number): Promise<void> {
    await campaignRepository.removeNpc(campaignId, npcId);
  }

  /**
   * Obtiene todos los NPCs de una campaña
   */
  async getCampaignNpcs(campaignId: number): Promise<Npc[]> {
    const campaign = await campaignRepository.findById(campaignId);
    if (!campaign) {
      throw new Error(`Campaign con id ${campaignId} no encontrada`);
    }

    const npcIds = campaign.npcIds ?? [];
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
   * Agrega un encuentro a una campaña
   */
  async addEncounterToCampaign(campaignId: number, encounterId: number): Promise<void> {
    // Verifica que el encuentro existe
    const encounter = await encounterRepository.findById(encounterId);
    if (!encounter) {
      throw new Error(`Encounter con id ${encounterId} no encontrado`);
    }

    // Actualiza el encuentro con el campaignId
    await encounterRepository.update(encounterId, { campaignId });

    // Agrega el encuentro a la lista de la campaña
    await campaignRepository.addEncounter(campaignId, encounterId);
  }

  /**
   * Remueve un encuentro de una campaña
   */
  async removeEncounterFromCampaign(campaignId: number, encounterId: number): Promise<void> {
    await campaignRepository.removeEncounter(campaignId, encounterId);
  }

  /**
   * Obtiene todos los encuentros de una campaña
   */
  async getCampaignEncounters(campaignId: number): Promise<Encounter[]> {
    return await encounterRepository.getByCampaignId(campaignId);
  }

  /**
   * Marca una campaña como activa/inactiva
   */
  async toggleCampaignActive(id: number): Promise<void> {
    const campaign = await campaignRepository.findById(id);
    if (!campaign) {
      throw new Error(`Campaign con id ${id} no encontrada`);
    }

    await campaignRepository.update(id, { isActive: !campaign.isActive });
  }
}

export const campaignService = new CampaignService();
