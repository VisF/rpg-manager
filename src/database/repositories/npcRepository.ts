import { Npc } from '../domain/Npc';
import { Repository } from '../utils/repository';

export class NpcRepository extends Repository<Npc> {
  constructor() {
    super('npc');
  }

  async insert(npc: Npc): Promise<void> {
    await this.run(
      `INSERT INTO npc
      (id, name, race, class, archetype, alignment, deity, level, challengeRating, 
       experience, size, gender, age, description, background, personality, motivation, 
       hitPoints, hitDice, perception, senses, aura, languages, faction, notes, 
       abilityScores, speed, combat, defense, savingThrows, skills, feats, traits, 
       specialAbilities, spellcasting, gear, allies, enemies, economy)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        npc.id,
        npc.name,
        npc.race,
        npc.class ?? null,
        npc.archetype ?? null,
        npc.alignment,
        npc.deity ?? null,
        npc.level,
        npc.challengeRating ?? null,
        npc.experience ?? null,
        npc.size,
        npc.gender ?? null,
        npc.age ?? null,
        npc.description ?? null,
        npc.background ?? null,
        npc.personality ?? null,
        npc.motivation ?? null,
        npc.hitPoints,
        npc.hitDice ?? null,
        npc.perception ?? null,
        JSON.stringify(npc.senses ?? []),
        npc.aura ?? null,
        JSON.stringify(npc.languages ?? []),
        npc.faction ?? null,
        npc.notes ?? null,
        JSON.stringify(npc.abilityScores),
        JSON.stringify(npc.speed),
        JSON.stringify(npc.combat),
        JSON.stringify(npc.defense),
        JSON.stringify(npc.savingThrows),
        JSON.stringify(npc.skills ?? []),
        JSON.stringify(npc.feats ?? []),
        JSON.stringify(npc.traits ?? []),
        JSON.stringify(npc.specialAbilities ?? []),
        JSON.stringify(npc.spellcasting ?? null),
        JSON.stringify(npc.gear ?? []),
        JSON.stringify(npc.allies ?? []),
        JSON.stringify(npc.enemies ?? []),
        JSON.stringify(npc.economy ?? null)
      ]
    );

    console.log("NPC insertado correctamente");
  }

  async update(id: number, npc: Partial<Npc>): Promise<void> {
    const sets: string[] = [];
    const values: (string | number | null)[] = [];

    // Campos simples
    if (npc.name !== undefined) {
      sets.push('name = ?');
      values.push(npc.name);
    }
    if (npc.race !== undefined) {
      sets.push('race = ?');
      values.push(npc.race);
    }
    if (npc.class !== undefined) {
      sets.push('class = ?');
      values.push(npc.class);
    }
    if (npc.archetype !== undefined) {
      sets.push('archetype = ?');
      values.push(npc.archetype);
    }
    if (npc.alignment !== undefined) {
      sets.push('alignment = ?');
      values.push(npc.alignment);
    }
    if (npc.deity !== undefined) {
      sets.push('deity = ?');
      values.push(npc.deity);
    }
    if (npc.level !== undefined) {
      sets.push('level = ?');
      values.push(npc.level);
    }
    if (npc.challengeRating !== undefined) {
      sets.push('challengeRating = ?');
      values.push(npc.challengeRating);
    }
    if (npc.experience !== undefined) {
      sets.push('experience = ?');
      values.push(npc.experience);
    }
    if (npc.size !== undefined) {
      sets.push('size = ?');
      values.push(npc.size);
    }
    if (npc.gender !== undefined) {
      sets.push('gender = ?');
      values.push(npc.gender);
    }
    if (npc.age !== undefined) {
      sets.push('age = ?');
      values.push(npc.age);
    }
    if (npc.description !== undefined) {
      sets.push('description = ?');
      values.push(npc.description);
    }
    if (npc.background !== undefined) {
      sets.push('background = ?');
      values.push(npc.background);
    }
    if (npc.personality !== undefined) {
      sets.push('personality = ?');
      values.push(npc.personality);
    }
    if (npc.motivation !== undefined) {
      sets.push('motivation = ?');
      values.push(npc.motivation);
    }
    if (npc.hitPoints !== undefined) {
      sets.push('hitPoints = ?');
      values.push(npc.hitPoints);
    }
    if (npc.hitDice !== undefined) {
      sets.push('hitDice = ?');
      values.push(npc.hitDice);
    }
    if (npc.perception !== undefined) {
      sets.push('perception = ?');
      values.push(npc.perception);
    }
    if (npc.faction !== undefined) {
      sets.push('faction = ?');
      values.push(npc.faction);
    }
    if (npc.notes !== undefined) {
      sets.push('notes = ?');
      values.push(npc.notes);
    }
    if (npc.aura !== undefined) {
      sets.push('aura = ?');
      values.push(npc.aura);
    }

    // Campos JSON
    if (npc.senses !== undefined) {
      sets.push('senses = ?');
      values.push(JSON.stringify(npc.senses));
    }
    if (npc.languages !== undefined) {
      sets.push('languages = ?');
      values.push(JSON.stringify(npc.languages));
    }
    if (npc.abilityScores !== undefined) {
      sets.push('abilityScores = ?');
      values.push(JSON.stringify(npc.abilityScores));
    }
    if (npc.speed !== undefined) {
      sets.push('speed = ?');
      values.push(JSON.stringify(npc.speed));
    }
    if (npc.combat !== undefined) {
      sets.push('combat = ?');
      values.push(JSON.stringify(npc.combat));
    }
    if (npc.defense !== undefined) {
      sets.push('defense = ?');
      values.push(JSON.stringify(npc.defense));
    }
    if (npc.savingThrows !== undefined) {
      sets.push('savingThrows = ?');
      values.push(JSON.stringify(npc.savingThrows));
    }
    if (npc.skills !== undefined) {
      sets.push('skills = ?');
      values.push(JSON.stringify(npc.skills));
    }
    if (npc.feats !== undefined) {
      sets.push('feats = ?');
      values.push(JSON.stringify(npc.feats));
    }
    if (npc.traits !== undefined) {
      sets.push('traits = ?');
      values.push(JSON.stringify(npc.traits));
    }
    if (npc.specialAbilities !== undefined) {
      sets.push('specialAbilities = ?');
      values.push(JSON.stringify(npc.specialAbilities));
    }
    if (npc.spellcasting !== undefined) {
      sets.push('spellcasting = ?');
      values.push(JSON.stringify(npc.spellcasting));
    }
    if (npc.gear !== undefined) {
      sets.push('gear = ?');
      values.push(JSON.stringify(npc.gear));
    }
    if (npc.allies !== undefined) {
      sets.push('allies = ?');
      values.push(JSON.stringify(npc.allies));
    }
    if (npc.enemies !== undefined) {
      sets.push('enemies = ?');
      values.push(JSON.stringify(npc.enemies));
    }
    if (npc.economy !== undefined) {
      sets.push('economy = ?');
      values.push(JSON.stringify(npc.economy));
    }

    if (sets.length === 0) return;

    values.push(id);
    await this.run(
      `UPDATE ${this.tableName} SET ${sets.join(', ')} WHERE id = ?`,
      values
    );
  }
}

export const npcRepository = new NpcRepository();