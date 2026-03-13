import { Character } from '../../character/character.ts';
import { Player } from '../../player/Player.ts';
import type { Stats } from '../../player/type.ts';
import type { Entity } from '../entity.ts';

const defaultEnemySource = '../images/sprites/default/back.png';

const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
	context = canvas.getContext('2d')!;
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
		this.posX += Math.cos(this.moveAngle) * this.stats.speed * 0.5;
		this.posY += Math.sin(this.moveAngle) * this.stats.speed * 0.5;
		console.log(this.moveAngle);

		// keep enemy in canvas
		this.posX = Math.max(0, Math.min(this.posX, canvasWidth - this.width));
		this.posY = Math.max(0, Math.min(this.posY, canvasHeight - this.height));
	}
}
