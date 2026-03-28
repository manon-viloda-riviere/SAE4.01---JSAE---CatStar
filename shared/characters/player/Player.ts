import { Character } from '../character.ts';
import { defaultStats } from '../type.ts';

//need to change the default sprite source by the upview.png image for the mouse deplacement
const defaultPlayerSpriteSource = '../images/sprites/default/upView.png';

export class Player extends Character {
	static counter: number = 0;
	id: number;
	pseudo: string;
	kills: number = 0;
	constructor(pseudo: string) {
		super({...defaultStats}, defaultPlayerSpriteSource, 30, 50);

		this.id = Player.counter;
		Player.counter++;
		this.pseudo = pseudo;

		this.stats.score = 0; //reinitialize the score for every new player in game
	}

	// //getters
	// public get getId(): number {
	// 	return this.id;
	// }
	// public get getPseudo(): string {
	// 	return this.pseudo;
	// }
	// public get getStats(): Stats {
	// 	return this.stats;
	// }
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
	addKill() {
		this.kills++;
	}
}
