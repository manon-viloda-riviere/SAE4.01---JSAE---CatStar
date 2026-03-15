import { type Map } from "../map.ts";

export function checkMapCollision(newX: number, newY: number, width: number, height: number, map: Map): boolean {
    // player borders
    const leftTile = Math.floor(newX / map.TILE_SIZE);
    const rightTile = Math.floor((newX + width) / map.TILE_SIZE);
    const topTile = Math.floor(newY / map.TILE_SIZE);
    const bottomTile = Math.floor((newY + height) / map.TILE_SIZE);

    // canvas limits
    if (leftTile < 0 || topTile < 0 || bottomTile >= map.arenaMap.length || rightTile >= map.arenaMap[0].length) {
        return true; 
    }

    // On vérifie toutes les cases que le joueur chevauche
    for (let y = topTile; y <= bottomTile; y++) {
        for (let x = leftTile; x <= rightTile; x++) {
            if (map.arenaMap[y][x] === 1 || map.arenaMap[y][x] === 2) {
                return true; // collision
            }
        }
    }

    return false; //no collision
}