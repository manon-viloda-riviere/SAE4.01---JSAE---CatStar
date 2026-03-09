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
let deplacement = false;

const monsterImage = new Image(); // pour l'instant image par défaut
monsterImage.src = '../images/monster.png';

//création d'un monstre qui a des propriétés
let monster = {
    x: 0,
    y: 0,
    speed: 3
};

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

monsterImage.addEventListener('load', (event) => {
    render();
    requestAnimationFrame(render);
});

// Sécurité : si l'image est déjà en cache, le load peut ne pas trigger
if (monsterImage.complete) {
    requestAnimationFrame(render);
}

function updateGame() {
    // Déplacement horizontal
    if (keys.ArrowRight && monster.x + monsterImage.width < canvas.width) {
        monster.x += monster.speed;
    }
    if (keys.ArrowLeft && monster.x > 0) {
        monster.x -= monster.speed;
    }

    // Déplacement vertical
    if (keys.ArrowUp && monster.y > 0) {
        monster.y -= monster.speed;
    }
    if (keys.ArrowDown && monster.y + monsterImage.height < canvas.height) {
        monster.y += monster.speed;
    }
}

setInterval(updateGame, 1000 / 60);

function render() {
    // clearing all the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    //On dessine le monstre par-dessus
    if (monsterImage.complete) { 
        context.drawImage(monsterImage, monster.x, monster.y);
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

