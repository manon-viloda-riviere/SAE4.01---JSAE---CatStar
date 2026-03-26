import type { Player } from '../../shared/characters/player/Player.ts';
import { type Map, TILE_TYPES } from '../../shared/map.ts';
const HEART_SIZE = 50;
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
	const healthElement = progressBar(player.stats.health, 100, 'Health');
	const speedElement = document.createElement('p');
	speedElement.style.color = 'black';
	speedElement.textContent = `Speed: ${player.stats.speed}`;

	// Append stats to container
	statsContainer.appendChild(scoreElement);
	statsContainer.appendChild(levelElement);
	statsContainer.appendChild(damageElement);
	statsContainer.appendChild(speedElement);
	statsContainer.innerHTML += healthElement;
}
function progressBar(value: number, max: number, name: string): string {
	return `<div class="text-black">${name}<div class="w-100 h-5 bg-gray-500 rounded-xl"><div class="w-${value}/${max} h-5 bg-red-500 rounded-xl"></div></div></div>`;
}

export function displayHearts(
	current: number,
	max: number,
	context: CanvasRenderingContext2D,
	width: number
) {
	const emptyHeart = new Image();
	emptyHeart.src = '/public/images/logo.png';
	const hearthImage: HTMLImageElement = new Image();
	hearthImage.src = '/public/images/heart.png';
	// add top right hearts
	if (hearthImage.complete && emptyHeart.complete) {
		for (let i = 0; i < max; i++)
			context.drawImage(
				i >= current ? emptyHeart : hearthImage,
				getMiddleOfScreen(width, i, max),
				0,
				HEART_SIZE,
				HEART_SIZE
			);
	}
}

function getMiddleOfScreen(width: number, i: number, max: number): number {
	return width / 2 + i * (HEART_SIZE + 10) - (max * 60) / 2;
}
