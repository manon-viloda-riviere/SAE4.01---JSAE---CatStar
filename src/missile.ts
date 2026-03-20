export class Missile {
	posX: number;
	posY: number;
	angle: number;
	speed: number;
	size: number;

	constructor(x: number, y: number, angle: number) {
		this.posX = x;
		this.posY = y;
		this.angle = angle;
		this.speed = 10; //default speed
		this.size = 5; //default size
	}

	update() {
		this.posX += Math.cos(this.angle) * this.speed;
		this.posY += Math.sin(this.angle) * this.speed;
	}
}
