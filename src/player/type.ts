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
