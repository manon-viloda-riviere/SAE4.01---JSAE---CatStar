import { isUp, isDown, isLeft, isRight } from './tools/keyboard';
import { Player } from '../shared/characters/player/Player';
import { Enemy } from '../shared/characters/entity/enemy/enemy';
import { drawMap } from './map';

import { checkMapCollision, displayStats } from './tools/utils';
import { displayEnemy } from './characters/entity/enemy';
import { defaultMap } from '../shared/map';
import { io } from 'socket.io-client';
import type { SharedSocketElements, MoveEvent } from '@/shared/types';
import { Missile } from './missile';
import { router } from './router';

const socket = io('http://localhost:8080', {
	autoConnect: true,
});

// Canvas settings
const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
	context = canvas.getContext('2d')!;

const canvasResizeObserver = new ResizeObserver(() => resampleCanvas());
canvasResizeObserver.observe(canvas);

function resampleCanvas() {
	canvas.width = canvas.clientWidth;
	canvas.height = canvas.clientHeight;
}

const missiles: Missile[] = [];

//mouse region
let mouseX = 0;
let mouseY = 0;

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

// Game state received from server
let serverEnemies: Enemy[] = [];
let serverPlayers: Player[] = [];
// todo: ask for name
const player: Player = new Player('test');
let localPlayerId: number = player.getId;

const sprite = new Image();
sprite.src = player.getSprite();

function sendMoveEvent(angle: number) {
	const moveEvent: MoveEvent = {
		directionAngle: angle,
		player: player,
	};
	socket.emit('move', moveEvent);
}

function updateGameKeyboard() {
	let dx = 0;
	let dy = 0;

	if (isRight() && player.posX + player.width < canvas.width) {
		dx += player.getStats.speed;
	} else if (isLeft() && player.posX > 0) {
		dx -= player.getStats.speed;
	}

	if (isUp() && player.posY > 0) {
		dy -= player.getStats.speed;
	} else if (isDown() && player.posY + player.height < canvas.height) {
		dy += player.getStats.speed;
	}

	if (dx !== 0 || dy !== 0) {
		player.angle = Math.atan2(dy, dx);
		sendMoveEvent(player.angle);
	}

	if (
		!checkMapCollision(
			player.posX + dx,
			player.posY,
			player.width,
			player.height,
			defaultMap
		)
	) {
		player.posX += dx;
	}
	if (
		!checkMapCollision(
			player.posX,
			player.posY + dy,
			player.width,
			player.height,
			defaultMap
		)
	) {
		player.posY += dy;
	}

	updateMissiles();
}

function updateGameMouse() {
	const playerCenterX = player.posX + player.width / 2;
	const playerCenterY = player.posY + player.height / 2;

	const dx = mouseX - playerCenterX;
	const dy = mouseY - playerCenterY;
	const distance = Math.hypot(dx, dy);

	if (distance > player.getStats.speed) {
		player.angle = Math.atan2(dy, dx);
		sendMoveEvent(player.angle);

		const speedX = Math.cos(player.angle) * player.getStats.speed;
		const speedY = Math.sin(player.angle) * player.getStats.speed;

		if (
			!checkMapCollision(
				player.posX + speedX,
				player.posY,
				player.width,
				player.height,
				defaultMap
			)
		) {
			player.posX += speedX;
		}
		if (
			!checkMapCollision(
				player.posX,
				player.posY + speedY,
				player.width,
				player.height,
				defaultMap
			)
		) {
			player.posY += speedY;
		}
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

// change to updateGameMouse or updateGameKeyboard
setInterval(updateGameMouse, 1000 / 60);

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

	drawMap();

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
			socket.emit('hitEnemy', {
				enemyId: enemy.id,
				playerId: player.getId,
				damage: player.getStats.damage,
			});
		} else {
			displayEnemy(enemy);
		}
	}

	requestAnimationFrame(render);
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

export function main() {
	console.log('Game started');
	displayStats(player);
}

// Receive the player id assigned by the server
socket.on('assignPlayer', (data: { playerId: number }) => {
	localPlayerId = data.playerId;
	player.id = data.playerId;
	console.log('Assigned player id:', localPlayerId);
});

// Listen for game state updates from the server
socket.on('game', (game: SharedSocketElements) => {
	serverEnemies = game.enemies;
	serverPlayers = game.players;

	const myServerData = serverPlayers.find(p => p.id === localPlayerId);
	if (myServerData) {
		player.getStats.score = myServerData.stats.score;
	}
	displayStats(player);
});

// Start render loop once connected
socket.on('connect', () => {
	console.log('Connected to server');
	requestAnimationFrame(render);
});

// a variable to let know to other pages if the game was a win or a loose
export let winGame: boolean = false;

socket.on('gameOverWin', () => {
	console.log('Victoire !');
	socket.disconnect();
	winGame = true;
	router.navigate('/endingGamePage');
});
