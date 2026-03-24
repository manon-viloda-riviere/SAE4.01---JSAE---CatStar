import type { Stats } from '../../type.ts';
import { Enemy } from './enemy.ts';

const sniperEnemySource = '../images/sprites/entity/enemy/sniper-mouse.png';


export class SniperEnemy extends Enemy {
    constructor(
        stats: Stats  ={
            health: 100,
            damage: 60,
            score: 200,
            level: 3,
            speed: 5,
        },
        spriteSource: string = sniperEnemySource,
        width: number = 65,
        height: number = 70
    ) {
        super (stats, spriteSource, width, height);
    }
}
