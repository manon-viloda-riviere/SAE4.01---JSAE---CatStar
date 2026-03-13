import { Enemy } from '../src/characters/entity/enemy/enemy';
import { Player } from '../src/characters/player/Player';

export type SharedSocketElements = {
	enemies: Enemy[];
	players: Player[];
};
export type MoveType = {
	// mouse = Math.acos((x1 - x0) / Hypoth)
	directionAngle: number;
};
