import { log } from 'console';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import { Enemy } from '../shared/characters/entity/enemy/enemy.ts';
import { Player } from '../shared/characters/player/Player.ts';
import { Game } from './Game.ts';
import type { MoveEvent, SharedSocketElements } from '../shared/types';
import { defaultMap } from '../shared/map.ts';
const PORT = process.env.PORT || '8080';

const enemies: Enemy[] = [];
const players: Player[] = [];
// init ennemies & players

const player1 = new Player('pseudo');
const enemy1 = new Enemy({
	health: 100,
	damage: 10,
	score: 50,
	level: 1,
	speed: 10,
});
// push them in array
players.push(player1);
enemies.push(enemy1);
const game = new Game(players, enemies);
const map = defaultMap;
const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
	res.end('Hello World');
});

const io = new IOServer(httpServer, { cors: { origin: true } });

io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);
	const gameData: SharedSocketElements = {
		enemies: game.enemies,
		players: game.players,
		map,
	};
	// ALWAYS emit game event to update game data
	socket.emit('game', gameData);
	// default messages
	socket.on('message', message => {
		log('new message: ' + message);
	});
	socket.on('move', (moveEvent: MoveEvent) => {
		const currentPlayer = players.find(e => e.getId == moveEvent.player.getId);
		// no p found
		if (!currentPlayer) {
			return;
		}
		currentPlayer.move(moveEvent.directionAngle);
		socket.send('game', gameData);
	});
	// random send for test
	setInterval(() => {
		enemies.forEach(e => {
			// canvas can be more or less than 100x100
			e.randomMove(100, 100);
		});
		io.emit('game', gameData);
	}, 1000);
	socket.on('disconnect', () => {
		console.log(`Déconnexion du client ${socket.id}`);
	});
});
httpServer.listen(PORT, () => {
	log(`listening on ${PORT}`);
});
