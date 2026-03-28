import type { Stats } from '../../type';

export const defaultEnemyStats: Stats = {
	health: 100,
	damage: 40,
	score: 200,
	level: 3,
	speed: 2,
    shootingSpeed: 0 // this enemy do not shoot
};

export const bazookaStats: Stats = {
	health: 200,
    damage: 30,
    score: 100,
    level: 2,
    speed: 1,
    shootingSpeed: 1000

};

export const lieutenantStats: Stats = {
    health: 150,
    damage: 10,
    score: 80,
    level: 3,
    speed: 2,
    shootingSpeed: 500

};

export const tankStats: Stats = {
    health: 300,
    damage: 100,
    score: 300,
    level: 4,
    speed: 0.5,
    shootingSpeed: 1500
};

export const sniperStats: Stats = {
	health: 70,
	damage: 40,
	score: 200,
	level: 3,
	speed: 2,
    shootingSpeed: 600 // this enemy do not shoot
};
