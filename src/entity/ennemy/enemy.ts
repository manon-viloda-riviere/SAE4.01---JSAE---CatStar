import { Player } from '../../player/Player';
import type { Stats } from '../../player/type';
import type { Entity } from '../entity';

/**
 * Score of an enemy represent score given to player
 */
export class Enemy implements Entity {
	stats: Stats;
	constructor(stats: Stats) {
		this.stats = stats;
	}
	doDamage(entity: Player) {
		throw new Error('must be impliment');
	}
	health(health: number) {
		this.stats.health += health;
	}
	giveScore(entity: Player) {
		entity.addScore(this.stats.score);
	}
}
