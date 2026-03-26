import type { Player } from "../characters/player/Player";
import { Bonus } from "./bonus";

const spriteSpeedBoost = '../images/bonus/speedBoost.png';

export class SpeedBoost extends Bonus {
    boost: number;

    constructor (width: number, height: number, posX: number, posY: number) {
        super (spriteSpeedBoost, width, height, posX, posY);
        this.boost = 0.5; //default value
    }

    getBonusAdvatage(player: Player): void {
        player.stats.speed*= this.boost;
    }
}