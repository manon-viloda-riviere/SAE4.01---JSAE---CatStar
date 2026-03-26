import type { Player } from "../characters/player/Player.ts";
import { Bonus } from "./bonus.ts";

const spriteSpeedBoost = '../images/bonus/speedBoost.png';

export class SpeedBoost extends Bonus {
    boost: number;

    constructor () {
        super (spriteSpeedBoost, 30, 40);
        this.boost = 1.5; //default value
    }

    getBonusAdvatage(player: Player): void {
        player.stats.speed*= this.boost;
    }
}