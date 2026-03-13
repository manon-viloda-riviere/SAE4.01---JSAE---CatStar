import { defaultStats, type Stats } from './type.ts';

//need to change the default sprite source by the upview.png image for the mouse deplacement
const defaultPlayerSpriteSource = '../images/sprites/default/front.png';

export class Player {
	static counter: number = 0;
	private id: number;
	private pseudo: string;
	private stats: Stats;
	//player sprites
	private spriteSource: string;

	//in game stats
	posX: number;
	posY: number;

	constructor(pseudo: string) {
		this.id = Player.counter;
		Player.counter++;
		// default stats
		this.stats = defaultStats;
		this.spriteSource = defaultPlayerSpriteSource;
		this.pseudo = pseudo;
		this.posX = 0;
		this.posY = 0;
	}

	//getters
	public get getId(): number {
		return this.id;
	}
	public get getPseudo(): string {
		return this.pseudo;
	}
	public get getStats(): Stats {
		return this.stats;
	}
	public getSprite(): string {
		return this.spriteSource;
	}

	//setters
	public changePseudo(newPseudo: string) {
		this.pseudo = newPseudo;
	}

	public changeSprite(newSprite: string) {
		this.spriteSource = newSprite;
	}
	public addScore(score: number) {
		this.stats.score += score;
	}
	public takeDamage(damage: number) {
		this.stats.health -= damage;
	}
}
