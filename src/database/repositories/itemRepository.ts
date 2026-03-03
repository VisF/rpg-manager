import { Item } from '../models/Item';
import { Repository } from '../utils/repository';

export class ItemRepository extends Repository<Item> {
  constructor() {
    super('item');
  }

  async insert(item: Item): Promise<void> {
    await this.run(
      `INSERT INTO item (nombre, tipo, rareza, descripcion, valor, peso)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        item.nombre,
        item.tipo ?? null,
        item.rareza ?? null,
        item.descripcion ?? null,
        item.valor ?? null,
        item.peso ?? null
      ]
    );

    console.log("Item insertado correctamente");
  }

  async update(id: number, item: Partial<Item>): Promise<void> {
    const sets: string[] = [];
    const values: (string | number | null)[] = [];

    if (item.nombre !== undefined) {
      sets.push('nombre = ?');
      values.push(item.nombre);
    }
    if (item.tipo !== undefined) {
      sets.push('tipo = ?');
      values.push(item.tipo);
    }
    if (item.rareza !== undefined) {
      sets.push('rareza = ?');
      values.push(item.rareza);
    }
    if (item.descripcion !== undefined) {
      sets.push('descripcion = ?');
      values.push(item.descripcion);
    }
    if (item.valor !== undefined) {
      sets.push('valor = ?');
      values.push(item.valor);
    }
    if (item.peso !== undefined) {
      sets.push('peso = ?');
      values.push(item.peso);
    }

    if (sets.length === 0) return;

    values.push(id);
    await this.run(
      `UPDATE ${this.tableName} SET ${sets.join(', ')} WHERE id = ?`,
      values
    );
  }
}

export const itemRepository = new ItemRepository();
