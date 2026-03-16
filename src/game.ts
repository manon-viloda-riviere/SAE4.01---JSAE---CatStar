import { isUp, isDown, isLeft, isRight } from './tools/keyboard';
import { Player } from '../shared/characters/player/Player';
import { Enemy } from '../shared/entity/enemy/enemy';
import { drawMap } from './map';

import { checkMapCollision, displayStats } from './tools/utils';
import { displayEnemy } from './characters/entity/enemy';
import { defaultMap } from '../shared/map';
import { io } from 'socket.io-client';
import type { SharedSocketElements } from '@/shared/types';
//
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

//mouse region
let mouseX = 0;
let mouseY = 0;

canvas.addEventListener('mousemove', event => {
	const rect = canvas.getBoundingClientRect();
	//mouse position from the top left corner
	mouseX = event.clientX - rect.left;
	mouseY = event.clientY - rect.top;
});

//endregion

// Avatar region

const enemies: Enemy[] = [];
const player: Player = new Player('test');

// endregion
const sprite = new Image();
sprite.src = player.getSprite();

function updateGameKeyboard() {
	//keyboard action
	let dx = 0;
	let dy = 0;

	// horizontal
	if (isRight() && player.posX + player.width < canvas.width) {
		dx += player.getStats.speed;
	} else if (isLeft() && player.posX > 0) {
		dx -= player.getStats.speed;
	}

	// vertical
	if (isUp() && player.posY > 0) {
		dy -= player.getStats.speed;
	} else if (isDown() && player.posY + player.height < canvas.height) {
		dy += player.getStats.speed;
	}

	if (dx !== 0 || dy !== 0) {
		player.angle = Math.atan2(dy, dx);
	}

	//adding deplacement to avatar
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

	// move enemies
	for (const enemy of enemies) {
		enemy.randomMove(canvas.width, canvas.height);
	}
}

function updateGameMouse() {
	//player center
	const playerCenterX = player.posX + player.width / 2;
	const playerCenterY = player.posY + player.height / 2;

	//player distance from the mouse cursor
	const dx = mouseX - playerCenterX;
	const dy = mouseY - playerCenterY;
	const distance = Math.hypot(dx, dy);

	if (distance > player.getStats.speed) {
		player.angle = Math.atan2(dy, dx);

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

	// move enemies
	for (const enemy of enemies) {
		enemy.randomMove(canvas.width, canvas.height);
	}
}

// change to updateGameMouse or updateGameKeyboard depending on how you want to move the avatar in game
setInterval(updateGameKeyboard, 1000 / 60);

function render(enemies: Enemy[]) {
	// clearing all the canvas
	context.clearRect(0, 0, canvas.width, canvas.height);

	drawMap();

	if (sprite.complete) {
		context.save();

		context.translate(
			player.posX + player.width / 2,
			player.posY + player.height / 2
		);

		context.rotate(player.angle + Math.PI / 2); //ajout de 90 degré (Math.PI / 2) car par défaut l'image est tournée vers le haut

		context.drawImage(
			sprite,
			-player.width / 2,
			-player.height / 2,
			player.width,
			player.height
		);

		context.restore();
	}

	// // Display enemies
	for (const enemy of enemies) {
		displayEnemy(enemy);
	}

	requestAnimationFrame(_ => render(enemies));
}

export function main() {
	// requestAnimationFrame(render);
	console.log('Game started');
	// init game score etc
	displayStats(player);
}

// dummy enemy for testing
const enemy1 = new Enemy({
	health: 100,
	damage: 10,
	score: 50,
	level: 1,
	speed: 10,
});

enemies.push(enemy1);
// displayEnemy(enemy1);
socket.on('game', (game: SharedSocketElements) => {
	console.log(game);
	render(game.enemies);
});
