import { router } from './router';

//Button region

const connexionButton = document.querySelector(".connexionButton");
const creditButton = document.querySelector(".creditPageButton");
const gameButton = document.querySelector(".joinAGameButton");
const parameterButton = document.querySelector(".parameterButton");
const mainMenuImage = document.querySelector(".mainMenuImage");

// Button listeners
router.navigate('/');


// a revoir, p-ê mettre tout ca dans une fonction
document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;

    if (target.closest(".connexionButton")) {
        router.navigate('/2');
    }

    if (target.closest(".creditPageButton")) {
        console.log("Bouton crédits cliqué !");
        router.navigate('/'); 
    }

    if (target.closest(".joinAGameButton")) {
        router.navigate('/');
    }

    if (target.closest(".parameterButton")) {
        router.navigate('/');
    }

    if (target.closest(".mainMenuImage")) {
        router.navigate('/');
    }
});
