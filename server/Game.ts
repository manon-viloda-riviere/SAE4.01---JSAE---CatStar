import { Player } from '../shared/characters/player/Player.ts';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
import { checkMapCollision, type Map } from '../shared/map.ts';
import type { SharedSocketElements } from '@/shared/types.ts';
import { Missile } from '../shared/missile.ts';
import { defaultMap } from '../shared/map.ts';

/**
 * @deprecated use map instead
 */
export class Game {
	players: Player[];
	enemies: Enemy[];
	missiles: Missile[] = [];
	map: Map;

	// a variable to let know to other pages if the game was a win or a loose
	winGame: boolean = false;

	constructor(players: Player[], enemys: Enemy[], map: Map) {
		this.enemies = enemys;
		this.players = players;
		this.map = map;
	}

	playerShoot(playerId: number, angle: number) {
		const player = this.players.find(p => p.id === playerId);
		if (player) {
			const startX = player.posX + player.width / 2;
			const startY = player.posY + player.height / 2;
			this.missiles.push(
				new Missile(startX, startY, angle, player.id, player.stats.damage)
			);
		}
	}

	updateMissiles() :boolean{
		let isGameOver = false;
		//checking collisions
		for (let i = this.missiles.length - 1; i >= 0; i--) {
			const missile = this.missiles[i];
			missile.update();

			//with map
			if (
				checkMapCollision(
					missile.posX,
					missile.posY,
					missile.size,
					missile.size,
					defaultMap
				)
			) {
				this.missiles.splice(i, 1);
			}

			//with enemies
			for (let j = this.enemies.length - 1; j >= 0; j--) {
				const enemy = this.enemies[j];
				if (
					missile.posX >= enemy.posX &&
					missile.posX <= enemy.posX + enemy.width &&
					missile.posY >= enemy.posY &&
					missile.posY <= enemy.posY + enemy.height
				) {
					//missile is touched by an enemy
					const endingGame = this.handleEnemyHit(enemy.id, missile.playerId);
					if (endingGame) {
						return true;
					}
					this.missiles.splice(i, 1);
				}
			}
		}
		return isGameOver;
	}

	/**
	 * Gère les dégâts infligés à un ennemi
	 */
	handleEnemyHit(enemyId: number, playerId: number) {
		const enemyIndex = this.enemies.findIndex(
			currentEnemy => currentEnemy.id === enemyId
		);

		const player = this.players.find(
			curentPLayer => curentPLayer.id === playerId
		);

		//enemy already killed
		if (enemyIndex === -1) {
			return false;
		}

		const enemy = this.enemies[enemyIndex];

		// taking damage
		player!.doDamage(enemy!);

		// enemy is dead
		if (enemy.stats.health <= 0) {
			// applying the score to the right player
			const player = this.players.find(p => p.id === playerId);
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
		const currentPlayer = this.players.find(e => e.id === player.id);
		// no p found
		if (!currentPlayer) {
			console.log('cannot find user');
			return;
		}
		// update player && check colesion map
		const speedX = Math.cos(directionAngle) * currentPlayer.stats.speed * 0.5;
		const speedY = Math.sin(directionAngle) * currentPlayer.stats.speed * 0.5;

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
			missiles: this.missiles
		};
	}
}
