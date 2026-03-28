import type { Stats } from '../../type.ts';
import { Enemy } from './enemy.ts';

const tankEnemySource = '../images/sprites/entity/enemy/tank-mouse.png';


export class TankEnemy extends Enemy {
	constructor(
		stats: Stats,
		spriteSource: string = tankEnemySource,
		width: number = 100,
		height: number = 80
	) {
        super (stats, spriteSource, width, height);
    }
	canShoot(): boolean {
		return true;
	}
}
