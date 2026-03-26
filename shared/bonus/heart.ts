import type { Player } from "../characters/player/Player";
import { Bonus } from "./bonus";

const spriteHeart = '../images/bonus/heart.png';

export class Heart extends Bonus {
    health: number;

    constructor (width: number, height: number, posX: number, posY: number) {
        super (spriteHeart, width, height, posX, posY);
        this.health = 10; //default value
    }

    getBonusAdvatage(player: Player): void {
        player.health(this.health);
    }
}