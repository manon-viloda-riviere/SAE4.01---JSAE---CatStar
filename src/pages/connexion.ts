//Choix mode 
import {updateGameKeyboard, updateGameMouse} from "../game.ts"
const bouton = document.getElementById("btnjouer"); 

bouton?.addEventListener("click", ()=> {
    const choix = document.querySelector('input[name="control-mode"]:checked')?.value;

    if ( choix === 'mouse'){
        console.log("Mouse Traking")
        updateGameMouse() ; 
    }
    if(choix === 'keyboard'){
        console.log("Keyboard"); 
        updateGameKeyboard() ; 
    }
}); 

