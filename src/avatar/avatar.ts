import { Player } from "../player/Player";
import { defaultSprites } from "../sprites/sprites";

export type Avatar = {
	x: number;
	y: number;
	speed: number;
	sprite: HTMLImageElement;
};

export const defaultAvatar: Avatar = {
    x: 0,
    y: 0,
    speed: 0,
    sprite: new Image()
};
 
export function initAvatarPlayer(player: Player, avatar:Avatar) {
	avatar.sprite = defaultSprites.front;
	avatar.speed = player.getStats.speed;
}