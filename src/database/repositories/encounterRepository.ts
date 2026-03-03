import { Encounter } from '../domain/Encounter';
import { Repository } from '../utils/repository';

export class EncounterRepository extends Repository<Encounter> {
  constructor() {
    super('encounter');
  }

  async insert(encounter: Encounter): Promise<void> {
    await this.run(
      `INSERT INTO encounter
      (name, description, campaignId, type, difficulty, location, monsterIds, npcIds,
       partyLevel, partySize, totalXP, cr, status, round, notes, createdAt, completedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        encounter.name,
        encounter.description ?? null,
        encounter.campaignId ?? null,
        encounter.type ?? null,
        encounter.difficulty ?? null,
        encounter.location ?? null,
        JSON.stringify(encounter.monsterIds ?? []),
        JSON.stringify(encounter.npcIds ?? []),
        encounter.partyLevel ?? null,
        encounter.partySize ?? null,
        encounter.totalXP ?? null,
        encounter.cr ?? null,
        encounter.status ?? 'planned',
        encounter.round ?? 0,
        encounter.notes ?? null,
        encounter.createdAt ?? new Date().toISOString(),
        encounter.completedAt ?? null
      ]
    );

    console.log("Encounter insertado correctamente");
  }

  async update(id: number, encounter: Partial<Encounter>): Promise<void> {
    const sets: string[] = [];
    const values: (string | number | null)[] = [];

    if (encounter.name !== undefined) {
      sets.push('name = ?');
      values.push(encounter.name);
    }
    if (encounter.description !== undefined) {
      sets.push('description = ?');
      values.push(encounter.description);
    }
    if (encounter.campaignId !== undefined) {
      sets.push('campaignId = ?');
      values.push(encounter.campaignId);
    }
    if (encounter.type !== undefined) {
      sets.push('type = ?');
      values.push(encounter.type);
    }
    if (encounter.difficulty !== undefined) {
      sets.push('difficulty = ?');
      values.push(encounter.difficulty);
    }
    if (encounter.location !== undefined) {
      sets.push('location = ?');
      values.push(encounter.location);
    }
    if (encounter.monsterIds !== undefined) {
      sets.push('monsterIds = ?');
      values.push(JSON.stringify(encounter.monsterIds));
    }
    if (encounter.npcIds !== undefined) {
      sets.push('npcIds = ?');
      values.push(JSON.stringify(encounter.npcIds));
    }
    if (encounter.partyLevel !== undefined) {
      sets.push('partyLevel = ?');
      values.push(encounter.partyLevel);
    }
    if (encounter.partySize !== undefined) {
      sets.push('partySize = ?');
      values.push(encounter.partySize);
    }
    if (encounter.totalXP !== undefined) {
      sets.push('totalXP = ?');
      values.push(encounter.totalXP);
    }
    if (encounter.cr !== undefined) {
      sets.push('cr = ?');
      values.push(encounter.cr);
    }
    if (encounter.status !== undefined) {
      sets.push('status = ?');
      values.push(encounter.status);
    }
    if (encounter.round !== undefined) {
      sets.push('round = ?');
      values.push(encounter.round);
    }
    if (encounter.notes !== undefined) {
      sets.push('notes = ?');
      values.push(encounter.notes);
    }
    if (encounter.completedAt !== undefined) {
      sets.push('completedAt = ?');
      values.push(encounter.completedAt);
    }

    if (sets.length === 0) return;

    values.push(id);
    await this.run(
      `UPDATE ${this.tableName} SET ${sets.join(', ')} WHERE id = ?`,
      values
    );
  }

  /**
   * Agrega un monstruo al encuentro
   */
  async addMonster(encounterId: number, monsterId: number): Promise<void> {
      const encounter = await this.findById(encounterId);
    if (!encounter) {
      throw new Error(`Encounter con id ${encounterId} no encontrado`);
    }

    const monsterIds = encounter.monsterIds ?? [];
    monsterIds.push(monsterId);
    await this.update(encounterId, { monsterIds });
  }

  /**
   * Remueve un monstruo del encuentro
   */
  async removeMonster(encounterId: number, monsterId: number): Promise<void> {
      const encounter = await this.findById(encounterId);
    if (!encounter) {
      throw new Error(`Encounter con id ${encounterId} no encontrado`);
    }

      const monsterIds = (encounter.monsterIds ?? []).filter((id: number) => id !== monsterId);
    await this.update(encounterId, { monsterIds });
  }

  /**
   * Agrega un NPC al encuentro
   */
  async addNpc(encounterId: number, npcId: number): Promise<void> {
      const encounter = await this.findById(encounterId);
    if (!encounter) {
      throw new Error(`Encounter con id ${encounterId} no encontrado`);
    }

    const npcIds = encounter.npcIds ?? [];
    if (!npcIds.includes(npcId)) {
      npcIds.push(npcId);
      await this.update(encounterId, { npcIds });
    }
  }

  /**
   * Remueve un NPC del encuentro
   */
  async removeNpc(encounterId: number, npcId: number): Promise<void> {
      const encounter = await this.findById(encounterId);
    if (!encounter) {
      throw new Error(`Encounter con id ${encounterId} no encontrado`);
    }

      const npcIds = (encounter.npcIds ?? []).filter((id: number) => id !== npcId);
    await this.update(encounterId, { npcIds });
  }

  /**
   * Obtiene todos los encuentros de una campaña
   */
  async getByCampaignId(campaignId: number): Promise<Encounter[]> {
    return await this.getAll(
      `SELECT * FROM ${this.tableName} WHERE campaignId = ? ORDER BY createdAt DESC`,
      [campaignId]
    );
  }

  /**
   * Obtiene encuentros activos
   */
  async getActiveEncounters(): Promise<Encounter[]> {
    return await this.getAll(
      `SELECT * FROM ${this.tableName} WHERE status = 'active' ORDER BY createdAt DESC`
    );
  }

  /**
   * Completa un encuentro
   */
  async complete(encounterId: number): Promise<void> {
    await this.update(encounterId, {
      status: 'completed',
      completedAt: new Date().toISOString()
    });
  }
}

export const encounterRepository = new EncounterRepository();
