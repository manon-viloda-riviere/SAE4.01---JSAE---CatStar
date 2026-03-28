import type { Stats } from '../../type.ts';
import { Enemy } from './enemy.ts';

const lieutenantEnemySource =
	'../images/sprites/entity/enemy/Lieutenant-souris.png';

export class LieutenantEnemy extends Enemy {
	constructor(
		stats: Stats,
		spriteSource: string = lieutenantEnemySource,
		width: number = 60,
		height: number = 60
	) {
		super(stats, spriteSource, width, height);
	}
	canShoot(): boolean {
		return true;
	}
}
