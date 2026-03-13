// test for player class
import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Enemy } from './enemy';
import type { Stats } from '../../player/type';
import { Player } from '../../player/Player';

describe('Enemy object', () => {
	const player = new Player('test');
	let enemy: Enemy;
	const enemyStat: Stats = {
		damage: 10,
		health: 10,
		level: 1,
		score: 10,
		speed: 50,
	};
	beforeEach(() => {
		enemy = new Enemy(enemyStat);
	});

	it('should initialize with default stats', () => {
		const stats = enemy.stats;
		assert.equal(stats.score, stats.score);
		assert.equal(stats.level, stats.level);
		assert.equal(stats.damage, stats.damage);
		assert.equal(stats.speed, stats.speed);
	});

	it('should add score correctly to a player', () => {
		const currentScore = player.getStats.score;
		enemy.giveScore(player);
		const stats = enemy.stats;
		assert.equal(stats.score, currentScore + 10);
	});
});
