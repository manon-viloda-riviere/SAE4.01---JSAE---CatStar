import { checkMapCollision } from "../../src/tools/utils.ts";
import type { Player } from "../characters/player/Player.ts";
import { defaultMap } from "../map.ts";

export abstract class Bonus {
    sprite: string;
    width: number;
    height: number;
    posX: number;
    posY: number;

    constructor (sprite:string, width: number, height: number) {
        this.sprite = sprite;
        this.width = width;
        this.height = height;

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

    abstract getBonusAdvatage(player: Player) : void;
}