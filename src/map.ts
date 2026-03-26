import { defaultMap, TILE_TYPES } from '../shared/map.ts';

export const MAP_WIDTH = defaultMap.arenaMap[0].length * defaultMap.TILE_SIZE;
export const MAP_HEIGHT = defaultMap.arenaMap.length * defaultMap.TILE_SIZE;

export function getMapScale(canvasWidth: number, canvasHeight: number): number {
	return Math.min(canvasWidth / MAP_WIDTH, canvasHeight / MAP_HEIGHT);
}

const images = {
	grass: [new Image(), new Image(), new Image()],
	path: [new Image(), new Image()],
	wall: new Image(),
	water: new Image(),
};

images.grass[0].src = '../images/map/grass/flower-grass.png';
images.grass[1].src = '../images/map/grass/grass-dark.png';
images.grass[2].src = '../images/map/grass/grass-light.png';

images.path[0].src = '../images/map/path/path.png';
images.path[1].src = '../images/map/path/path-light.png';

images.wall.src = '../images/map/wall/grassyWall.png';
images.water.src = '../images/map/water/water.png';

export type Map = {
	TILE_SIZE: number;
	arenaMap: number[][];
};

export function drawMap(context: CanvasRenderingContext2D) {
	for (let y = 0; y < defaultMap.arenaMap.length; y++) {
		for (let x = 0; x < defaultMap.arenaMap[y].length; x++) {
			const tileX = x * defaultMap.TILE_SIZE;
			const tileY = y * defaultMap.TILE_SIZE;
			const size = defaultMap.TILE_SIZE;

			let mapImage: HTMLImageElement | null = null;

			switch (defaultMap.arenaMap[y][x]) {
				case TILE_TYPES.WALL:
					mapImage = images.wall;
					break;
				case TILE_TYPES.WATER:
					mapImage = images.water;
					break;
				case TILE_TYPES.GRASS:
					const grassIndex = (x + y) % 3;
					mapImage = images.grass[grassIndex];
					break;
				default: //path
					const pathIndex = (x + y) % 2;
					mapImage = images.path[pathIndex];
			}
			if (mapImage && mapImage.complete) {
				context.drawImage(mapImage, tileX, tileY, size, size);
			} else {
				context.fillStyle = '#000000';
				context.fillRect(tileX, tileY, size, size);
			}
		}
	}
}
