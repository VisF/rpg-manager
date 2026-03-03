import { Monster } from '../models/Monster';
import { Repository } from '../utils/repository';

export class MonsterRepository extends Repository<Monster> {
  constructor() {
    super('monster');
  }

  async insert(monster: Monster): Promise<void> {
    await this.run(
      `INSERT INTO monster
      (nombre, tipo, tamaño, alineamiento, ca, puntos_vida, velocidad, descripcion,
       fuerza, destreza, constitucion, inteligencia, sabiduria, carisma)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        monster.nombre,
        monster.tipo ?? null,
        monster.tamaño ?? null,
        monster.alineamiento ?? null,
        monster.ca ?? null,
        monster.puntos_vida ?? null,
        monster.velocidad ?? null,
        monster.descripcion ?? null,
        monster.fuerza ?? 10,
        monster.destreza ?? 10,
        monster.constitucion ?? 10,
        monster.inteligencia ?? 10,
        monster.sabiduria ?? 10,
        monster.carisma ?? 10
      ]
    );

    console.log("Monster insertado correctamente");
  }

  async update(id: number, monster: Partial<Monster>): Promise<void> {
    const sets: string[] = [];
    const values: (string | number | null)[] = [];

    if (monster.nombre !== undefined) {
      sets.push('nombre = ?');
      values.push(monster.nombre);
    }
    if (monster.tipo !== undefined) {
      sets.push('tipo = ?');
      values.push(monster.tipo);
    }
    if (monster.tamaño !== undefined) {
      sets.push('tamaño = ?');
      values.push(monster.tamaño);
    }
    if (monster.alineamiento !== undefined) {
      sets.push('alineamiento = ?');
      values.push(monster.alineamiento);
    }
    if (monster.ca !== undefined) {
      sets.push('ca = ?');
      values.push(monster.ca);
    }
    if (monster.puntos_vida !== undefined) {
      sets.push('puntos_vida = ?');
      values.push(monster.puntos_vida);
    }
    if (monster.velocidad !== undefined) {
      sets.push('velocidad = ?');
      values.push(monster.velocidad);
    }
    if (monster.descripcion !== undefined) {
      sets.push('descripcion = ?');
      values.push(monster.descripcion);
    }
    if (monster.fuerza !== undefined) {
      sets.push('fuerza = ?');
      values.push(monster.fuerza);
    }
    if (monster.destreza !== undefined) {
      sets.push('destreza = ?');
      values.push(monster.destreza);
    }
    if (monster.constitucion !== undefined) {
      sets.push('constitucion = ?');
      values.push(monster.constitucion);
    }
    if (monster.inteligencia !== undefined) {
      sets.push('inteligencia = ?');
      values.push(monster.inteligencia);
    }
    if (monster.sabiduria !== undefined) {
      sets.push('sabiduria = ?');
      values.push(monster.sabiduria);
    }
    if (monster.carisma !== undefined) {
      sets.push('carisma = ?');
      values.push(monster.carisma);
    }

    if (sets.length === 0) return;

    values.push(id);
    await this.run(
      `UPDATE ${this.tableName} SET ${sets.join(', ')} WHERE id = ?`,
      values
    );
  }
}

export const monsterRepository = new MonsterRepository();
