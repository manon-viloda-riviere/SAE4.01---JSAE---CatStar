import type { Player } from '../player/Player';
import type { Stats } from '../player/type';

export interface Entity {
	stats: Stats;
	doDamage: (entity: Player) => void;
	health: (health: number) => void;
	// give score to a given entity
	giveScore: (entity: Player) => void;
	takeDamage: (damage: number) => void;
}
