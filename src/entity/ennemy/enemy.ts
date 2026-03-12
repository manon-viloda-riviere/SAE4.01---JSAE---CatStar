import { Player } from '../../player/Player';
import type { Stats } from '../../player/type';
import type { Entity } from '../entity';

/**
 * Score of an enemy represent score given to player
 */
export class Enemy implements Entity {
	stats: Stats;
	posX: number = Math.random() * 50;
	posY: number = Math.random() * 50;
	constructor(stats: Stats) {
		this.stats = stats;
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
}
