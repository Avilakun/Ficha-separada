
export type AttributeKey = 'FOR' | 'DES' | 'CON' | 'INT' | 'SAB' | 'CAR';

export interface Attribute {
  value: number;
  save: boolean;
}

export type NenType = 'INTENSIFICAÇÃO' | 'TRANSFORMAÇÃO' | 'MATERIALIZAÇÃO' | 'ESPECIALIZAÇÃO' | 'MANIPULAÇÃO' | 'EMISSÃO';

export interface InventoryItem {
  name: string;
  qty: number;
  // Metadata filled from DB at runtime
  custo?: number;
  peso?: number;
  dano?: string;
  tipo_dano?: string;
  detalhe?: string;
}

export interface Inclination {
  nome: string;
  custo: number; // positive cost or negative value
}

export interface Character {
  id: string;
  name: string;
  class: NenType;
  race: string;
  background: string;
  backgroundFeature: string | null;
  level: number;
  xp: number;
  xp_next: number;
  money: number;
  alignment: string;
  playerName: string;
  imageUrl?: string;
  
  attributes: Record<AttributeKey, Attribute>;
  skills: string[];
  expertise: string[]; // Double proficiency
  otherSkills: string[]; // Languages, tools, kits
  
  // Race specifics
  raceTraits: string[]; // Selected traits (mainly for Chimera)
  traitDetails: Record<string, string>; // Choices within traits (e.g. "Arma Natural: Garras")
  fagogenese?: string; // For Chimera Ants

  inclinations: {
    positive: Inclination[];
    negative: Inclination[];
  };

  vitals: {
    hp: number;
    hpMax: number;
    aura: number;
    auraMax: number;
    san: number;
    sanMax: number;
    ca: number;
    rea: number;
    desl: number;
  };

  // New field for selected movement types (walk, swim, etc)
  movementModes?: string[];

  inventory: InventoryItem[];
  history: RollLog[];
  
  bio: {
    personality: string;
    personalityTraits?: string;
    personalityGoals?: string;
    personalityHates?: string;
    personalityLikes?: string;
    history: string;
    organizations: string;
    enemies: string;
    allies: string;
    [key: string]: string | undefined;
  };
  
  lastMod: string;
}

export interface RollLog {
  time: string;
  label: string;
  dice: string;
  mod: number;
  total: number;
  isCrit?: boolean;
  isFail?: boolean;
}

export interface SystemClass {
  id: NenType;
  color: string;
  label: string;
  angle: number;
  desc: string;
}

export interface Feature {
  nome: string;
  efeito?: string;
  mecanica?: string;
  opcoes?: string[];
  tabela_ancestral?: string;
}

export interface RaceData {
  nome: string;
  descricao: string;
  categoria: string;
  aumento_atributo: any; // String or Object
  fonte: string;
  caracteristicas?: Feature[];
  opcoes_caracteristica?: Feature[]; // For races like Imuchack, Halfling
  fagogenese_options?: string[]; // Chimera Ant specific
}

export interface ItemDbEntry {
  nome: string;
  custo: number;
  peso: number;
  dano?: string;
  tipo_dano?: string;
  tags?: string[];
  detalhe?: string;
  ca?: string | number;
  category?: string;
}

export interface BackgroundData {
  nome: string;
  descricao: string;
  proficiencias: string;
  equipamento: string[];
  caracteristicas_escolha: Feature[];
  fonte?: string;
}
