import { Player } from '../shared/characters/player/Player.ts';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
/**
 * @deprecated use map instead
 */
export class Game {
	players: Player[];
	enemies: Enemy[];
	constructor(players: Player[], enemys: Enemy[]) {
		this.enemies = enemys;
		this.players = players;
	}
	/**
	 *
	 * @param enemy
	 * @param directionAngle
	 * sin(5) cos(5) angle vers le haut
	 * directionAngle < 1 = droite
	 * directionAngle > 1 = gauche
	 */
	Enemy(enemy: Enemy, directionAngle: number) {
		enemy.posX += Math.cos(directionAngle) * enemy.stats.speed * 0.5;
		enemy.posY += Math.sin(directionAngle) * enemy.stats.speed * 0.5;
	}
	/**
	 * Math.acos((x1 - x0) / Hypoth)
	 *
	 */
	movePlayer(player: Player, directionAngle: number) {
		throw new Error('must be implimented');
	}
}
