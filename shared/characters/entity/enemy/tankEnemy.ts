import type { Stats } from '../../type.ts';
import { Enemy } from './enemy.ts';

const tankEnemySource = '../images/sprites/entity/enemy/tank-mouse.png';


export class TankEnemy extends Enemy {
	constructor(
		stats: Stats  ={
			health: 300,
			damage: 40,
			score: 300,
			level: 4,
			speed: 0.5,
		},
		spriteSource: string = tankEnemySource,
		width: number = 100,
		height: number = 80
	) {
        super (stats, spriteSource, width, height);
    }
}
