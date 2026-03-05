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
			});
	}
}

type Route = {
	path: string;
	file_path: string;
};
const defaultRoute: Route = {
	file_path: '/views/main.html',
	path: '/',
};
// just a page for exemple
const secondPage: Route = {
	file_path: '/views/2emepage.html',
	path: '/2',
};
const creditsPage: Route = {
	file_path: '/views/credits.html',
	path: '/credits',
};
// need to push all page to route for navigate
const routes: Route[] = [defaultRoute, secondPage, creditsPage];
export const router = new Router(
	defaultRoute,
	routes,
	document.querySelector('.app')!
);
