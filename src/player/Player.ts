import { Character } from '../character/character.ts';
import { defaultStats, type Stats } from './type.ts';

//need to change the default sprite source by the upview.png image for the mouse deplacement
const defaultPlayerSpriteSource = '../images/sprites/default/front.png';

export class Player extends Character {
	static counter: number = 0;
	private id: number;
	private pseudo: string;

	constructor(pseudo: string) {
		super(defaultStats, defaultPlayerSpriteSource, 65, 65);

		this.id = Player.counter;
		Player.counter++;
		this.pseudo = pseudo;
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
}
