import type { PlayerResult } from "../shared/types";
import { io } from "socket.io-client";

export function getLeaderboard() {
    const socket = io('http://localhost:8080', { autoConnect: true });
    socket.on('connect', () => {
        socket.emit('getLeaderboard', {}, (data: PlayerResult[]) => {
            console.log('Leaderboard data:', data);
            const leaderboardBody = document.getElementById('leaderboard-body');
            if (leaderboardBody) {
                leaderboardBody.innerHTML = '';
                data.forEach((player, index) => {
                    const row = document.createElement('tr');
                    const cells = [index + 1, player.pseudo, player.score, player.kills];
                    cells.forEach(value => {
                        const td = document.createElement('td');
                        td.className = 'px-6 py-4 text-center';
                        td.textContent = String(value);
                        row.appendChild(td);
                    });
                    leaderboardBody.appendChild(row);
                });
            }
        });
    });
}