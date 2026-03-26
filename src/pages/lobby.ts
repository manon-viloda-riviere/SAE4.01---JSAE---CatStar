import { io, type Socket } from 'socket.io-client';
import type { RoomInfo } from '../../shared/types';
import { router } from '../router';

let lobbySocket: Socket | null = null;

function getDifficultyLabel(d: number): string {
	if (d === 1) return 'Facile';
	if (d === 2) return 'Moyen';
	return 'Difficile';
}

function getDifficultyColor(d: number): string {
	if (d === 1) return '#5CB276';
	if (d === 2) return '#e6a817';
	return '#e04040';
}

function renderRoomList(rooms: RoomInfo[]) {
	const container = document.querySelector('.room-list');
	if (!container) return;

	if (rooms.length === 0) {
		container.innerHTML =
			'<p class="text-gray-300 text-center py-6">Aucune partie disponible — créez-en une !</p>';
		return;
	}

	container.innerHTML = rooms
		.map(room => {
			const diffColor = getDifficultyColor(room.difficulty);
			return `
		<div class="room-card">
			<div class="room-info">
				<span class="room-name">${room.name}</span>
				<div class="room-meta">
					<span class="room-players">${room.playerCount}/${room.maxPlayers} joueurs</span>
					<span class="room-difficulty" style="color:${diffColor}">${getDifficultyLabel(room.difficulty)}</span>
					<span class="room-status ${room.inProgress ? 'in-progress' : 'waiting'}">
						${room.inProgress ? 'En cours' : 'En attente'}
					</span>
				</div>
			</div>
			<button class="join-room-btn" data-room-id="${room.id}"
				${room.playerCount >= room.maxPlayers ? 'disabled' : ''}>
				${room.playerCount >= room.maxPlayers ? 'Pleine' : 'Rejoindre'}
			</button>
		</div>`;
		})
		.join('');

	container.querySelectorAll('.join-room-btn').forEach(btn => {
		btn.addEventListener('click', () => {
			const id = (btn as HTMLElement).dataset.roomId;
			if (id) joinRoom(id);
		});
	});
}

function joinRoom(roomId: string) {
	sessionStorage.setItem('multiRoomId', roomId);
	cleanup();
	router.navigate('/game/multi');
}

function cleanup() {
	if (lobbySocket) {
		lobbySocket.removeAllListeners();
		lobbySocket.disconnect();
		lobbySocket = null;
	}
}

export function initLobby() {
	cleanup();

	lobbySocket = io('http://localhost:8080', { autoConnect: true });

	lobbySocket.on('connect', () => {
		lobbySocket?.emit('listRooms', (rooms: RoomInfo[]) => {
			renderRoomList(rooms);
		});
	});

	lobbySocket.on('roomListUpdated', (rooms: RoomInfo[]) => {
		renderRoomList(rooms);
	});

	// Create room form
	const createBtn = document.querySelector('.create-room-btn');
	createBtn?.addEventListener('click', () => {
		const nameInput = document.querySelector(
			'.room-name-input'
		) as HTMLInputElement;
		const diffSelect = document.querySelector(
			'.room-difficulty-select'
		) as HTMLSelectElement;

		const name = nameInput?.value.trim() || 'Partie sans nom';
		const difficulty = parseInt(diffSelect?.value || '1');

		lobbySocket?.emit(
			'createMultiRoom',
			{ name, difficulty },
			(res: { roomId: string }) => {
				sessionStorage.setItem('multiRoomId', res.roomId);
				cleanup();
				router.navigate('/game/multi');
			}
		);
	});
}
