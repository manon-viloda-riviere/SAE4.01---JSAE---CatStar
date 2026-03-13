import type { Player } from "../player/Player";
import { defaultStats, type Stats } from "../player/type";


export class Character {
	stats: Stats;
	posX: number;
	posY: number;

    constructor() {
            //defaults attributes
            this.stats = defaultStats;
            this.posX = 0;
            this.posY = 0;
        }
}