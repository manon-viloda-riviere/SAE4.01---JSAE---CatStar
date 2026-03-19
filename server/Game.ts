import { Player } from '../shared/characters/player/Player.ts';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
import { checkMapCollision, type Map } from '../shared/map.ts';
import type { SharedSocketElements } from '@/shared/types.ts';
/**
 * @deprecated use map instead
 */
export class Game {
	players: Player[];
	enemies: Enemy[];
	map: Map;
	constructor(players: Player[], enemys: Enemy[], map: Map) {
		this.enemies = enemys;
		this.players = players;
		this.map = map;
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
		const currentPlayer = this.players.find(e => e.id === player.id);
		// no p found
		if (!currentPlayer) {
			console.log('cannot find user');
			return;
		}
		// update player && check colesion map
		const speedX =
			Math.cos(directionAngle) * currentPlayer.stats.speed * 0.5;
		const speedY =
			Math.sin(directionAngle) * currentPlayer.stats.speed * 0.5;

		if (
			!checkMapCollision(
				currentPlayer.posX + speedX,
				currentPlayer.posY,
				currentPlayer.width,
				currentPlayer.height,
				this.map
			)
		) {
			currentPlayer.posX += speedX;
		}
		if (
			!checkMapCollision(
				currentPlayer.posX,
				currentPlayer.posY + speedY,
				currentPlayer.width,
				currentPlayer.height,
				this.map
			)
		) {
			currentPlayer.posY += speedY;
		}
		currentPlayer.angle = directionAngle;
	}

	getGameState(): SharedSocketElements {
		return {
			players: this.players,
			enemies: this.enemies,
			map: this.map,
		};
	}
}
