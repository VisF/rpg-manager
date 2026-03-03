import { getDatabase } from '../database';

export const initDatabase = async () => {
  const db = await getDatabase();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS npc (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    raza TEXT,
    clase TEXT,
    alineamiento TEXT,
    nivel INTEGER,
    descripcion TEXT,
    fuerza INTEGER DEFAULT 10,
    destreza INTEGER DEFAULT 10,
    constitucion INTEGER DEFAULT 10,
    inteligencia INTEGER DEFAULT 10,
    sabiduria INTEGER DEFAULT 10,
    carisma INTEGER DEFAULT 10
  );

    CREATE TABLE IF NOT EXISTS item (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      tipo TEXT,
      rareza TEXT,
      efecto TEXT,
      npcId INTEGER,
      FOREIGN KEY (npcId) REFERENCES npc(id)
    );

    CREATE TABLE IF NOT EXISTS criatura (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      tipo TEXT,
      cr TEXT,
      hp INTEGER,
      habilidades TEXT
    );
  `);
  console.log("Tablas creadas o verificadas correctamente");
};