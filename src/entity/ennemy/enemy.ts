import { Player } from '../../player/Player';
import type { Entity } from '../entity';
import type { Stats } from '../player/type';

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
