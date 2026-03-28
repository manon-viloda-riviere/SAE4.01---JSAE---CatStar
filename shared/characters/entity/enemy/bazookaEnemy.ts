import type { Stats } from '../../type.ts';
import { Enemy } from './enemy.ts';

const tankEnemySource = '../images/sprites/entity/enemy/bazooka-mouse.png';


export class BazookaEnemy extends Enemy {
	constructor(
		stats: Stats,
		spriteSource: string = tankEnemySource,
		width: number = 65,
		height: number = 70
	) {
        super (stats, spriteSource, width, height);
    }
	canShoot(): boolean {
		return true;
	}
}
