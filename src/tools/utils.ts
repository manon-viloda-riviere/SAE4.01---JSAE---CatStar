import type { Player } from '../../shared/characters/player/Player.ts';
import { checkMapCollision } from '../../shared/map.ts';

export { checkMapCollision };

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
	const speedElement = document.createElement('p');
	speedElement.style.color = 'black';
	speedElement.textContent = `Speed: ${player.stats.speed}`;
	// Append stats to container
	statsContainer.appendChild(scoreElement);
	statsContainer.appendChild(levelElement);
	statsContainer.appendChild(damageElement);
	statsContainer.appendChild(speedElement);
}
