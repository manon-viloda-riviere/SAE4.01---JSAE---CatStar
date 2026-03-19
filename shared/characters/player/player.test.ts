// test for player class
import { beforeEach, describe, it } from 'node:test';
import { Player } from './Player.ts';
import assert from 'node:assert/strict';
import { defaultStats } from '../type.ts';

describe('Player class', () => {
	let player: Player;
	beforeEach(() => {
		player = new Player('test');
	});

	it('should initialize with default stats', () => {
		const stats = player.stats;
		assert.equal(stats.score, defaultStats.score);
		assert.equal(stats.level, defaultStats.level);
		assert.equal(stats.damage, defaultStats.damage);
		assert.equal(stats.speed, defaultStats.speed);
	});

	it('should add score correctly', () => {
		const currentScore = player.stats.score;
		player.addScore(10);
		const stats = player.stats;
		assert.equal(stats.score, currentScore + 10);
	});
});
