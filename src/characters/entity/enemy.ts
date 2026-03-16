import { Enemy } from '../../../shared/entity/enemy/enemy';

const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
	context = canvas.getContext('2d')!;

export function displayEnemy(enemy: Enemy) {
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
