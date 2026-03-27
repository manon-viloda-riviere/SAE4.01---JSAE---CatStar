import type { Enemy } from '@/shared/characters/entity/enemy/enemy';
// + 2%
const UPGRADE_RATIO = 1.02;

export class Round {
	current_wave: number = 0;
	enemies: Enemy[];
	constructor(enemies: Enemy[]) {
		this.enemies = enemies;
	}
	/**
	 * Increase current wave value and improve difficulty
	 */
	getNextWave() {
		this.current_wave++;
		console.log(this.enemies);
		this.enemies.forEach(e => e.resetStats());

		// add random enemies
		for (let i = 0; i < this.getNumberEnemiesToAdd(); i++) {
			const randomChoice =
				this.enemies[Math.floor(Math.random() * this.enemies.length)];
			Object.entries(randomChoice.stats).forEach(([keys, _]) => {
				const key = keys as keyof typeof randomChoice.stats;
				randomChoice.stats[key] *= UPGRADE_RATIO;
			});
		}
	}
	/// update this to update difficulty
	private getNumberEnemiesToAdd(): number {
		return this.current_wave / 2;
	}
}
