import { keys } from './keyboard';
import { Player } from './player/Player';
import { defaultAvatar} from './player/type';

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

let avatar = defaultAvatar;

function initAvatarPlayer(player:Player) {
    avatar.sprite.src = player.getSprite();
    avatar.speed = player.getStats.speed;
}

avatar.sprite.addEventListener('load', (event) => {
    render();
    requestAnimationFrame(render);
});

if (avatar.sprite.complete) {
    requestAnimationFrame(render);
}

// endregion

// Deplacement region

function isUp(): boolean {
    return keys.ArrowUp || keys.z;
}

function isDown(): boolean {
    return keys.ArrowDown || keys.s;
}

function isLeft(): boolean {
    return keys.ArrowLeft || keys.q;

}

function isRight(): boolean {
    return keys.ArrowRight || keys.d;

}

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

// endregion

function updateGame() {
    // horizontal
    if (isRight() && avatar.x + avatar.sprite.width < canvas.width) {
        avatar.x += avatar.speed;
        avatar.sprite.src = '../images/sprites/right.png';
    }
    if (isLeft() && avatar.x > 0) {
        avatar.x -= avatar.speed;
        avatar.sprite.src = '../images/sprites/left.png';
    }

    // vertical
    if (isUp() && avatar.y > 0) {
        avatar.y -= avatar.speed;
        avatar.sprite.src = '../images/sprites/back.png';

    }
    if (isDown() && avatar.y + avatar.sprite.height < canvas.height) {
        avatar.y += avatar.speed;
        avatar.sprite.src = '../images/sprites/front.png';

    }
}

setInterval(updateGame, 1000 / 60);

function render() {
    // clearing all the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    if (avatar.sprite.complete) { 
        context.drawImage(avatar.sprite, avatar.x, avatar.y);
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

    //avatar init with the player attributes
    initAvatarPlayer(player);

	console.log('Game started');
	// init game score etc
	displayStats(player);
	// exemple progress
	setTimeout(() => {
		player.addScore(10);
		displayStats(player);
	}, 2000);
}

