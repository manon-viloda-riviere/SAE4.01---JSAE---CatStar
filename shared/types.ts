import { Enemy } from '../src/entity/ennemy/enemy';
import { Player } from '../src/player/Player';

export type SharedSocketElements = {
	enemies: Enemy[];
	players: Player[];
};
export type MoveType = {
    // mouse = Math.acos((x1 - x0) / Hypoth)
    directionAngle: number
}