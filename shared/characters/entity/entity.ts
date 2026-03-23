import type { Player } from '../player/Player';

export interface Entity {
	doDamage: (entity: Player) => void;
	health: (health: number) => void;
	// give score to a given entity
	giveScore: (entity: Player) => void;
	takeDamage: (damage: number) => void;
}
