import type { Stats } from '../../type';
import { Enemy } from './enemy';

const tankEnemySource = '../images/sprites/entity/enemy/tank-mouse.png';


export class TankEnemy extends Enemy {
	constructor(
		stats: Stats,
		spriteSource: string = tankEnemySource,
		width: number = 25,
		height: number = 40
	) {
        super (stats, spriteSource, width, height);

        this.stats.speed = 2;
        this.stats.health = 40;

    }
}
