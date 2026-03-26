import type { Player } from "../characters/player/Player";

export abstract class Bonus {
    sprite: string;
    width: number;
    height: number;
    posX: number;
    posY: number;

    constructor (sprite:string, width: number, height: number, posX: number, posY: number) {
        this.sprite = sprite;
        this.width = width;
        this.height = height;
        this.posX = posX;
        this.posY = posY;
    }

    abstract getBonusAdvatage(player: Player) : void;
}