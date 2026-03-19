import { Character } from '../../character.ts';
import { Player } from '../../player/Player.ts';
import type { Stats } from '../../type.ts';
import type { Entity } from '../entity.ts';
import { checkMapCollision } from '../../../../src/tools/utils.ts';
import { defaultMap } from '../../../../shared/map.ts';

const defaultEnemySource = '../images/sprites/default/back.png';
/**
 * Score of an enemy represent score given to player
 */
export class Enemy extends Character implements Entity {
	static counter: number = 0;
	id: number;
	moveTick: number = 0;
	// angle de mouv
	moveAngle: number = Math.random();
	constructor(
		stats: Stats,
		spriteSource: string = defaultEnemySource,
		width: number = 64,
		height: number = 64
	) {
		super(stats, spriteSource, width, height);
		this.id = Enemy.counter++;

		//pour l'instant, l'ennemy peut apparaitre dans un mur
		this.posX = Math.random() * 500;
		this.posY = Math.random() * 500;
	}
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
		console.log('player x ET Y ' + player.posX + ' ' + player.posY);
		// TODO: use this.move when other part is good
		// this.move(directionAngle, canvasWidth, canvasHeight);

		const speedX = Math.cos(directionAngle) * this.stats.speed * 0.5;
		const speedY = Math.sin(directionAngle) * this.stats.speed * 0.5;
		this.posX += speedX;
		this.posY += speedY;
		console.log('new pos ' + this.posY);
		console.log('angle ' + directionAngle);

		console.log('new pos X' + this.posX);

		// keep in canvas
		this.posX = Math.max(0, Math.min(this.posX, canvasWidth - this.width));
		this.posY = Math.max(0, Math.min(this.posY, canvasHeight - this.height));
	}
}
