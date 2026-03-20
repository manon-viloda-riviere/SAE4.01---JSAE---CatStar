import { Character } from '../character.ts';
import { defaultStats, type Stats } from '../type.ts';
import { defaultMap } from '../../../shared/map.ts';
import { checkMapCollision } from '../../../src/tools/utils.ts';


//need to change the default sprite source by the upview.png image for the mouse deplacement
const defaultPlayerSpriteSource = '../images/sprites/default/upView.png';

export class Player extends Character {
	static counter: number = 0;
	id: number;
	pseudo: string;

	constructor(pseudo: string) {
		super(defaultStats, defaultPlayerSpriteSource, 30, 50);

		this.id = Player.counter;
		Player.counter++;
		this.pseudo = pseudo;

		//calculations map size
		const mapWidthPixels = defaultMap.arenaMap[0].length * defaultMap.TILE_SIZE;
		const mapHeightPixels = defaultMap.arenaMap.length * defaultMap.TILE_SIZE;

		do {
			//generating new position
			this.posX = Math.random() * (mapWidthPixels - this.width);
			this.posY = Math.random() * (mapHeightPixels - this.height);

			//do it while the enemy is in an impossible place
		} while (
			checkMapCollision(
				this.posX,
				this.posY,
				this.width,
				this.height,
				defaultMap
			)
		);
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
