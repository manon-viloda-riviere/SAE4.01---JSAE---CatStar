import { log } from 'console';
import http from 'http';
import { Server as IOServer } from 'socket.io';
const PORT = process.env.PORT || '8080';
const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
	res.end('Hello World');
});

const io = new IOServer(httpServer, { cors: { origin: true } });

io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);
	socket.on('message', message => {
		log(message);
	});
	socket.on('disconnect', () => {
		console.log(`Déconnexion du client ${socket.id}`);
	});
});

httpServer.listen(PORT, () => {
	log(`listening on ${PORT}`);
});
