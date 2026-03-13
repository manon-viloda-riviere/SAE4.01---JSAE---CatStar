import { Player } from '../../player/Player.ts';
import type { Stats } from '../../player/type';
import type { Entity } from '../entity';

const defaultEnemySource = '../images/sprites/default/back.png';

const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
	context = canvas.getContext('2d')!;
/**
 * Score of an enemy represent score given to player
 */
export class Enemy implements Entity {
	static counter: number = 0;
	private id: number;
	stats: Stats;
	posX: number;
	posY: number;
	width: number;
	height: number;
	spriteSource: string;
	image: HTMLImageElement;
	private moveTick: number = 0;
	// angle de mouv
	private moveAngle: number = Math.random();
	constructor(
		stats: Stats,
		spriteSource: string = defaultEnemySource,
		width: number = 64,
		height: number = 64
	) {
		this.id = Enemy.counter++;
		this.stats = stats;
		this.spriteSource = spriteSource;
		this.width = width;
		this.height = height;
		this.posX = Math.random() * 500;
		this.posY = Math.random() * 500;

		this.image = new Image();
		this.image.src = this.spriteSource;
	}
	doDamage(entity: Player) {
		entity.takeDamage(this.stats.damage);
	}
	health(health: number) {
		this.stats.health += health;
	}
	giveScore(entity: Player) {
		entity.addScore(this.stats.score);
	}
	takeDamage(damage: number) {
		this.stats.health -= damage;
	}
	randomMove(canvasWidth: number, canvasHeight: number) {
		this.moveTick++;
		// change direction every 60 seconds
		if (this.moveTick % 60 === 0) {
			this.moveAngle = Math.random() * 2 * Math.PI;
		}
		this.posX += Math.cos(this.moveAngle) * this.stats.speed * 0.5;
		this.posY += Math.sin(this.moveAngle) * this.stats.speed * 0.5;
		console.log(this.moveAngle);

		// keep enemy in canvas
		this.posX = Math.max(0, Math.min(this.posX, canvasWidth - this.width));
		this.posY = Math.max(0, Math.min(this.posY, canvasHeight - this.height));
	}
}

export function displayEnemy(enemy: Enemy) {
	if (enemy.image.complete) {
		context.drawImage(
			enemy.image,
			enemy.posX,
			enemy.posY,
			enemy.width,
			enemy.height
		);
	}
}
