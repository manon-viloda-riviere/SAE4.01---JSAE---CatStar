import type { Bonus } from './bonus/bonus';
import { Enemy } from './characters/entity/enemy/enemy';
import { Player } from './characters/player/Player';
import type { Map } from './map';
import type { Missile } from './missile';

export type SharedSocketElements = {
	enemies: Enemy[];
	players: Player[];
	map: Map;
	missiles: Missile[];
	bonus: Bonus[];
};
export type MoveEvent = {
	// mouse = Math.acos((x1 - x0) / Hypoth)
	directionAngle: number;
	player: Player;
	currentVx: number;
	currentVy: number;
};
