import { defaultMap } from '../shared/map';

// Canvas settings
const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
	context = canvas.getContext('2d')!;

export enum TILE_TYPES {
	PATH, //0
	WALL, //1
	WATER, //2
	GRASS, //3
}

export type Map = {
	TILE_SIZE: number;
	arenaMap: number[][];
};

export function drawMap() {
	for (let y = 0; y < defaultMap.arenaMap.length; y++) {
		for (let x = 0; x < defaultMap.arenaMap[y].length; x++) {
			const tileX = x * defaultMap.TILE_SIZE;
			const tileY = y * defaultMap.TILE_SIZE;
			const size = defaultMap.TILE_SIZE;

			let color: string;

			switch (defaultMap.arenaMap[y][x]) {
				case TILE_TYPES.WALL:
					color = '#a06340';
					break;
				case TILE_TYPES.WATER:
					color = '#0887b8';
					break;
				case TILE_TYPES.GRASS:
					color = '#2a862d';
					break;
				default: //path
					color = '#e9cf9e';
			}
			context.fillStyle = color;
			context.fillRect(tileX, tileY, size, size);
		}
	}
}
