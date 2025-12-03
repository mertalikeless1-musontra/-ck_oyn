
export interface Character {
  id: string;
  prompt: string;
  imageUrl: string;
}

export enum Screen {
  Start,
  Home,
  Create,
  Game,
  DrawingGate,
  Drawing,
  MemoryGame,
}

export type MappedCharacter = {
  character: Character;
  symbol: 'X' | 'Y' | 'Z';
  value: number;
};

export type Combination = {
  id: string;
  characters: Character[];
  code: string;
};

export type Question = {
  type: 'character_value' | 'combination_code';
  text: string;
  options: string[];
  correctAnswer: string;
  targetCharacter?: Character;
  targetCombination?: Combination;
};

export interface GameRound {
  mappedCharacters: MappedCharacter[];
  combinations: Combination[];
  shuffledCodes: string[];
  question: Question;
}
