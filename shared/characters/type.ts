// can be change
export type Stats = {
	score: number;
	level: number;
	damage: number;
	speed: number;
	health: number;
	shootingSpeed?: number;
};
// can be change
export const defaultStats: Stats = {
	score: 0,
	level: 1,
	damage: 10,
	speed: 4,
	health: 10,
	shootingSpeed: 300 //(300ms)
};
