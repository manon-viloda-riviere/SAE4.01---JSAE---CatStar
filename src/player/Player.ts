import { defaultStats, type Stats } from './type';

export class Player {
	private stats: Stats;
	// other props
	private sprite: string;
	constructor() {
		// default stats
		this.stats = defaultStats;
		this.sprite = '../images/sprites/front.png'; //default sprite
		//TODO: making an undefined sprite as the initial sprite
	}

	//getters
	public get getStats(): Stats {
		return this.stats;
	}
	public getSprite(): string {
		return this.sprite;
	}

	//setters
	public changeSprite(newSprite:string) {
		this.sprite = newSprite;
	}

	public addScore(score: number) {
		this.stats.score += score;
	}
	public takeDamage(damage: number) {
		this.stats.health -= damage;
	}

}
