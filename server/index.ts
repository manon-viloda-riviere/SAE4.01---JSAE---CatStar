import { log } from 'console';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
import { Player } from '../shared/characters/player/Player.ts';
import type { MoveEvent } from '../shared/types.ts';
import { defaultMap } from '../shared/map.ts';
import { Game } from './Game.ts';
import { Heart } from '../shared/bonus/heart.ts';
import { SpeedBoost } from '../shared/bonus/speedBoost.ts';

const PORT = process.env.PORT || '8080';

let difficulty = 1; //easy

//let enemies: Enemy[] = [];
//let players: Player[] = [];
const map = defaultMap;
const game = new Game([], [], [], map);

// init ennemies

function spawnEnemies(numberOfEnemies: number) {
	for (let i = 0; i < numberOfEnemies; i++) {
		const newEnemy = new Enemy({
			health: 100,
			damage: 10,
			score: 50,
			level: 1,
			speed: 1,
		});
		game.enemies.push(newEnemy);
	}
	console.log(`${numberOfEnemies} ennemis genérés`);
}

function getBonusNumberInGame(): number {
	return game.bonus.length;
}

function spawnBonus(bonusNumber: number) {
	for (let i = 0; i < bonusNumber - getBonusNumberInGame(); i++) {
		//number of bonus possible in the game will always stay the same

		const randomBonus = Math.floor(Math.random() * 2); //randomly choosing a heart or a speed boost
		let newBonus;
		if (randomBonus == 0) {
			// Heart
			newBonus = new Heart();
		} else {
			newBonus = new SpeedBoost();
		}
		game.bonus.push(newBonus);
	}
}

let numberOfBonusInGame: number = 0;

function initAGame(difficulty: number) {
	game.enemies = [];
	game.missiles = [];
	game.bonus = [];

	// Reset static counters so IDs restart cleanly
	Enemy.counter = 0;

	// Reset existing players' stats instead of erasing them
	game.players.forEach(player => {
		player.stats.score = 0;
		player.stats.health = 100;
		player.stats.speed = 4;
		player.stats.damage = 10;
		player.kills = 0;
		player.posX = 50;
		player.posY = 30;
	});

	let numberOfEnemies: number = 3; //default number

	if (difficulty === 1) {
		numberOfEnemies = 3;
		numberOfBonusInGame = 5;
	} else if (difficulty === 2) {
		numberOfEnemies = 6;
		numberOfBonusInGame = 2;
	} else {
		numberOfEnemies = 10;
		numberOfBonusInGame = 0;
	}
	spawnEnemies(numberOfEnemies);
	spawnBonus(numberOfBonusInGame);
	game.startTime = Date.now();
	game.gameRunning = true;
	console.log(`\n=== DÉBUT DU NIVEAU ${difficulty} ===`);
}

//initAGame(1);

const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
	res.end('Hello World');
});
const io = new IOServer(httpServer, { cors: { origin: true } });

// 60s
setInterval(() => {
	if (!game.gameRunning) return;

	game.updateBonus();
	game.enemies.forEach(e => {
		if (game.players.length <= 0) {
			// admit canvac 3K X 3K (impossible xd)
			e.randomMove(3000, 3000);
			return;
		}
		e.moveToPlayer(game.players[0], 3000, 3000);
		game.players.forEach(player => {
			if (e.touchPlayer(player)) {
				e.doDamage(player);
				e.selfKill();
			}
		});
	});
	game.enemies = game.enemies.filter(e => e.stats.health > 0);
	const deads = game.players.filter(e => e.stats.health <= 0);
	deads.forEach(player => {
		io.emit('gameOverLoose', player);
	});

	if (deads.length > 0) {
		game.players = game.players.filter(e => e.stats.health > 0);
	}
	const isGameOver = game.updateMissiles();
	// console.log(game.players[0]?.kills);
	if (isGameOver) {
		game.gameRunning = false;
		console.log('Victoire ! ' + game.elasped());
		io.emit('gameOverWin');
	} else {
		io.emit('game', game.getGameState());
	}
}, 1000 / 60);

setInterval(() => {
	spawnBonus(numberOfBonusInGame);
}, 5000);

io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);

	// Create a new Player for this client
	const newPlayer = new Player(socket.id);
	game.players.push(newPlayer);
	console.log(`Joueur créé: ${newPlayer.pseudo} (id: ${newPlayer.id})`);

	// Send player assigned id + current game state
	socket.emit('assignPlayer', { playerId: newPlayer.id });
	socket.emit('game', game.getGameState());

	// default messages
	socket.on('message', message => {
		log('new message: ' + message);
	});
	socket.on('move', (moveEvent: MoveEvent) => {
		// moveEvent.player is a plain object from socket.io, not a Player instance
		const player = game.players.find(p => p.id === newPlayer.id);
		if (!player) {
			log(`Player with id ${moveEvent.player.id} not found`);
			return;
		}
		game.movePlayer(
			player,
			moveEvent.currentVx,
			moveEvent.currentVy,
			moveEvent.directionAngle
		);
		// when player move, send new game state to all clients
		io.emit('game', game.getGameState());
	});
	socket.on(
		'hitEnemy',
		(data: { enemyId: number; playerId: number; damage: number }) => {
			// damaged handled in game class
			const gameOver = game.handleEnemyHit(data.enemyId, data.playerId);
		}
	);
	// socket.on('hitEnemy', (data: DataType) => {
	// 	// damaged handled in game class
	// 	const gameOver = game.handleEnemyHit(data.enemyId, data.playerId);
	// 	console.log(game.players.find(p => p.id === data.playerId)!.kills);
	// 	if (gameOver) {
	// 		io.emit('gameOverWin');
	// 	} else {
	// 		//broadcast updated with enemy updated
	// 		io.emit('game', game.getGameState());
	// 	}
	// });
	socket.on('shoot', (angle: number) => {
		game.playerShoot(newPlayer.id, angle);
	});
	socket.on('startNewGame', (choixDifficulte: number) => {
		// Only reset the game if no game is currently in progress
		if (game.enemies.length === 0) {
			difficulty = choixDifficulte;
			initAGame(difficulty);
			io.emit('game', game.getGameState());
		}
	});
	socket.on('disconnect', () => {
		// Remove the player from the list
		const index = game.players.findIndex(p => p.id === newPlayer.id);
		if (index !== -1) {
			game.players.splice(index, 1);
		}
		console.log(`Déconnexion du client ${socket.id}, joueur retiré`);
		// Broadcast updated state so remaining clients see the player removed
		io.emit('game', game.getGameState());
	});
});
httpServer.listen(PORT, () => {
	log(`listening on ${PORT}`);
});

// interface DataType {
// 	enemyId: number;
// 	playerId: number;
// 	damage: number;
// }
