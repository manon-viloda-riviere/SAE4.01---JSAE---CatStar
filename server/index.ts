import { log } from 'console';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
import { Player } from '../shared/characters/player/Player.ts';
import type { MoveEvent, SharedSocketElements } from '../shared/types.ts';
import { defaultMap } from '../shared/map.ts';
import { Game } from './Game.ts';


const PORT = process.env.PORT || '8080';

const enemies: Enemy[] = [];
const players: Player[] = [];
export let winGame=false;
// init ennemies

function spawnEnemies(numberOfEnemies: number) {
	for (let i = 0; i < numberOfEnemies; i++) {
		const newEnemy = new Enemy({
			health: 100,
			damage: 10,
			score: 50,
			level: 1,
			speed: 10,
		});
		enemies.push(newEnemy);
	}
	console.log(`${numberOfEnemies} ennemis genérés`);
}

// default: 3 enemies on the map: to change with the difficulty or the level
spawnEnemies(3);

const map = defaultMap;
const gameInstance = new Game(players, enemies);
const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
	res.end('Hello World');
});

const io = new IOServer(httpServer, { cors: { origin: true } });

//  move enemies and send game state to clients
const gameData: SharedSocketElements = {
	enemies: enemies,
	players: players,
	map,
};
// 60s
setInterval(() => {
	enemies.forEach(e => {
		e.randomMove(500, 500);
	});
	io.emit('game', gameData);
}, 1000 / 60);

io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);

	// Create a new Player for this client
	const newPlayer = new Player(socket.id);
	players.push(newPlayer);
	console.log(`Joueur créé: ${newPlayer.getPseudo} (id: ${newPlayer.getId})`);

	// Send player assigned id + current game state
	socket.emit('assignPlayer', { playerId: newPlayer.getId });
	socket.emit('game', gameData);

	// default messages
	socket.on('message', message => {
		log('new message: ' + message);
	});
	socket.on('move', (moveEvent: MoveEvent) => {
		const currentPlayer = players.find(e => e.getId == moveEvent.player.id);
		// no p found
		if (!currentPlayer) {
			return;
		}
		currentPlayer.move(moveEvent.directionAngle);
		// when player move, send new game state to all clients
		io.emit('game', gameData);
	});
	socket.on(
		'hitEnemy',
		(data: { enemyId: number; playerId: number; damage: number }) => {
			// damaged handled in game class
			const gameOver = gameInstance.handleEnemyHit(
				data.enemyId,
				data.playerId,
			);

			if (gameOver) {
				io.emit('gameOverWin');
			} else {
				//broadcast updated with enemy updated
				io.emit('game', gameData);
			}
		}
	);
	socket.on('disconnect', () => {
		// Remove the player from the list
		const index = players.findIndex(p => p.getId === newPlayer.getId);
		if (index !== -1) {
			players.splice(index, 1);
		}
		console.log(`Déconnexion du client ${socket.id}, joueur retiré`);
		// Broadcast updated state so remaining clients see the player removed
		io.emit('game', gameData);
	});

	socket.on('gameOverWin', () => {
		console.log('Victoire !');
		winGame = true;
		io.emit("endGame", gameData);
	});

});
httpServer.listen(PORT, () => {
	log(`listening on ${PORT}`);
});
