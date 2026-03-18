import { Enemy } from './characters/entity/enemy/enemy';
import { Player } from './characters/player/Player';
import type { Map } from './map';

export type SharedSocketElements = {
	enemies: Enemy[];
	players: Player[];
	map: Map;
};
export type MoveEvent = {
	// mouse = Math.acos((x1 - x0) / Hypoth)
	directionAngle: number;
	player: Player;
};
