export function initEndingPage(winGame: boolean) {
    const winGameHTML = document.querySelector("h1")!;
    console.log("Victoire : ", winGame);
    
    if (winGame) {
        if (winGame) {
            winGameHTML.innerHTML = "Vous avez gagné !";
        } else {
            winGameHTML.innerHTML = "Vous avez perdu !";
        }
    }
}
