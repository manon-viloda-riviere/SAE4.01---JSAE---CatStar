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


// SPRITES

export type Sprites = {
    front: HTMLImageElement,
    back: HTMLImageElement,
    left: HTMLImageElement,
    right: HTMLImageElement,
	upRight: HTMLImageElement,
    upLeft: HTMLImageElement,
    downLeft: HTMLImageElement,
    downRight: HTMLImageElement,
};

// setting defaults sprites, but this option can be used to custommize the player avatar
export const defaultSprites = {
    front: new Image(),
    back: new Image(),
    left: new Image(),
    right: new Image(),
	upRight: new Image(),
    upLeft: new Image(),
    downLeft: new Image(),
    downRight: new Image(),
};

defaultSprites.front.src = '../images/sprites/default/front.png';
defaultSprites.back.src = '../images/sprites/default/back.png';
defaultSprites.left.src = '../images/sprites/default/left.png';
defaultSprites.right.src = '../images/sprites/default/right.png';
defaultSprites.upRight.src = '../images/sprites/default/backRight.png';
defaultSprites.upLeft.src = '../images/sprites/default/backLeft.png';
defaultSprites.downLeft.src = '../images/sprites/default/frontLeft.png';
defaultSprites.downRight.src = '../images/sprites/default/frontRight.png';

