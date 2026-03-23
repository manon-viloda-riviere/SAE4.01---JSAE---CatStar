export class Missile {
	posX: number;
	posY: number;
	angle: number;
	speed: number;
	size: number;
	playerId: number;
	damage: number;

	constructor(x: number, y: number, angle: number, playerID:number, damage: number) {
		this.posX = x;
		this.posY = y;
		this.angle = angle;
		this.speed = 10; //default speed
		this.size = 5; //default size
		this.playerId = playerID;
		this.damage = damage;
	}

	update() {
		this.posX += Math.cos(this.angle) * this.speed;
		this.posY += Math.sin(this.angle) * this.speed;
	}
}
