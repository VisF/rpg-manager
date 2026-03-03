/**
 * Value Object que representa las estadísticas de un personaje o criatura.
 * Encapsula los 6 atributos principales del sistema de RPG.
 */
export class Stats {
  readonly fuerza: number;
  readonly destreza: number;
  readonly constitucion: number;
  readonly inteligencia: number;
  readonly sabiduria: number;
  readonly carisma: number;

  constructor(
    fuerza: number,
    destreza: number,
    constitucion: number,
    inteligencia: number,
    sabiduria: number,
    carisma: number
  ) {
    this.fuerza = fuerza;
    this.destreza = destreza;
    this.constitucion = constitucion;
    this.inteligencia = inteligencia;
    this.sabiduria = sabiduria;
    this.carisma = carisma;
  }

  /**
   * Calcula el modificador de un atributo según las reglas estándar:
   * modificador = floor((valor - 10) / 2)
   */
  getModifier(stat: number): number {
    return Math.floor((stat - 10) / 2);
  }

  get modificadorFuerza(): number {
    return this.getModifier(this.fuerza);
  }

  get modificadorDestreza(): number {
    return this.getModifier(this.destreza);
  }

  get modificadorConstitucion(): number {
    return this.getModifier(this.constitucion);
  }

  get modificadorInteligencia(): number {
    return this.getModifier(this.inteligencia);
  }

  get modificadorSabiduria(): number {
    return this.getModifier(this.sabiduria);
  }

  get modificadorCarisma(): number {
    return this.getModifier(this.carisma);
  }

  /**
   * Convierte las estadísticas al formato AbilityScores (notación en inglés)
   */
  toAbilityScores(): {
    str: number;
    dex: number;
    con: number;
    int: number;
    wis: number;
    cha: number;
  } {
    return {
      str: this.fuerza,
      dex: this.destreza,
      con: this.constitucion,
      int: this.inteligencia,
      wis: this.sabiduria,
      cha: this.carisma,
    };
  }

  /**
   * Crea una instancia de Stats desde el formato AbilityScores
   */
  static fromAbilityScores(scores: {
    str: number;
    dex: number;
    con: number;
    int: number;
    wis: number;
    cha: number;
  }): Stats {
    return new Stats(
      scores.str,
      scores.dex,
      scores.con,
      scores.int,
      scores.wis,
      scores.cha
    );
  }

  /**
   * Crea una instancia de Stats con valores por defecto (10 en todo)
   */
  static createDefault(): Stats {
    return new Stats(10, 10, 10, 10, 10, 10);
  }
}
