import type { Stats } from '../../type';
import { Enemy } from './enemy';

const tankEnemySource = '../images/sprites/entity/enemy/lieutenant-souris.png';


export class LieutenantEnemy extends Enemy {
	constructor(
		stats: Stats,
		spriteSource: string = tankEnemySource,
		width: number = 25,
		height: number = 40
	) {
        super (stats, spriteSource, width, height);

        this.stats.speed = 5;
        this.stats.health = 15;

    }
}
