import { Campaign } from '../domain/Campaign';
import { Repository } from '../utils/repository';

export class CampaignRepository extends Repository<Campaign> {
  constructor() {
    super('campaign');
  }

  async insert(campaign: Campaign): Promise<void> {
    await this.run(
      `INSERT INTO campaign
      (name, description, masterName, setting, system, npcIds, encounterIds, 
       createdAt, updatedAt, notes, worldNotes, sessionNotes, isActive, currentSession)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        campaign.name,
        campaign.description ?? null,
        campaign.masterName ?? null,
        campaign.setting ?? null,
        campaign.system ?? null,
        JSON.stringify(campaign.npcIds ?? []),
        JSON.stringify(campaign.encounterIds ?? []),
        campaign.createdAt ?? new Date().toISOString(),
        campaign.updatedAt ?? new Date().toISOString(),
        campaign.notes ?? null,
        campaign.worldNotes ?? null,
        campaign.sessionNotes ?? null,
        campaign.isActive ? 1 : 0,
        campaign.currentSession ?? 1
      ]
    );

    console.log("Campaign insertada correctamente");
  }

  async update(id: number, campaign: Partial<Campaign>): Promise<void> {
    const sets: string[] = [];
    const values: (string | number | null)[] = [];

    if (campaign.name !== undefined) {
      sets.push('name = ?');
      values.push(campaign.name);
    }
    if (campaign.description !== undefined) {
      sets.push('description = ?');
      values.push(campaign.description);
    }
    if (campaign.masterName !== undefined) {
      sets.push('masterName = ?');
      values.push(campaign.masterName);
    }
    if (campaign.setting !== undefined) {
      sets.push('setting = ?');
      values.push(campaign.setting);
    }
    if (campaign.system !== undefined) {
      sets.push('system = ?');
      values.push(campaign.system);
    }
    if (campaign.npcIds !== undefined) {
      sets.push('npcIds = ?');
      values.push(JSON.stringify(campaign.npcIds));
    }
    if (campaign.encounterIds !== undefined) {
      sets.push('encounterIds = ?');
      values.push(JSON.stringify(campaign.encounterIds));
    }
    if (campaign.notes !== undefined) {
      sets.push('notes = ?');
      values.push(campaign.notes);
    }
    if (campaign.worldNotes !== undefined) {
      sets.push('worldNotes = ?');
      values.push(campaign.worldNotes);
    }
    if (campaign.sessionNotes !== undefined) {
      sets.push('sessionNotes = ?');
      values.push(campaign.sessionNotes);
    }
    if (campaign.isActive !== undefined) {
      sets.push('isActive = ?');
      values.push(campaign.isActive ? 1 : 0);
    }
    if (campaign.currentSession !== undefined) {
      sets.push('currentSession = ?');
      values.push(campaign.currentSession);
    }

    // Siempre actualizar updatedAt
    sets.push('updatedAt = ?');
    values.push(new Date().toISOString());

    if (sets.length === 0) return;

    values.push(id);
    await this.run(
      `UPDATE ${this.tableName} SET ${sets.join(', ')} WHERE id = ?`,
      values
    );
  }

  /**
   * Agrega un NPC a la campaña
   */
  async addNpc(campaignId: number, npcId: number): Promise<void> {
    const campaign = await this.findById(campaignId);
    if (!campaign) {
      throw new Error(`Campaign with id ${campaignId} not found`);
    }

    const npcIds = campaign.npcIds ?? [];
    if (!npcIds.includes(npcId)) {
      npcIds.push(npcId);
      await this.update(campaignId, { npcIds });
    }
  }

  /**
   * Remueve un NPC de la campaña
   */
  async removeNpc(campaignId: number, npcId: number): Promise<void> {
    const campaign = await this.findById(campaignId);
    if (!campaign) {
      throw new Error(`Campaign with id ${campaignId} not found`);
    }

     const npcIds = (campaign.npcIds ?? []).filter((id: number) => id !== npcId);
    await this.update(campaignId, { npcIds });
  }

  /**
   * Agrega un encuentro a la campaña
   */
  async addEncounter(campaignId: number, encounterId: number): Promise<void> {
    const campaign = await this.findById(campaignId);
    if (!campaign) {
      throw new Error(`Campaign with id ${campaignId} not found`);
    }

    const encounterIds = campaign.encounterIds ?? [];
    if (!encounterIds.includes(encounterId)) {
      encounterIds.push(encounterId);
      await this.update(campaignId, { encounterIds });
    }
  }

  /**
   * Remueve un encuentro de la campaña
   */
  async removeEncounter(campaignId: number, encounterId: number): Promise<void> {
    const campaign = await this.findById(campaignId);
    if (!campaign) {
      throw new Error(`Campaign with id ${campaignId} not found`);
    }

     const encounterIds = (campaign.encounterIds ?? []).filter((id: number) => id !== encounterId);
    await this.update(campaignId, { encounterIds });
  }

  /**
   * Obtiene todas las campañas activas
   */
  async getActiveCampaigns(): Promise<Campaign[]> {
    return await this.getAll(
      `SELECT * FROM ${this.tableName} WHERE isActive = 1 ORDER BY updatedAt DESC`
    );
  }
}

export const campaignRepository = new CampaignRepository();
