import { isUp, isDown, isLeft, isRight } from './tools/keyboard';
import { Player } from '../shared/characters/player/Player';
import { Enemy } from '../shared/characters/entity/enemy/enemy';
import { drawMap } from './map';

import { displayStats } from './tools/utils';
import { displayEnemy } from './characters/entity/enemy';
import { io, type Socket } from 'socket.io-client';
import type { SharedSocketElements, MoveEvent } from '@/shared/types';
import { Missile } from './missile';
import { router } from './router';
import { checkMapCollision, defaultMap } from '../shared/map';

// Persistent state across navigations
let socket: Socket | null = null;
let gameLoopInterval: ReturnType<typeof setInterval> | null = null;
let renderLoopId: number | null = null;
let canvasResizeObserver: ResizeObserver | null = null;

// Game state
let canvas: HTMLCanvasElement;
let context: CanvasRenderingContext2D;
const missiles: Missile[] = [];
let mouseX = 0;
let mouseY = 0;
let serverEnemies: Enemy[] = [];
let serverPlayers: Player[] = [];
const player: Player = new Player('test');
let localPlayerId: number = player.id;
const sprite = new Image();
sprite.src = player.getSprite();

// Sprite cache to avoid creating new Image objects every frame
const spriteCache = new Map<string, HTMLImageElement>();

function getCachedSprite(src: string): HTMLImageElement {
	let img = spriteCache.get(src);
	if (!img) {
		img = new Image();
		img.src = src;
		spriteCache.set(src, img);
	}
	return img;
}

function sendMoveEvent(angle: number) {
	const moveEvent: MoveEvent = {
		directionAngle: angle,
		player: player,
	};
	socket?.emit('move', moveEvent);
}

function updateGameKeyboard() {
	let dx = 0;
	let dy = 0;

	if (isRight()) dx += 1;
	else if (isLeft()) dx -= 1;

	if (isUp()) dy -= 1;
	else if (isDown()) dy += 1;

	if (dx !== 0 || dy !== 0) {
		player.angle = Math.atan2(dy, dx);
		sendMoveEvent(player.angle);
	}

	updateMissiles();
}

function updateGameMouse() {
	const playerCenterX = player.posX + player.width / 2;
	const playerCenterY = player.posY + player.height / 2;

	const dx = mouseX - playerCenterX;
	const dy = mouseY - playerCenterY;
	const distance = Math.hypot(dx, dy);

	if (distance > player.stats.speed) {
		player.angle = Math.atan2(dy, dx);
		sendMoveEvent(player.angle);
	}
	updateMissiles();
}

function updateMissiles() {
	//missiles update
	for (let i = missiles.length - 1; i >= 0; i--) {
		const missile = missiles[i];

		//updating position of every missiles
		missile.update();

		//checking if the missile need to be destroyed
		if (
			checkMapCollision(
				missile.posX,
				missile.posY,
				missile.size,
				missile.size,
				defaultMap
			)
		) {
			missiles.splice(i, 1);
		}
	}
}

function renderPlayer(p: Player) {
	const playerSprite = getCachedSprite(p.spriteSource);
	if (playerSprite.complete) {
		context.save();
		context.translate(p.posX + p.width / 2, p.posY + p.height / 2);
		// rotate to rigth + angle
		context.rotate(p.angle + Math.PI / 2);
		context.drawImage(
			playerSprite,
			-p.width / 2,
			-p.height / 2,
			p.width,
			p.height
		);
		context.restore();
	}
}

function render() {
	context.clearRect(0, 0, canvas.width, canvas.height);

	drawMap(context);

	//drawing missiles
	context.fillStyle = '#de3f1b'; // Couleur jaune/orange pour le missile
	for (const missile of missiles) {
		context.beginPath();
		// missile design: circles (can be changed)
		context.arc(missile.posX, missile.posY, missile.size, 0, Math.PI * 2);
		context.fill();
		context.closePath();
	}

	// Render local player
	if (sprite.complete) {
		context.save();
		context.translate(
			player.posX + player.width / 2,
			player.posY + player.height / 2
		);
		context.rotate(player.angle + Math.PI / 2);
		context.drawImage(
			sprite,
			-player.width / 2,
			-player.height / 2,
			player.width,
			player.height
		);
		context.restore();
	}

	// Render all other connected players from server
	for (const p of serverPlayers) {
		if (p.id !== localPlayerId) {
			renderPlayer(p);
		}
	}

	// Render enemies from server
	for (let i = serverEnemies.length - 1; i >= 0; i--) {
		const enemy = serverEnemies[i];
		if (checkingCollision(enemy)) {
			socket?.emit('hitEnemy', {
				enemyId: enemy.id,
				playerId: player.id,
				damage: player.stats.damage,
			});
		} else {
			displayEnemy(enemy, context);
		}
	}

	renderLoopId = requestAnimationFrame(render);
}

function checkingCollision(enemy: Enemy): boolean {
	for (let i = missiles.length - 1; i >= 0; i--) {
		const missile = missiles[i];

		if (
			missile.posX >= enemy.posX &&
			missile.posX <= enemy.posX + enemy.width &&
			missile.posY >= enemy.posY &&
			missile.posY <= enemy.posY + enemy.height
		) {
			//missile is touched by an enemy
			missiles.splice(i, 1);
			return true;
		}
	}
	return false;
}

function cleanup() {
	// Stop game loop
	if (gameLoopInterval) {
		clearInterval(gameLoopInterval);
		gameLoopInterval = null;
	}
	// Stop render loop
	if (renderLoopId) {
		cancelAnimationFrame(renderLoopId);
		renderLoopId = null;
	}
	// Stop observing canvas size
	if (canvasResizeObserver) {
		canvasResizeObserver.disconnect();
		canvasResizeObserver = null;
	}
	// Remove socket listeners (but keep the connection alive)
	if (socket) {
		socket.off('assignPlayer');
		socket.off('game');
		socket.off('connect');
		socket.off('gameOverWin');
	}
}

export function main() {
	console.log('Game started');

	// Clean up any previous game session
	cleanup();

	// Re-query DOM elements (new ones created by the router)
	canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!;
	context = canvas.getContext('2d')!;

	// Canvas resize
	function resampleCanvas() {
		canvas.width = canvas.clientWidth;
		canvas.height = canvas.clientHeight;
	}
	canvasResizeObserver = new ResizeObserver(() => resampleCanvas());
	canvasResizeObserver.observe(canvas);

	// Mouse events
	canvas.addEventListener('mousemove', event => {
		const rect = canvas.getBoundingClientRect();
		mouseX = event.clientX - rect.left;
		mouseY = event.clientY - rect.top;
	});

	canvas.addEventListener('mousedown', () => {
		const playerCenterX = player.posX + player.width / 2;
		const playerCenterY = player.posY + player.height / 2;

		const dx = mouseX - playerCenterX;
		const dy = mouseY - playerCenterY;
		const angle = Math.atan2(dy, dx);

		missiles.push(new Missile(playerCenterX, playerCenterY, angle));
	});

	// Create or reconnect socket
	if (!socket) {
		socket = io('http://localhost:8080', { autoConnect: true });
	} else if (socket.disconnected) {
		socket.connect();
	}

	// Socket event handlers
	socket.on('assignPlayer', (data: { playerId: number }) => {
		localPlayerId = data.playerId;
		player.id = data.playerId;
		console.log('Assigned player id:', localPlayerId);
	});

	socket.on('game', (game: SharedSocketElements) => {
		serverEnemies = game.enemies;
		serverPlayers = game.players;

		// Sync local player with server-authoritative state
		const serverSelf = serverPlayers.find(p => p.id === localPlayerId);
		if (serverSelf) {
			player.posX = serverSelf.posX;
			player.posY = serverSelf.posY;
			player.angle = serverSelf.angle;
			if (serverSelf.stats) {
				player.stats = serverSelf.stats;
			}
		}

		const myServerData = serverPlayers.find(p => p.id === localPlayerId);
		if (myServerData) {
			player.stats.score = myServerData.stats.score;
		}
		displayStats(player);
	});

	socket.on('connect', () => {
		console.log('Connected to server');
		renderLoopId = requestAnimationFrame(render);
	});

	socket.on('gameOverWin', () => {
		cleanup();
		socket?.disconnect();
		router.navigate('/winGamePage');
	});

	// If already connected (reconnecting to same socket), start render immediately
	if (socket.connected) {
		renderLoopId = requestAnimationFrame(render);
	}

	// Start game update loop
	gameLoopInterval = setInterval(updateGameMouse, 1000 / 60);

	displayStats(player);
}
