import { router } from './router';

//Button region

const connexionButton = document.querySelector('.connexionButton');
const creditButton = document.querySelector('.creditPageButton');
const gameButton = document.querySelector('.joinAGameButton');
const parameterButton = document.querySelector('.parameterButton');
const mainMenuImage = document.querySelector('.mainMenuImage');

// Button listeners
router.navigate('/');

// navigate per element class
document.addEventListener('click', event => {
	const target = event.target as HTMLElement;
	router.navigatePerTarget(target);
});
