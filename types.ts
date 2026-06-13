/**
 * Types for Ser o Estar: 3D Adventure game.
 */

export interface Question {
  id: number;
  armenian: string;    // Translate prompt into Armenian
  spanish: string;     // Spanish sentence with "______" blank
  options: string[];   // Multiple choice options, e.g. ["soy", "estoy"] or ["es", "está"]
  correct: string;     // The exact correct option
  verbType: 'ser' | 'estar';
  explanation: string; // Dynamic grammatical explanation of use case in Armenian
  difficulty: 'easy' | 'medium' | 'hard';
}

export type AvatarType = 'explorer' | 'knight' | 'princess';

export interface Player {
  name: string;
  avatar: AvatarType;
  gold: number;
  score: number;
  position: number;    // 0-indexed tile position on the board
  energy: number;      // Starts at 100, decreases on wrong answer, or just lives
  lives: number;       // Starts at 3
}

export type TileType = 'start' | 'normal' | 'gold' | 'hazard' | 'palace';

export interface BoardTile {
  id: number;
  type: TileType;
  label: string;
  description: string;
  // Visual positions on the 3D-oriented board
  x: number;          // percent of container width
  y: number;          // percent of container depth/height
  z: number;          // vertical elevation (for true 3D look)
  questionId?: number; // assigned question for gold tiles
  isCompleted?: boolean;
}

export type GameState = 'setup' | 'playing' | 'question' | 'explanation' | 'victory' | 'gameover';
