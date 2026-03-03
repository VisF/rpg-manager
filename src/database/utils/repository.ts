import { SQLiteBindParams, SQLiteDatabase } from 'expo-sqlite';
import { getDatabase } from '../../../insfrastructure/database/database';

/**
 * Clase base abstracta para todos los repositories.
 * Implementa el patrón Data Access Object (DAO/PDO) para centralizar
 * la lógica de acceso a datos.
 * 
 * @template T - Tipo de modelo con el que trabaja este repository
 */
export abstract class Repository<T extends { id?: number }> {
  protected tableName: string;

  constructor(tableName: string) {
    this.tableName = tableName;
  }

  protected async getDatabase(): Promise<SQLiteDatabase> {
    return await getDatabase();
  }

  /**
   * Obtiene la base de datos y ejecuta una consulta
   */
  protected async run(query: string, params?: SQLiteBindParams): Promise<void> {
    const db = await this.getDatabase();
    await db.runAsync(query, params ?? []);
  }

  /**
   * Obtiene un registro específico
   */
  protected async getFirst<R = T>(query: string, params?: SQLiteBindParams): Promise<R | null> {
    const db = await this.getDatabase();
    const result = await db.getFirstAsync<R>(query, params ?? []);
    return result ?? null;
  }

  /**
   * Obtiene múltiples registros
   */
  protected async getAll<R = T>(query: string, params?: SQLiteBindParams): Promise<R[]> {
    const db = await this.getDatabase();
    const result = await db.getAllAsync<R>(query, params ?? []);
    return result;
  }

  /**
   * Obtiene todos los registros de la tabla
   */
  async findAll(): Promise<T[]> {
    return this.getAll(`SELECT * FROM ${this.tableName}`);
  }

  /**
   * Obtiene un registro por ID
   */
  async findById(id: number): Promise<T | null> {
    return this.getFirst(
      `SELECT * FROM ${this.tableName} WHERE id = ?`,
      [id]
    );
  }

  /**
   * Elimina un registro por ID
   */
  async deleteById(id: number): Promise<void> {
    await this.run(`DELETE FROM ${this.tableName} WHERE id = ?`, [id]);
  }

  /**
   * Cuenta el total de registros en la tabla
   */
  async count(): Promise<number> {
    const result = await this.getFirst<{ count: number }>(
      `SELECT COUNT(*) as count FROM ${this.tableName}`
    );
    return result?.count ?? 0;
  }

  /**
   * Método abstracto que debe implementar cada subclase
   * para insertar un nuevo registro
   */
  abstract insert(entity: T): Promise<void>;

  /**
   * Método abstracto que debe implementar cada subclase
   * para actualizar un registro existente
   */
  abstract update(id: number, entity: Partial<T>): Promise<void>;
}
