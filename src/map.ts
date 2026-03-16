import { defaultMap } from '../shared/map';

// Canvas settings
const canvas = document.querySelector<HTMLCanvasElement>('.gameCanvas')!,
	context = canvas.getContext('2d')!;

export function drawMap() {
	for (let y = 0; y < defaultMap.arenaMap.length; y++) {
		for (let x = 0; x < defaultMap.arenaMap[y].length; x++) {
			const tileX = x * defaultMap.TILE_SIZE;
			const tileY = y * defaultMap.TILE_SIZE;
			const size = defaultMap.TILE_SIZE;

			// wall detected
			if (defaultMap.arenaMap[y][x] === 1) {
				// wall color
				context.fillStyle = '#a06340';
			} else if (defaultMap.arenaMap[y][x] === 2) {
				// water color
				context.fillStyle = '#0887b8';
			} else if (defaultMap.arenaMap[y][x] === 3) {
				// green color
				context.fillStyle = '#2a862d';
			} else {
				//value is 0
				// path color
				context.fillStyle = '#e9cf9e';
			}
			context.fillRect(tileX, tileY, size, size);
		}
	}
}
