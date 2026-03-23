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
};
const gameRoute: Route = {
	file_path: '/views/game.html',
	path: '/game',
	navigatorButtonClass: ['.joinAGameButton'],
	script: () => {
		import('./game').then(m => m.main());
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

// need to push all page to route for navigate
const routes: Route[] = [defaultRoute, secondPage, gameRoute, creditsPage,niveauPage, winGamePage, looseGamePage];
export const router = new Router(
	defaultRoute,
	routes,
	document.querySelector('.app')!
);
