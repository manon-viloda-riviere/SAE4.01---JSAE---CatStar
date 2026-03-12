//PLAYER

// can be change
export type Stats = {
	score: number;
	level: number;
	damage: number;
	speed: number;
	health: number;
};
// can be change
export const defaultStats: Stats = {
	score: 0,
	level: 1,
	damage: 10,
	speed: 5,
	health: 10,
};

// AVATAR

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
