import { Enemy } from './characters/entity/enemy/enemy';
import { Player } from './characters/player/Player';

export type SharedSocketElements = {
	enemies: Enemy[];
	players: Player[];
};
export type MoveType = {
	// mouse = Math.acos((x1 - x0) / Hypoth)
	directionAngle: number;
};
