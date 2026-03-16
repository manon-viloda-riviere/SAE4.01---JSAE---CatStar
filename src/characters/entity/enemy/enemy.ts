import { Character } from '../../character.ts';
import { Player } from '../../player/Player.ts';
import type { Stats } from '../../type.ts';
import type { Entity } from '../entity.ts';
import { checkMapCollision } from '../../../tools/utils.ts';
import { defaultMap } from '../../../map.ts';

const defaultEnemySource = '../images/sprites/default/back.png';
/**
 * Score of an enemy represent score given to player
 */
export class Enemy extends Character implements Entity {
	static counter: number = 0;
	private id: number;
	posX: number;
	posY: number;
	private moveTick: number = 0;
	// angle de mouv
	private moveAngle: number = Math.random();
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
		if (!checkMapCollision (this.posX + speedX, this.posY, this.width, this.height, defaultMap)) {
			this.posX += speedX;
		}
		if (!checkMapCollision (this.posX, this.posY + speedY, this.width, this.height, defaultMap)) {
			this.posY += speedY;
		}
		console.log(this.moveAngle);

		// keep enemy in canvas
		this.posX = Math.max(0, Math.min(this.posX, canvasWidth - this.width));
		this.posY = Math.max(0, Math.min(this.posY, canvasHeight - this.height));
	}
	
}

const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
	context = canvas.getContext('2d')!;

export function displayEnemy(enemy: Enemy) {
	const enemySprite = new Image();
	enemySprite.src = enemy.spriteSource;

	if (enemySprite.complete) {
		context.drawImage(
			enemySprite,
			enemy.posX,
			enemy.posY,
			enemy.width,
			enemy.height
		);
	}
}
