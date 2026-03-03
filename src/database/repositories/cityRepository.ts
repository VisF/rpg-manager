import { City } from '../models/City';
import { Repository } from '../utils/repository';

export class CityRepository extends Repository<City> {
  constructor() {
    super('city');
  }

  async insert(city: City): Promise<void> {
    await this.run(
      `INSERT INTO city (nombre, region, poblacion, descripcion, gobernante)
       VALUES (?, ?, ?, ?, ?)`,
      [
        city.nombre,
        city.region ?? null,
        city.poblacion ?? null,
        city.descripcion ?? null,
        city.gobernante ?? null
      ]
    );

    console.log("City insertada correctamente");
  }

  async update(id: number, city: Partial<City>): Promise<void> {
    const sets: string[] = [];
    const values: (string | number | null)[] = [];

    if (city.nombre !== undefined) {
      sets.push('nombre = ?');
      values.push(city.nombre);
    }
    if (city.region !== undefined) {
      sets.push('region = ?');
      values.push(city.region);
    }
    if (city.poblacion !== undefined) {
      sets.push('poblacion = ?');
      values.push(city.poblacion);
    }
    if (city.descripcion !== undefined) {
      sets.push('descripcion = ?');
      values.push(city.descripcion);
    }
    if (city.gobernante !== undefined) {
      sets.push('gobernante = ?');
      values.push(city.gobernante);
    }

    if (sets.length === 0) return;

    values.push(id);
    await this.run(
      `UPDATE ${this.tableName} SET ${sets.join(', ')} WHERE id = ?`,
      values
    );
  }
}

export const cityRepository = new CityRepository();
