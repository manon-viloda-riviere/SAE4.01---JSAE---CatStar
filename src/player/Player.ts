import { defaultStats, type Stats } from './type';

const defaultPlayerSprite = new Image();
defaultPlayerSprite.src = '../images/sprites/default/front.png';

export class Player {
	static counter: number = 0;
	private id: number;
	private pseudo: string;
	private stats: Stats;
	private sprite: HTMLImageElement;
	posX: number;
	posY: number;

	constructor(pseudo:string) {
		this.id = Player.counter++;
		//defaults attributes
		this.stats = defaultStats;
		this.sprite = defaultPlayerSprite;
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
	public getSprite(): HTMLImageElement {
		return this.sprite;
	}

	//setters
	public changePseudo(newPseudo: string) {
		this.pseudo = newPseudo;
	}
	public changeSprite(newSprite:HTMLImageElement) {
		this.sprite = newSprite;
	}
	public addScore(score: number) {
		this.stats.score += score;
	}
	public takeDamage(damage: number) {
		this.stats.health -= damage;
	}

}
