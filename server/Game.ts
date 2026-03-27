import { Player } from '../shared/characters/player/Player.ts';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
import { checkMapCollision, type Map } from '../shared/map.ts';
import type { SharedSocketElements } from '@/shared/types.ts';
import { Missile } from '../shared/missile.ts';
import { defaultMap } from '../shared/map.ts';
import type { Bonus } from '../shared/bonus/bonus.ts';
import { Round } from './round.ts';

export class Game {
	players: Player[];
	// enemies: Enemy[];
	round: Round;
	missiles: Missile[] = [];
	bonus: Bonus[] = [];
	map: Map;
	// ts from now
	startTime: number = Date.now();
	// a variable to let know to other pages if the game was a win or a loose
	winGame: boolean = false;
	gameRunning: boolean = false;

	constructor(players: Player[], enemies: Enemy[], bonus: Bonus[], map: Map) {
		// this.enemies = enemys;
		this.round = new Round(enemies);
		this.players = players;
		this.bonus = bonus;
		this.map = map;
	}
	get enemies() {
		return this.round.enemies;
	}
	get alive_enemies() {
		return this.enemies.filter(e => e.stats.health > 0);
	}
	setEnemies(enemies: Enemy[]) {
		this.round.enemies = enemies;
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

	updateMissiles(): boolean {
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
				continue;
			}

			//with enemies
			const hitEnemies = this.alive_enemies.filter(
				enemy =>
					missile.posX >= enemy.posX &&
					missile.posX <= enemy.posX + enemy.width &&
					missile.posY >= enemy.posY &&
					missile.posY <= enemy.posY + enemy.height
			);

			if (hitEnemies.length > 0) {
				this.handleEnemyHit(hitEnemies[0].id, missile.playerId);

				this.missiles.splice(i, 1);
			}
		}
		return this.alive_enemies.length === 0;
	}

	updateBonus() {
		for (let i = this.bonus.length - 1; i >= 0; i--) {
			const actualBonus = this.bonus[i];

			// player is touching the bonus
			const playerTouched = this.players.filter(
				player =>
					actualBonus.posX >= player.posX &&
					actualBonus.posX <= player.posX + player.width &&
					actualBonus.posY >= player.posY &&
					actualBonus.posY <= player.posY + player.height
			);

			if (playerTouched.length > 0) {
				actualBonus.getBonusAdvatage(playerTouched[0]);
				this.bonus.splice(i, 1);
			}
		}
	}

	/**
	 * Gère les dégâts infligés à un ennemi
	 */
	handleEnemyHit(enemyId: number, playerId: number) {
		const enemyIndex = this.alive_enemies.findIndex(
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
		player?.doDamage(enemy!);
		// enemy is dead
		if (enemy.stats.health <= 0) {
			// applying the score to the right player
			const player = this.players.find(p => p.id === playerId);
			player?.addScore(enemy.stats.score);
			player?.addKill();
			// this.enemies.splice(enemyIndex, 1);
			console.log('ennemy killed !');

			return this.alive_enemies.length === 0;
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
	movePlayer(player: Player, vx: number, vy: number, directionAngle: number) {
		const currentPlayer = this.players.find(e => e.id === player.id);
		// no p found
		if (!currentPlayer) {
			console.log('cannot find user');
			return;
		}
		// update player && check collision map
		const speedX = vx;
		const speedY = vy;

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
			enemies: this.enemies.filter(elt => elt.stats.health > 0),
			map: this.map,
			missiles: this.missiles,
			bonus: this.bonus,
		};
	}
	elasped(): number {
		return Date.now() - this.startTime;
	}
}
