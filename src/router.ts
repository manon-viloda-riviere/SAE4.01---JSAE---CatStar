class Router {
	routes: Route[];
	currentRoute: Route;
	appRouter: HTMLElement;
	routeStack: Route[] = [];
	constructor(currentRoute: Route, routes: Route[], appRouter: HTMLElement) {
		this.currentRoute = currentRoute;
		this.routes = routes;
		this.appRouter = appRouter;
	}
	/**
	 * back to lasted route
	 */
	back() {
		this.routeStack.pop();
		const lastRoute = this.routeStack.pop();
		console.log(lastRoute);
		if (!lastRoute) {
			// pas de route precedente
			throw new Error('Cannot back');
		}
		this.navigate(lastRoute.path);
	}
	/**
	 * Listen for clicks on navigator buttons and auto-navigate
	 */
	navigatePerTarget(target: HTMLElement) {
		for (const route of this.routes) {
			if (!route.navigatorButtonClass) continue;
			for (const selector of route.navigatorButtonClass) {
				if (target.closest(selector)) {
					this.navigate(route.path);
					return;
				}
			}
		}
	}

	/**
	 * navigate to a route
	 * @param path
	 *
	 */
	navigate(path: string) {
		const route = this.routes.filter(
			e => e.path.trim().toLowerCase() === path.trim().toLowerCase()
		);

		if (route.length <= 0) {
			throw new Error(`cannot find route for path ${path}`);
		}

		fetch(route[0].file_path)
			.then(e => e.text())
			.then(html => {
				// write into app route
				this.appRouter.innerHTML = html;
				// push to routeStack
				this.routeStack.push(route[0]);
				if (route[0].script) {
					route[0].script();
				}
			});
	}
}

type Route = {
	path: string;
	file_path: string;
	script?: () => void;
	navigatorButtonClass?: string[];
};

const defaultRoute: Route = {
	file_path: '/views/main.html',
	path: '/',
	navigatorButtonClass: ['.mainMenuImage', '.mainMenuPage'],
};

const secondPage: Route = {
	file_path: '/views/connexion.html',
	path: '/connexion',
	navigatorButtonClass: ['.connexionButton'],
	script: () => {
		import('./pages/connexion').then(m => m.saveInfos());
	},
};

//game routes
const gameRouteEasy: Route = {
	//solo easy
	file_path: '/views/game.html',
	path: '/game/easy',
	navigatorButtonClass: ['.easy'],
	script: () => {
		import('./game').then(m => m.main(1));
	},
};

const gameRouteMiddle: Route = {
	// solo middle
	file_path: '/views/game.html',
	path: '/game/middle',
	navigatorButtonClass: ['.normal'],
	script: () => {
		import('./game').then(m => m.main(2));
	},
};

const gameRouteHard: Route = {
	// solo hard
	file_path: '/views/game.html',
	path: '/game/hard',
	navigatorButtonClass: ['.hard'],
	script: () => {
		import('./game').then(m => m.main(3));
	},
};

const gameRouteMulti: Route = {
	//multiplayer
	file_path: '/views/game.html',
	path: '/game/multi',
	script: () => {
		const roomId = sessionStorage.getItem('multiRoomId') || undefined;
		import('./game').then(m => m.main(1, roomId));
	},
};

const lobbyPage: Route = {
	file_path: '/views/lobby.html',
	path: '/lobby',
	navigatorButtonClass: ['.multiplayer'],
	script: () => {
		import('./pages/lobby').then(m => m.initLobby());
	},
};

const creditsPage: Route = {
	file_path: '/views/credits.html',
	path: '/credits',
	script: () => {
		import('./pages/credits').then(m => m.renderDevs());
	},
	navigatorButtonClass: ['.creditPageButton'],
};
const niveauPage: Route = {
	file_path: '/views/niveau.html',
	path: '/niveau',
	navigatorButtonClass: ['.parameterButton '],
};

const winGamePage: Route = {
	file_path: '/views/endingGamePage.html',
	path: '/winGamePage',
	navigatorButtonClass: ['.debug'],
	script: () => {
		import('./pages/endingGamePage').then(m => m.initEndingPage(true));
	},
};

const looseGamePage: Route = {
	file_path: '/views/endingGamePage.html',
	path: '/looseGamePage',
	navigatorButtonClass: ['.debug'],
	script: () => {
		import('./pages/endingGamePage').then(m => m.initEndingPage(false));
	},
};
const leaderboardPage: Route = {
	file_path: '/views/leaderboard.html',
	path: '/leaderboard',
	navigatorButtonClass: ['.leaderboardButton'],
	script: () => {
		import('./leaderboard').then(m => m.getLeaderboard());
	},
};	
// need to push all page to route for navigate
const routes: Route[] = [
	defaultRoute,
	secondPage,
	gameRouteEasy,
	gameRouteMiddle,
	gameRouteHard,
	gameRouteMulti,
	lobbyPage,
	creditsPage,
	niveauPage,
	winGamePage,
	looseGamePage,
	leaderboardPage,
];
export const router = new Router(
	defaultRoute,
	routes,
	document.querySelector('.app')!
);
