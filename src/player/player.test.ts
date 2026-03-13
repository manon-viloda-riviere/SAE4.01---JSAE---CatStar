// test for player class
import { beforeEach, describe, it } from 'node:test';
import { Player } from './Player';
import assert from 'node:assert/strict';
import { defaultStats } from './type';

describe('Player class', () => {
	let player: Player;
	beforeEach(() => {
		player = new Player(0, 'test');
	});

	it('should initialize with default stats', () => {
		const stats = player.getStats;
		assert.equal(stats.score, defaultStats.score);
		assert.equal(stats.level, defaultStats.level);
		assert.equal(stats.damage, defaultStats.damage);
		assert.equal(stats.speed, defaultStats.speed);
	});

	it('should add score correctly', () => {
		const currentScore = player.getStats.score;
		player.addScore(10);
		const stats = player.getStats;
		assert.equal(stats.score, currentScore + 10);
	});
});
