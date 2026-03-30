import { isUp, isDown, isLeft, isRight } from './tools/keyboard';
import { Player } from '../shared/characters/player/Player';
import { Enemy } from '../shared/characters/entity/enemy/enemy';
import { drawMap, getMapScale } from './map';

import { displayHearts, displayStats } from './tools/utils';
import { displayEnemy } from './characters/entity/enemy';
import { io, type Socket } from 'socket.io-client';
import type {
	SharedSocketElements,
	MoveEvent,
	GameResults,
} from '../shared/types';
import { Missile } from '../shared/missile';
import { router } from './router';
import { Bonus } from '../shared/bonus/bonus';
import { displayBonus } from './bonus/bonus';

// Persistent state across navigations
let socket: Socket | null = null;
let gameLoopInterval: ReturnType<typeof setInterval> | null = null;
let renderLoopId: number | null = null;
let shootInterval: ReturnType<typeof setInterval> | null = null;
let canvasResizeObserver: ResizeObserver | null = null;
let canvasAbortController: AbortController | null = null;



// Game state
let canvas: HTMLCanvasElement;
let context: CanvasRenderingContext2D;
let mouseX = 0;
let mouseY = 0;
let serverEnemies: Enemy[] = [];
let serverPlayers: Player[] = [];
let serverBonus: Bonus[] = [];
let serverMissiles: Missile[] = [];
let player: Player = new Player("player inconnu");
let localPlayerId: number = player.id;
const sprite = new Image();
sprite.src = player.getSprite();

// Sprite cache to avoid creating new Image objects every frame
const spriteCache = new Map<string, HTMLImageElement>();


//moving params

let currentVx = 0;
let currentVy = 0;
const acceleration = 0.05;
const friction = 0.85;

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
		currentVx,
		currentVy,
	};
	socket?.emit('move', moveEvent);
}

function updateGameKeyboard() {
	let dx = 0;
	let dy = 0;

	if (isRight()) dx += acceleration;
	if (isLeft()) dx -= acceleration;

	if (isUp()) dy -= acceleration;
	if (isDown()) dy += acceleration;

	//glissement du joueur
	if (dx === 0) currentVx *= friction;
	if (dy === 0) currentVy *= friction;

	currentVx += dx;
	currentVy += dy;

	//increasing speed
	const speed = Math.hypot(currentVx, currentVy); // for the diagonales, speed is rad(x²+y²), an addition would increase twice the speed
	const maxSpeed = player.stats.speed;
	if (speed > maxSpeed) {
		currentVx = (currentVx / speed) * maxSpeed;
		currentVy = (currentVy / speed) * maxSpeed;
	}

	if (speed > 0.1) {
		player.angle = Math.atan2(currentVy, currentVx);
		sendMoveEvent(player.angle);
	}
}

function updateGameMouse() {
	const playerCenterX = player.posX + player.width / 2;
	const playerCenterY = player.posY + player.height / 2;

	const dx = mouseX - playerCenterX;
	const dy = mouseY - playerCenterY;
	const distance = Math.hypot(dx, dy);

	if (distance < 10) {
		currentVx *= friction;
		currentVy *= friction;
	} else {
		const speedFactor = Math.min(distance / 200, 1);
		const targetSpeed = speedFactor * player.stats.speed;
		const angle = Math.atan2(dy, dx);
		currentVx = Math.cos(angle) * targetSpeed;
		currentVy = Math.sin(angle) * targetSpeed;
		player.angle = angle;
	}
	if (Math.hypot(currentVx, currentVy) > 0.1) {
		sendMoveEvent(player.angle);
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

	const scale = getMapScale(canvas.width, canvas.height);
	context.save();
	context.scale(scale, scale);

	drawMap(context);

	//drawing missiles
	context.fillStyle = '#de3f1b'; // Couleur jaune/orange pour le missile
	for (const missile of serverMissiles) {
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
		displayEnemy(enemy, context);
	}

	// Render bonus from server
	for (let i = serverBonus.length - 1; i >= 0; i--) {
		const currentBonus = serverBonus[i];
		displayBonus(currentBonus, context);
	}
	displayHearts(player.stats.health / 10, 10, context, canvas.width / scale);

	context.restore();
	renderLoopId = requestAnimationFrame(render);
}

function cleanup() {
	if (gameLoopInterval) {
		clearInterval(gameLoopInterval);
		gameLoopInterval = null;
	}
	if (renderLoopId) {
		cancelAnimationFrame(renderLoopId);
		renderLoopId = null;
	}
	if (shootInterval) {
		clearInterval(shootInterval);
		shootInterval = null;
	}
	if (canvasResizeObserver) {
		canvasResizeObserver.disconnect();
		canvasResizeObserver = null;
	}
	if (canvasAbortController) {
		canvasAbortController.abort();
		canvasAbortController = null;
	}
	if (socket) {
		socket.removeAllListeners();
		socket.disconnect();
		socket = null;
	}
}

export function main(difficulty: number = 1, roomId?: string) {
	const isSolo = !roomId;
	console.log(
		`Game started – mode: ${isSolo ? 'solo' : 'multi'}, difficulty: ${difficulty}, roomId: ${roomId ?? 'N/A'}`
	);

	cleanup();

	//player params

	const savedName = localStorage.getItem("playerName") || "joueur inconnu";
	const controlMode = localStorage.getItem("controlMode") || "mouse";

	// Reset local player state for new game
	player = new Player(savedName);
	localPlayerId = player.id;
	sprite.src = player.getSprite();
	currentVx = 0;
	currentVy = 0;
	serverEnemies = [];
	serverPlayers = [];
	serverBonus = [];
	serverMissiles = [];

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

	// Use AbortController to properly remove canvas listeners on cleanup
	canvasAbortController = new AbortController();
	const { signal } = canvasAbortController;

	// Mouse events
	canvas.addEventListener(
		'mousemove',
		event => {
			const rect = canvas.getBoundingClientRect();
			const scale = getMapScale(canvas.width, canvas.height);
			mouseX = (event.clientX - rect.left) / scale;
			mouseY = (event.clientY - rect.top) / scale;
		},
		{ signal }
	);

	// Always create a fresh socket connection
	socket = io('http://localhost:8080', { autoConnect: true });

	//shooting interval
	shootInterval = setInterval(() => {
		socket?.emit('shoot', player.angle);
	},player.stats.shootingSpeed);

	// Socket event handlers
	socket.on('assignPlayer', (data: { playerId: number }) => {
		localPlayerId = data.playerId;
		player.id = data.playerId;
		console.log('Assigned player id:', localPlayerId);

		if (isSolo) {
			// Solo: create a private room
			socket?.emit(
				'createSoloRoom',
				{ difficulty },
				(res: { roomId: string }) => {
					console.log('Solo room created:', res.roomId);
				}
			);
		} else {
			// Multi: join an existing room
			socket?.emit(
				'joinRoom',
				{ roomId },
				(res: { success: boolean; error?: string }) => {
					if (!res.success) {
						console.error('Failed to join room:', res.error);
						router.navigate('/lobby');
					}
				}
			);
		}
	});

	socket.on('game', (game: SharedSocketElements) => {
		serverEnemies = game.enemies;
		serverPlayers = game.players;
		serverMissiles = game.missiles;
		serverBonus = game.bonus;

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
		displayStats(player);
	});

	socket.on('connect', () => {
		console.log('Connected to server');
		socket?.emit('setPlayerName', savedName);
		renderLoopId = requestAnimationFrame(render);
	});

	socket.on('gameOverWin', (results: GameResults) => {
		sessionStorage.setItem('gameResults', JSON.stringify(results));
		sessionStorage.setItem('gameMode', isSolo ? 'solo' : 'multi');
		cleanup();
		router.navigate('/winGamePage');
	});
	// if loose
	socket.on(
		'gameOverLoose',
		(data: { player: Player; results: GameResults }) => {
			if (data.player && data.player.id === localPlayerId) {
				sessionStorage.setItem('gameResults', JSON.stringify(data.results));
				sessionStorage.setItem('gameMode', isSolo ? 'solo' : 'multi');
				cleanup();
				router.navigate('/looseGamePage');
			}
		}
	);
	// If already connected (reconnecting to same socket), start render immediately
	if (socket.connected) {
		renderLoopId = requestAnimationFrame(render);
	}

	// Start game update loop
	gameLoopInterval = setInterval(() => {
		if (controlMode === "mouse") {
			updateGameMouse();
		} else {
			updateGameKeyboard();
		}
	}, 1000 / 60);
	displayStats(player);
}
