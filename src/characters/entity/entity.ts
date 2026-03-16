import type { Player } from '../../../shared/characters/player/Player';
import type { Stats } from '../../../shared/characters/type';

export interface Entity {
	stats: Stats;
	doDamage: (entity: Player) => void;
	health: (health: number) => void;
	// give score to a given entity
	giveScore: (entity: Player) => void;
	takeDamage: (damage: number) => void;
}
