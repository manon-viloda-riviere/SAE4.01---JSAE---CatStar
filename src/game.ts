import { Player } from './player/Player';

// Canvas settings
const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
    context = canvas.getContext("2d")!;

const canvasResizeObserver = new ResizeObserver(() => resampleCanvas());
canvasResizeObserver.observe(canvas);

function resampleCanvas() {
	canvas.width = canvas.clientWidth;
	canvas.height = canvas.clientHeight;
}

// Avatar region
const avatarImage = new Image(); // pour l'instant image par défaut
avatarImage.src = '../images/monster.png';

let avatar = {
    x: 0,
    y: 0,
    speed: 3
};

// Deplacement region

const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false
};

document.addEventListener("keydown", (e) => {
    if (e.key in keys) {
        keys[e.key as keyof typeof keys] = true;
    }
});

document.addEventListener("keyup", (e) => {
    if (e.key in keys) {
        keys[e.key as keyof typeof keys] = false;
    }
});

avatarImage.addEventListener('load', (event) => {
    render();
    requestAnimationFrame(render);
});

if (avatarImage.complete) {
    requestAnimationFrame(render);
}

function updateGame() {
    // horizontal
    if (keys.ArrowRight && avatar.x + avatarImage.width < canvas.width) {
        avatar.x += avatar.speed;
    }
    if (keys.ArrowLeft && avatar.x > 0) {
        avatar.x -= avatar.speed;
    }

    // vertical
    if (keys.ArrowUp && avatar.y > 0) {
        avatar.y -= avatar.speed;
    }
    if (keys.ArrowDown && avatar.y + avatarImage.height < canvas.height) {
        avatar.y += avatar.speed;
    }
}

setInterval(updateGame, 1000 / 60);

function render() {
    // clearing all the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    if (avatarImage.complete) { 
        context.drawImage(avatarImage, avatar.x, avatar.y);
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
	scoreElement.textContent = `Score: ${player.getStats.score}`;
	const levelElement = document.createElement('p');
	levelElement.textContent = `Level: ${player.getStats.level}`;
	const damageElement = document.createElement('p');
	damageElement.textContent = `Damage: ${player.getStats.damage}`;
	const speedElement = document.createElement('p');
	speedElement.textContent = `Speed: ${player.getStats.speed}`;
	// Append stats to container
	statsContainer.appendChild(scoreElement);
	statsContainer.appendChild(levelElement);
	statsContainer.appendChild(damageElement);
	statsContainer.appendChild(speedElement);
}

export function main() {
	const player = new Player();
	console.log('Game started');
	// init game score etc
	displayStats(player);
	// exemple progress
	setTimeout(() => {
		player.addScore(10);
		displayStats(player);
	}, 2000);
}

