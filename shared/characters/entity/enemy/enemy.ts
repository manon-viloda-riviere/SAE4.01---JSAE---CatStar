import { Character } from '../../character.ts';
import { Player } from '../../player/Player.ts';
import type { Stats } from '../../type.ts';
import type { Entity } from '../entity.ts';
import { checkMapCollision } from '../../../../src/tools/utils.ts';
import { defaultMap } from '../../../../shared/map.ts';

const defaultEnemySource = '../images/sprites/entity/enemy/commando-souris.png';
/**
 * Score of an enemy represent score given to player
 */
export class Enemy extends Character implements Entity {
	static counter: number = 0;
	id: number;
	moveTick: number = 0;
	// simple copy of stats
	private readonly init_stats: Stats;
	// angle de mouv
	moveAngle: number = Math.random();
	constructor(
		stats: Stats = {
			health: 50,
			damage: 10,
			score: 50,
			level: 1,
			speed: 2,
		},
		spriteSource: string = defaultEnemySource,
		width: number = 25,
		height: number = 40
	) {
		super(stats, spriteSource, width, height);
		this.id = Enemy.counter++;
		this.init_stats = { ...stats };
		//calculations map size
		const mapWidthPixels = defaultMap.arenaMap[0].length * defaultMap.TILE_SIZE;
		const mapHeightPixels = defaultMap.arenaMap.length * defaultMap.TILE_SIZE;

		do {
			//generating new position
			this.posX = Math.random() * (mapWidthPixels - this.width);
			this.posY = Math.random() * (mapHeightPixels - this.height);

			//do it while the enemy is in an impossible place
		} while (
			checkMapCollision(
				this.posX,
				this.posY,
				this.width,
				this.height,
				defaultMap
			)
		);
	}
	Health(health: number) {}
	doDamage(entity: Player) {
		entity.takeDamage(this.stats.damage);
	}
	giveScore(entity: Player) {
		entity.addScore(this.stats.score);
	}

	randomMove(canvasWidth: number, canvasHeight: number) {
		this.moveTick++;
		// change direction every 60 seconds
		if (this.moveTick % 60 === 0) {
			this.moveAngle = Math.random() * 2 * Math.PI;
		}
		const speedX = Math.cos(this.moveAngle) * this.stats.speed * 0.5;
		const speedY = Math.sin(this.moveAngle) * this.stats.speed * 0.5;
		if (
			!checkMapCollision(
				this.posX + speedX,
				this.posY,
				this.width,
				this.height,
				defaultMap
			)
		) {
			this.posX += speedX;
		}
		if (
			!checkMapCollision(
				this.posX,
				this.posY + speedY,
				this.width,
				this.height,
				defaultMap
			)
		) {
			this.posY += speedY;
		}
		// console.log(this.moveAngle);

		// keep enemy in canvas
		this.posX = Math.max(0, Math.min(this.posX, canvasWidth - this.width));
		this.posY = Math.max(0, Math.min(this.posY, canvasHeight - this.height));
	}
	moveToPlayer(player: Player, canvasWidth: number, canvasHeight: number) {
		// get angle to move
		const dx = player.posX - this.posX;
		const dy = player.posY - this.posY;
		const directionAngle = Math.atan2(dy, dx);
		this.move(directionAngle, canvasWidth, canvasHeight);
	}
	touchPlayer(player: Player): boolean {
		// console.log('current: ' + this.posX + ' ' + this.posY);
		// console.log('player: ' + player.posX + ' ' + player.posY);

		return (
			this.posX >= player.posX - player.width &&
			this.posX <= player.posX + player.width &&
			this.posY >= player.posY - player.height &&
			this.posY <= player.posY + player.height
		);
	}
	selfKill() {
		this.stats.health = 0;
	}
	resetStats(): void {
		this.stats = { ...this.init_stats };
	}
	spawnAwayFromPlayers(
		players: { posX: number; posY: number }[],
		minDistance: number = 200
	) {
		const mapWidthPixels = defaultMap.arenaMap[0].length * defaultMap.TILE_SIZE;
		const mapHeightPixels = defaultMap.arenaMap.length * defaultMap.TILE_SIZE;
		let attempts = 0;
		do {
			this.posX = Math.random() * (mapWidthPixels - this.width);
			this.posY = Math.random() * (mapHeightPixels - this.height);
			attempts++;
		} while (
			attempts < 200 &&
			(checkMapCollision(
				this.posX,
				this.posY,
				this.width,
				this.height,
				defaultMap
			) ||
				players.some(
					p => Math.hypot(p.posX - this.posX, p.posY - this.posY) < minDistance
				))
		);
	}
}
