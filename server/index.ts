import { log } from 'console';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
import { Player } from '../shared/characters/player/Player.ts';
import type {
	MoveEvent,
	RoomInfo,
	GameResults,
	PlayerResult,
} from '../shared/types.ts';
import { defaultMap } from '../shared/map.ts';
import { Game } from './Game.ts';
import { Heart } from '../shared/bonus/heart.ts';
import { SpeedBoost } from '../shared/bonus/speedBoost.ts';
import { SniperEnemy } from '../shared/characters/entity/enemy/sniperEnemy.ts';
import {
	bazookaStats,
	defaultEnemyStats,
	lieutenantStats,
	sniperStats,
	tankStats,
} from '../shared/characters/entity/enemy/types.ts';
import { TankEnemy } from '../shared/characters/entity/enemy/tankEnemy.ts';
import { LieutenantEnemy } from '../shared/characters/entity/enemy/lieutenantEnemy.ts';
import { BazookaEnemy } from '../shared/characters/entity/enemy/bazookaEnemy.ts';

const PORT = process.env.PORT || '8080';
const map = defaultMap;
const leaderboard: PlayerResult[] = [];
// ROOM & GAME MANAGEMENT
type RoomData = {
	id: string;
	name: string;
	mode: 'solo' | 'multi';
	game: Game;
	difficulty: number;
	maxPlayers: number;
	bonusCount: number;
	bonusTimer: number;
	createdAt: number;
};

const rooms = new Map<string, RoomData>();
const socketToRoom = new Map<string, string>();

function generateRoomId(): string {
	return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function spawnEnemies(game: Game, count: number, countBoss: number) {
	for (let i = 0; i < count - countBoss; i++) {
		game.enemies.push(
			new Enemy({ ...defaultEnemyStats }) // need the {...stats} to clone the stats. if not, all enemies shares the same stats and die at the same times
		);
	}

	for (let i = 0; i < countBoss; i++) {
		const bossList: Enemy[] = [
			new SniperEnemy({ ...sniperStats }),
			new TankEnemy({ ...tankStats }),
			new LieutenantEnemy({ ...lieutenantStats }),
			new BazookaEnemy({ ...bazookaStats }),
		];
		const randomBoss = Math.floor(Math.random() * bossList.length);
		game.enemies.push(bossList[randomBoss]);
	}
}

function spawnBonus(game: Game, target: number) {
	for (let i = 0; i < target - game.bonus.length; i++) {
		game.bonus.push(Math.random() < 0.5 ? new Heart() : new SpeedBoost());
	}
}

function startRoomGame(room: RoomData) {
	const game = room.game;
	game.setEnemies([]);
	game.missiles = [];
	game.bonus = [];
	Enemy.counter = 0;

	game.players.forEach(p => {
		p.stats.score = 0;
		p.stats.health = 100;
		p.stats.speed = 4;
		p.stats.damage = 10;
		p.stats.shootingSpeed = 300;
		p.kills = 0;
		p.posX = 50;
		p.posY = 30;
	});

	let enemyCount = 3;
	let bossCount = 1;
	let bonusCount = 5;
	if (room.difficulty === 2) {
		enemyCount = 6;
		bossCount = 2;
		bonusCount = 2;
	} else if (room.difficulty === 3) {
		enemyCount = 10;
		bossCount = 3;
		bonusCount = 0;
	}

	room.bonusCount = bonusCount;
	spawnEnemies(game, enemyCount, bossCount);
	spawnBonus(game, bonusCount);
	game.startTime = Date.now();
	game.gameRunning = true;
	console.log(
		`\n=== Room ${room.id} (${room.mode}): DÉBUT NIVEAU ${room.difficulty} ===`
	);
}

function getResults(room: RoomData, win: boolean): GameResults {
	const players: PlayerResult[] = room.game.players.map(p => ({
		id: p.id,
		pseudo: p.pseudo,
		score: p.stats.score,
		kills: p.kills,
	}));
	return {
		win,
		duration: room.game.elasped(),
		teamScore: players.reduce((s, p) => s + p.score, 0),
		players,
	};
}

function getRoomList(): RoomInfo[] {
	return Array.from(rooms.values())
		.filter(r => r.mode === 'multi')
		.map(r => ({
			id: r.id,
			name: r.name,
			playerCount: r.game.players.length,
			maxPlayers: r.maxPlayers,
			difficulty: r.difficulty,
			inProgress: r.game.gameRunning,
		}));
}

const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
	res.end('Hello World');
});
const io = new IOServer(httpServer, { cors: { origin: true } });

// 60s
setInterval(() => {
	for (const [roomId, room] of rooms) {
		if (!room.game.gameRunning) continue;

		room.game.updateBonus();

		// Bonus respawn (~5s at 60fps)
		room.bonusTimer++;
		if (room.bonusTimer >= 300) {
			spawnBonus(room.game, room.bonusCount);
			room.bonusTimer = 0;
		}

		room.game.alive_enemies.forEach(e => {
			if (room.game.players.length <= 0) {
				e.randomMove(3000, 3000);
				return;
			}
			// Target closest player
			let closest = room.game.players[0];
			let minDist = Infinity;
			for (const p of room.game.players) {
				const d = (p.posX - e.posX) ** 2 + (p.posY - e.posY) ** 2;
				if (d < minDist) {
					minDist = d;
					closest = p;
				}
			}
			e.moveToPlayer(closest, 3000, 3000);

			room.game.players.forEach(p => {
				if (e.touchPlayer(p)) {
					e.doDamage(p);
					e.selfKill();
				}
			});
		});

		// room.game.setEnnemies(room.game.enemies.filter(e => e.stats.health > 0));

		// Handle dead players – compute results BEFORE removing them
		const deads = room.game.players.filter(p => p.stats.health <= 0);
		if (deads.length > 0) {
			const results = getResults(room, false);
			// Update global leaderboard
			results.players.forEach(p => {
					leaderboard.push({ id: p.id, pseudo: p.pseudo, score: p.score, kills: p.kills });
			});
			deads.forEach(p => {
				io.to(roomId).emit('gameOverLoose', { player: p, results });
			});
			room.game.players = room.game.players.filter(p => p.stats.health > 0);
		}

		if (room.game.players.length === 0) {
			room.game.gameRunning = false;
			continue;
		}

		if (room.game.updateMissiles()) {
			// room.game.gameRunning = false;
			// const results = getResults(room, true);
			console.log(`Room ${roomId}: Round finish ! ${room.game.elasped()}ms`);
			// go to next round
			room.game.round.getNextWave(room.game.players);
			// io.to(roomId).emit('gameOverWin', results);
		}
		io.to(roomId).emit('game', room.game.getGameState());
	}

	// Cleanup emxpired rooms
	const now = Date.now();
	for (const [roomId, room] of rooms) {
		if (room.game.players.length === 0 && now - room.createdAt > 120_000) {
			rooms.delete(roomId);
			console.log(`Room ${roomId} supprimée (expirée)`);
		}
	}
}, 1000 / 60);

// Connections
io.on('connection', socket => {
	console.log(`Connexion: ${socket.id}`);
	const newPlayer = new Player(socket.id);
	socket.emit('assignPlayer', { playerId: newPlayer.id });

	socket.on('setPlayerName', (pseudo: string) => {
		newPlayer.pseudo = pseudo;
		console.log(`Le joueur ${socket.id} est maintenant identifié comme : ${pseudo}`);
	});

	// Roommanagement
	socket.on('listRooms', (callback: (rooms: RoomInfo[]) => void) => {
		callback(getRoomList());
	});

	socket.on(
		'createSoloRoom',
		(
			data: { difficulty: number },
			callback: (res: { roomId: string }) => void
		) => {
			const id = generateRoomId();
			const room: RoomData = {
				id,
				name: 'Solo',
				mode: 'solo',
				game: new Game([], [], [], map),
				difficulty: data.difficulty,
				maxPlayers: 1,
				bonusCount: 0,
				bonusTimer: 0,
				createdAt: Date.now(),
			};
			rooms.set(id, room);
			room.game.players.push(newPlayer);
			socket.join(id);
			socketToRoom.set(socket.id, id);
			startRoomGame(room);
			callback({ roomId: id });
			socket.emit('game', room.game.getGameState());
			console.log(`Solo room ${id} créée (difficulté: ${data.difficulty})`);
		}
	);

	socket.on(
		'createMultiRoom',
		(
			data: { name: string; difficulty: number },
			callback: (res: { roomId: string }) => void
		) => {
			const id = generateRoomId();
			const room: RoomData = {
				id,
				name: data.name || `Partie ${id}`,
				mode: 'multi',
				game: new Game([], [], [], map),
				difficulty: data.difficulty,
				maxPlayers: 4,
				bonusCount: 0,
				bonusTimer: 0,
				createdAt: Date.now(),
			};
			rooms.set(id, room);
			// Player will join from the game page via joinRoom
			callback({ roomId: id });
			io.emit('roomListUpdated', getRoomList());
			console.log(
				`Multi room ${id} (${room.name}) créée (difficulté: ${data.difficulty})`
			);
		}
	);

	socket.on(
		'joinRoom',
		(
			data: { roomId: string },
			callback: (res: { success: boolean; error?: string }) => void
		) => {
			const room = rooms.get(data.roomId);
			if (!room) {
				callback({ success: false, error: 'Room introuvable' });
				return;
			}
			if (room.game.players.length >= room.maxPlayers) {
				callback({ success: false, error: 'Room pleine' });
				return;
			}

			// Reset player stats for joining
			newPlayer.stats.score = 0;
			newPlayer.stats.health = 100;
			newPlayer.stats.speed = 4;
			newPlayer.stats.damage = 10;
			newPlayer.stats.shootingSpeed = 300;
			newPlayer.kills = 0;
			newPlayer.posX = 50;
			newPlayer.posY = 30;

			room.game.players.push(newPlayer);
			socket.join(room.id);
			socketToRoom.set(socket.id, room.id);

			if (!room.game.gameRunning) {
				startRoomGame(room);
			}

			callback({ success: true });
			socket.emit('game', room.game.getGameState());
			io.emit('roomListUpdated', getRoomList());
			console.log(`Joueur ${newPlayer.pseudo} a rejoint room ${room.id}`);
		}
	);

	// events (move, shoot, et tout)
	socket.on('move', (moveEvent: MoveEvent) => {
		const roomId = socketToRoom.get(socket.id);
		if (!roomId) return;
		const room = rooms.get(roomId);
		if (!room) return;
		const player = room.game.players.find(p => p.id === newPlayer.id);
		if (!player) return;
		room.game.movePlayer(
			player,
			moveEvent.currentVx,
			moveEvent.currentVy,
			moveEvent.directionAngle
		);
	});

	socket.on('shoot', (angle: number) => {
		const roomId = socketToRoom.get(socket.id);
		if (!roomId) return;
		const room = rooms.get(roomId);
		if (!room) return;
		room.game.playerShoot(newPlayer.id, angle);
	});

	socket.on('disconnect', () => {
		const roomId = socketToRoom.get(socket.id);
		if (roomId) {
			const room = rooms.get(roomId);
			if (room) {
				const idx = room.game.players.findIndex(p => p.id === newPlayer.id);
				if (idx !== -1) room.game.players.splice(idx, 1);
				io.to(roomId).emit('game', room.game.getGameState());
				if (room.game.players.length === 0) {
					rooms.delete(roomId);
					console.log(`Room ${roomId} supprimée (vide)`);
				}
			}
			socketToRoom.delete(socket.id);
		}
		console.log(`Déconnexion: ${socket.id}`);
		io.emit('roomListUpdated', getRoomList());
	});
	socket.on('getLeaderboard', (_, callback: (res: PlayerResult[]) => void) => {
		// Return top 10 scores sorted by score desc, then kills desc
		const top = leaderboard
			.sort((a, b) => b.score - a.score || b.kills - a.kills)
			.slice(0, 10);
		callback(top);
	});
});



httpServer.listen(PORT, () => {
	log(`listening on ${PORT}`);
});
