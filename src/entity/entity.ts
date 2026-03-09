import type { Player } from '../player/Player';

export interface Entity {
	doDamage: (entity: Player) => void;
	health: (health: number) => void;
}
