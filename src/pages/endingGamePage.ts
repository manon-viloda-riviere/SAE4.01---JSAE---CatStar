import type { GameResults } from '../../shared/types';
import { router } from '../router';

function formatDuration(ms: number): string {
	const totalSec = Math.floor(ms / 1000);
	const min = Math.floor(totalSec / 60);
	const sec = totalSec % 60;
	return `${min}:${sec.toString().padStart(2, '0')}`;
}

function renderResults(results: GameResults) {
	const durationEl = document.querySelector('.result-duration');
	if (durationEl) {
		durationEl.innerHTML = `<p class="text-xl">Durée : <strong>${formatDuration(results.duration)}</strong></p>`;
	}

	const teamScoreEl = document.querySelector('.result-team-score');
	if (teamScoreEl) {
		teamScoreEl.innerHTML = `<p class="text-2xl font-bold">Score d'équipe : <span class="text-yellow-300">${results.teamScore}</span></p>`;
	}

	const tableContainer = document.querySelector('.result-table-container');
	if (tableContainer && results.players.length > 0) {
		const sorted = [...results.players].sort((a, b) => b.score - a.score);
		const rows = sorted
			.map(
				(p, i) => `
			<tr class="${i === 0 ? 'text-yellow-300 font-bold' : ''}">
				<td class="p-3">${i + 1}</td>
				<td class="p-3">${p.pseudo}</td>
				<td class="p-3">${p.score}</td>
				<td class="p-3">${p.kills}</td>
			</tr>`
			)
			.join('');

		tableContainer.innerHTML = `
			<table class="results-table w-full text-center">
				<thead>
					<tr class="border-b border-white/30">
						<th class="p-3">#</th>
						<th class="p-3">Joueur</th>
						<th class="p-3">Score</th>
						<th class="p-3">Kills</th>
					</tr>
				</thead>
				<tbody>${rows}</tbody>
			</table>`;
	}
}

export function initEndingPage(winGame: boolean) {
	const title = document.querySelector('.game-result-title');
	if (title) {
		title.textContent = winGame ? 'Victoire !' : 'Défaite...';
		if (winGame) {
			title.classList.add('text-green-400');
		} else {
			title.classList.add('text-red-400');
		}
	}

	// Load results from sessionStorage
	const resultsJson = sessionStorage.getItem('gameResults');
	const mode = sessionStorage.getItem('gameMode') || 'solo';

	if (resultsJson) {
		try {
			const results: GameResults = JSON.parse(resultsJson);
			renderResults(results);
		} catch {
			// ignore parse errors
		}
	}

	// Replay button
	const replayBtn = document.querySelector('.replay-btn');
	replayBtn?.addEventListener('click', () => {
		if (mode === 'multi') {
			router.navigate('/lobby');
		} else {
			router.navigate('/niveau');
		}
	});
}
