import { defaultStats, type Stats } from './type';

export class Player {
	private stats: Stats;
	// other props
	constructor() {
		// default stats
		this.stats = defaultStats;
	}
	public get getStats(): Stats {
		return this.stats;
	}
	public addScore(score: number) {
		this.stats.score += score;
	}
	public takeDamage(damage: number) {
		this.stats.health -= damage;
	}
}
