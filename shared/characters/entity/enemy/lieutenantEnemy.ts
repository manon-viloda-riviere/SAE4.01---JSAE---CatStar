import type { Stats } from '../../type.ts';
import { Enemy } from './enemy.ts';

const lieutenantEnemySource = '../images/sprites/entity/enemy/lieutenant-souris.png';


export class LieutenantEnemy extends Enemy {
	constructor(
		stats: Stats  ={
			health: 150,
			damage: 20,
			score: 80,
			level: 3,
			speed: 2,
		},
		spriteSource: string = lieutenantEnemySource,
		width: number = 25,
		height: number = 40
	) {
        super (stats, spriteSource, width, height);
    }
}
