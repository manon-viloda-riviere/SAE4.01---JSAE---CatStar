import type { Player } from '../characters/player/Player.ts';
import { Bonus } from './bonus.ts';

const spriteHeart = '../images/bonus/heart.png';

export class Heart extends Bonus {
	health: number;

	constructor() {
		super(spriteHeart, 30, 30);
		this.health = 10; //default value
	}

	getBonusAdvatage(player: Player): void {
		player.health(this.health);
	}
}
