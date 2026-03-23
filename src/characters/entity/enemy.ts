import { Enemy } from '../../../shared/characters/entity/enemy/enemy';

const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
	context = canvas.getContext('2d')!;

const enemySpriteCache = new Map<string, HTMLImageElement>();

export function displayEnemy(enemy: Enemy) {
	let enemySprite = enemySpriteCache.get(enemy.spriteSource);
	if (!enemySprite) {
		enemySprite = new Image();
		enemySprite.src = enemy.spriteSource;
		enemySpriteCache.set(enemy.spriteSource, enemySprite);
	}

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
