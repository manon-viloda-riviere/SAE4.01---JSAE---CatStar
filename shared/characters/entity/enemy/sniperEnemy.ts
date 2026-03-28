import type { Stats } from '../../type.ts';
import { Enemy } from './enemy.ts';

const sniperEnemySource = '../images/sprites/entity/enemy/sniper-mouse.png';

export class SniperEnemy extends Enemy {
	constructor(
		stats: Stats,
		spriteSource: string = sniperEnemySource,
		width: number = 65,
		height: number = 65
	) {
		super(stats, spriteSource, width, height);
	}
	canShoot(): boolean {
		return true;
	}
}
