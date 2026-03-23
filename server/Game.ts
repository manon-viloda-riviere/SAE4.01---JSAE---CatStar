import { Player } from '../shared/characters/player/Player.ts';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';

/**
 * @deprecated use map instead
 */
export class Game {
	players: Player[];
	enemies: Enemy[];

	// a variable to let know to other pages if the game was a win or a loose
	winGame: boolean = false;

	constructor(players: Player[], enemys: Enemy[]) {
		this.enemies = enemys;
		this.players = players;
	}

	/**
	 * Gère les dégâts infligés à un ennemi
	 */
	handleEnemyHit(enemyId: number, playerId: number) {
		const enemyIndex = this.enemies.findIndex(
			currentEnemy => currentEnemy.id === enemyId
		);

		const playerIndex = this.players.findIndex(
			curentPLayer => curentPLayer.id === playerId
		);


		//enemy already killed
		if (enemyIndex === -1) {
			return false;
		}

		const enemy = this.enemies[enemyIndex];
		const player = this.players[playerIndex];

		// taking damage
		player!.doDamage(enemy!);

		// enemy is dead
		if (enemy.stats.health <= 0) {
			// applying the score to the right player
			const player = this.players.find(p => p.getId === playerId);
			if (player) {
				player.addScore(enemy.stats.score);
			}
			this.enemies.splice(enemyIndex, 1);
			console.log('ennemy killed !');

			if (this.enemies.length === 0) {
				return true;
			}
		}
		return false;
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
