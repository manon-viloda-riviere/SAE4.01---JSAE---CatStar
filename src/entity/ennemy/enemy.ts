import { Player } from '../../player/Player';
import type { Stats } from '../../player/type';
import type { Entity } from '../entity';

export class Enemy implements Entity {
	stats: Stats;
	constructor(stats: Stats) {
		this.stats = stats;
	}
	doDamage(entity: Player) {
		throw new Error('must be impliment');
	}
	health(health: number) {
		throw new Error('must be impliment');
	}
}
