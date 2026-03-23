import type { Player } from '../../player/Player.ts';
import type { Stats } from '../../type.ts';
import { Enemy } from './enemy.ts';

const tankEnemySource = '../images/sprites/entity/enemy/bazooka-mouse.png';


export class BazookaEnemy extends Enemy {
	constructor(
		stats: Stats  ={
			health: 200,
			damage: 30,
			score: 100,
			level: 2,
			speed: 1,
		},
		spriteSource: string = tankEnemySource,
		width: number = 65,
		height: number = 70
	) {
        super (stats, spriteSource, width, height);
    }
}
