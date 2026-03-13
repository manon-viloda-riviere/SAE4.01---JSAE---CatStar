// SPRITES

export type Sprites = {
    up: HTMLElement,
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
    up: new Image(),
    front: new Image(),
    back: new Image(),
    left: new Image(),
    right: new Image(),
	upRight: new Image(),
    upLeft: new Image(),
    downLeft: new Image(),
    downRight: new Image(),
};

defaultSprites.up.src=='../images/sprites/default/front.png';
defaultSprites.front.src = '../images/sprites/default/front.png';
defaultSprites.back.src = '../images/sprites/default/back.png';
defaultSprites.left.src = '../images/sprites/default/left.png';
defaultSprites.right.src = '../images/sprites/default/right.png';
defaultSprites.upRight.src = '../images/sprites/default/backRight.png';
defaultSprites.upLeft.src = '../images/sprites/default/backLeft.png';
defaultSprites.downLeft.src = '../images/sprites/default/frontLeft.png';
defaultSprites.downRight.src = '../images/sprites/default/frontRight.png';



export function chooseSprite(dy:number, dx:number, sprites:Sprites): HTMLImageElement {
    
    //upright
    if (dx > 0 && dy < 0) {
        return sprites.upRight;
    
    //upleft
    } else if (dx < 0 && dy < 0) {
        return sprites.upLeft;

    //downright
    } else if (dx > 0 && dy > 0) {
        return sprites.downRight;

    //downleft
    } else if (dx < 0 && dy > 0) {
        return sprites.downLeft;

    //right
    } else if (dx > 0) {
        return sprites.right;

    //left
    } else if (dx < 0) {
        return sprites.left;

    //up
    } else if (dy < 0) {
        return sprites.back;

    //down
    } else if (dy > 0) {
        return sprites.front;

    //no movement: default sprite is front
    } else {
        return sprites.front;
    }
}