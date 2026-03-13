import { defaultStats, type Stats } from './type';

const defaultPlayerSprite = new Image();
defaultPlayerSprite.src = '../images/sprites/default/front.png';

export class Player {

	//player id
	private id: number;
	//player pseudo
	private pseudo: string;
	private stats: Stats;
	//player sprites
	private sprite: HTMLImageElement;

	//in game stats
	x: number;
	y: number;


	constructor(id:number, pseudo:string) {
		this.id=id;
		// default stats
		this.stats = defaultStats;
		this.sprite = defaultPlayerSprite;
		this.pseudo=pseudo;
		this.x=0;
		this.y=0;
	}

	//getters
	
	public get getStats(): Stats {
		return this.stats;
	}
	public getSprite(): HTMLImageElement {
		return this.sprite;
	}

	//setters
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
