import { isUp, isDown, isLeft, isRight } from './tools/keyboard';
import { Player } from './characters/player/Player';
import { Enemy } from './characters/entity/enemy/enemy';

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

canvas.addEventListener('mousemove', (event) => {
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
	player.posX += dx;
	player.posY += dy;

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

		player.posX += Math.cos(player.angle) * player.getStats.speed;
		player.posY += Math.sin(player.angle) * player.getStats.speed;
	}

	//blocking player on the canvas
	player.posX = Math.max(0, Math.min(canvas.width - player.width, player.posX));
	player.posY = Math.max(0, Math.min(canvas.height - player.height, player.posY));

	// move enemies
	for (const enemy of enemies) {
		enemy.randomMove(canvas.width, canvas.height);
	}
}

setInterval(updateGameMouse, 1000 / 60);

function render() {
	// clearing all the canvas
	context.clearRect(0, 0, canvas.width, canvas.height);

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
	
	// Display enemies
	for (const enemy of enemies) {
		displayEnemy(enemy);
	}

	requestAnimationFrame(render);
}

function displayStats(player: Player) {
	const statsContainer = document.querySelector('.stats-container');
	if (!statsContainer) {
		console.error('Stats container not found');
		return;
	}
	// Clear previous stats
	statsContainer.innerHTML = '';
	// Create new stats elements
	const scoreElement = document.createElement('p');
	// set color to black
	scoreElement.style.color = 'black';
	scoreElement.textContent = `Score: ${player.getStats.score}`;
	const levelElement = document.createElement('p');
	levelElement.style.color = 'black';
	levelElement.textContent = `Level: ${player.getStats.level}`;
	const damageElement = document.createElement('p');
	damageElement.style.color = 'black';
	damageElement.textContent = `Damage: ${player.getStats.damage}`;
	const speedElement = document.createElement('p');
	speedElement.style.color = 'black';
	speedElement.textContent = `Speed: ${player.getStats.speed}`;
	// Append stats to container
	statsContainer.appendChild(scoreElement);
	statsContainer.appendChild(levelElement);
	statsContainer.appendChild(damageElement);
	statsContainer.appendChild(speedElement);
}

export function main() {
	requestAnimationFrame(render);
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

function displayEnemy(enemy: Enemy) {
	const enemySprite = new Image();
	enemySprite.src = enemy.spriteSource;

	if (enemySprite.complete) {
		context.drawImage(
			enemySprite,
			enemy.posX,
			enemy.posY,
			enemy.width,
			enemy.height
		);
	}
}

enemies.push(enemy1);
displayEnemy(enemy1);
