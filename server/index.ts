import { log } from 'console';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
import { Player } from '../shared/characters/player/Player.ts';
import type { MoveEvent, SharedSocketElements } from '../shared/types.ts';
import { defaultMap } from '../shared/map.ts';
const PORT = process.env.PORT || '8080';

const enemies: Enemy[] = [];
const players: Player[] = [];
// init ennemies

const enemy1 = new Enemy({
	health: 100,
	damage: 10,
	score: 50,
	level: 1,
	speed: 1,
});
enemies.push(enemy1);
const map = defaultMap;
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
		if (players.length <= 0) {
			console.log('no players');
			return;
		}
		console.log(players);
		e.moveToPlayer(players[0], 3000, 3000);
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
			console.log('cannot find user');
			return;
		}
		// TODO: calculate canvas width/height
		currentPlayer.move(moveEvent.directionAngle, 3000, 3000);
		// when player move, send new game state to all clients
		io.emit('game', gameData);
	});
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
});
httpServer.listen(PORT, () => {
	log(`listening on ${PORT}`);
});
