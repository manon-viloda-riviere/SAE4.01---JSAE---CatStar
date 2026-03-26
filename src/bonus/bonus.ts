import { Bonus } from '../../shared/bonus/bonus';

const bonusSpriteCache = new Map<string, HTMLImageElement>();

export function displayBonus(bonus: Bonus, context: CanvasRenderingContext2D) {
    let bonusSprite = bonusSpriteCache.get(bonus.sprite);
    if (!bonusSprite) {
        bonusSprite = new Image();
        bonusSprite.src = bonus.sprite;
        bonusSpriteCache.set(bonus.sprite, bonusSprite);
    }

    if (bonusSprite.complete) {
        context.drawImage(
            bonusSprite,
            bonus.posX,
            bonus.posY,
            bonus.width,
            bonus.height
        );
    }
}
