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
	move(angle: number){
		
	}
}
