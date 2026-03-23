import { type Stats } from './type.ts';

export class Character {
	//maybe making some attributes privates
	stats: Stats;
	spriteSource: string;

	width: number;
	height: number;
	posX: number;
	posY: number;
	angle: number;

	constructor(stats: Stats, sprite: string, width: number, height: number) {
		this.stats = stats;
		this.spriteSource = sprite;
		this.width = width;
		this.height = height;
		this.posX = 50;
		this.posY = 30;
		this.angle = 0;
	}

	takeDamage(damage: number) {
		this.stats.health -= damage;
	}
	doDamage(entity: Character) {
		entity.takeDamage(this.stats.damage);
	}
	health(health: number) {
		this.stats.health += health;
	}
	move(angle: number, canvasWidth: number, canvasHeight: number) {
		const speedX = Math.cos(angle) * this.stats.speed * 0.5;
		const speedY = Math.sin(angle) * this.stats.speed * 0.5;
		this.posX += speedX;
		this.posY += speedY;
		// keep in canvas
		this.posX = Math.max(0, Math.min(this.posX, canvasWidth - this.width));
		this.posY = Math.max(0, Math.min(this.posY, canvasHeight - this.height));
	}
}
