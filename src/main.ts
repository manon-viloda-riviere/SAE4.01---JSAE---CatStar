import { router } from './router';

// Button listeners
router.navigate('/');

// navigate per element class
document.addEventListener('click', event => {
	const target = event.target as HTMLElement;
	router.navigatePerTarget(target);
});
