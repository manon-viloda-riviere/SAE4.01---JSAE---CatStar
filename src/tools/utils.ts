import type { Player } from '../../shared/characters/player/Player.ts';
import { type Map, TILE_TYPES } from '../../shared/map.ts';

export function checkMapCollision(
	newX: number,
	newY: number,
	width: number,
	height: number,
	map: Map
): boolean {
	// player borders
	const leftTile = Math.floor(newX / map.TILE_SIZE);
	const rightTile = Math.floor((newX + width) / map.TILE_SIZE);
	const topTile = Math.floor(newY / map.TILE_SIZE);
	const bottomTile = Math.floor((newY + height) / map.TILE_SIZE);

	// canvas limits
	if (
		leftTile < 0 ||
		topTile < 0 ||
		bottomTile >= map.arenaMap.length ||
		rightTile >= map.arenaMap[0].length
	) {
		return true;
	}

	// On vérifie toutes les cases que le joueur chevauche
	for (let y = topTile; y <= bottomTile; y++) {
		for (let x = leftTile; x <= rightTile; x++) {
			if (
				map.arenaMap[y][x] === TILE_TYPES.WALL ||
				map.arenaMap[y][x] === TILE_TYPES.WATER
			) {
				return true; // collision
			}
		}
	}

	return false; //no collision
}

export function displayStats(player: Player) {
	const statsContainer = document.querySelector('.stats-container');
	if (!statsContainer) {
		console.error('Stats container not found');
		return;
	}
	// Clear previous stats
	statsContainer.innerHTML = '';
	// Create new stats elements
	const scoreElement = document.createElement('p');
	// set color to black
	scoreElement.style.color = 'black';
	scoreElement.textContent = `Score: ${player.stats.score}`;
	const levelElement = document.createElement('p');
	levelElement.style.color = 'black';
	levelElement.textContent = `Level: ${player.stats.level}`;
	const damageElement = document.createElement('p');
	damageElement.style.color = 'black';
	damageElement.textContent = `Damage: ${player.stats.damage}`;
	const healthElement = document.createElement('p');
	healthElement.style.color = 'black';
	healthElement.textContent = `Health: ${player.stats.health}`;
	// const speedElement = document.createElement('p');
	// speedElement.style.color = 'black';
	// speedElement.textContent = `Speed: ${player.stats.speed}`;
	const speedElement = progressBar(20, 100, 'Speed');
	// Append stats to container
	statsContainer.appendChild(scoreElement);
	statsContainer.appendChild(levelElement);
	statsContainer.appendChild(damageElement);
	statsContainer.appendChild(healthElement);
	statsContainer.innerHTML += speedElement;
}
function progressBar(value: number, max: number, name: string): string {
	return `<div class="text-black">speed<div class="w-100 h-5 bg-gray-500 rounded-xl"><div class="w-${value}/${max} h-5 bg-red-500 rounded-xl"></div></div></div>`;
}
