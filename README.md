---
title: SAE 4.01.2
subtitle: Groupe I3  
author: Harkou.I, Ung.M, Viloda--Rivière.M
date: 28/03/2026
---

# CatStars 

## Présentation du projet: 
### Description :
Lors de ce projet, nous devions réaliser un jeu en ligne multi-joueur du type "shoot them up". 

### Notre équipe : 
* Harkou Ilies 
* Ung Meï-Li 
* Viloda -- Rivière Manon 

### Notre univers : 
Nous avons choisis de faire un jeux sur le thème de BrawlStars avec la particularité de changer les personnage par des chats. Nous nous sommes donc trés fortement intérésés à leur design pour réaliser le notre.  
  
### Nos fonctionnalités :
Nous avons plussieurs fonctionnalités dans notre jeux: 
* un mode solo :
    * En mode solo, les ennemies nous poursuivent dans une map que nous avons imaginés. Notre but étant de ne pas se faire tuer pour nos ennemies (les souris). 
* un mode multi-joueur :
    * En mode multi-joueur, une server nous permet de nous connecter à plusieurs sur une même partie.  Nous pouvons donc créer une partie et/ou rejoindre des parties en cours sur diffèrentes machine.  
* une page de "conexion":
    * Cette page nous permet de choisir un login/ un speudo mais aussi de choisir notre avatar et le mode de jeux voulus. 
* un choix de mode de jeux entre souris et clavier : 
    * Nous avons le choix entre jouer avec la souris, les mouvements de notre avatars font suivre la souris mais aussi prendre en vitesse si notre souris se repproche de notre avatar et nus avons le choix de jouer avec les fleches directionnels de notre clavier ( ) 
* une page "recap" en fin de partie :
    * En fin de partie, nous avons une page nous affichant une recapitulatif de la partie terminer (score, nombre d'ennemies eliminé) ainsi que plusieurs bouton pour rejouer et quitter la jeu ( qui renvoie sur la page d'acceuil). 
* une page de crédits : 
    * Cette page, nous montre les informations de cette membre de l'équipe ( nom, prenom,groupe, surnom, jeux preféré et pourcentage de la note du groupe ). 
* Bonus de jeu : 
    * Lors de nos parties certains bonus sont disponibles, comme des points de vie supplémentaire mais aussi des bonus de rapidité ( pour notre avatar)

## Diagramme de séquences : 
![Diagramme de séquence](./public/images/digrammeSeq.png)
## La partie technique :
### Difficulté rencontrés : 
Lors de notre projet, nous avons rencontrés quelque difficultés notamment pour le mode multi-joueur.
### Point d'amélioration : 
Nous pouvons classer les axes d'amélioration dans certaines catégorie.  
 Tout d'abord, tout ce qui concerne **l'esthétisme** du jeu. Par exemple, nous pourrions rajouter un fond animé pour les pages d'acceuil, mais aussi rajouter plusierus map avec différents style au lieu de se contenter d'une seule map, voir même conplexifier les maps.   
Mais nous avons une catégorie **technique** pour nos axes d'amélioration. En ce qui concerne le mode multi-joueur nous pourrions faire en sorte de faire plussieurs équipe s'affrontant dans une même map, avec pourquoi pas des défis quotidient (comme "éliminer x nombres d'ennemies dans un temps limité "). Nous pourrions aussi mettre à disposition des joueurs un outils de personnalisation de leur avatars afin de correpsondre au mieux aux goûts de chacun de nos joueurs. Nous avions pensé aussi à rendre les bonus plus visuel, afin de voir trés clairement les bonus activé lors de nos parties. 
### Ce dont nous sommes le plus fières :
#### Ilies : 
"Ce sont je suis le plus fière, c'est que notre équipe à sue gérer les merges conflits et que chacun ai sue travailler sur ses branches sans devoir par la suite _git push --force_ . Tout ça m'a appris à communiquer et à aider les autres dans leur travaux. "
#### Meï-Li : 
"Ce dont je suis le plus fière a été de réaliser tous les déplacements des joueurs ainsi que de leur ennemies. Faire cette partie m'a permis de m'améliorer avec les canvas et de mieux comprendre leurs focntionnements. Tout cela m'a aussi appris à utiliser mes notions de mathématique pour faire déplacer mes joueurs sur notre map"
#### Manon : 
" Ce dont je suis le plus fières, c'est d'avoir sue communiquer sur les différents problèmes rencontrés lors de nos différentes issus. Cela m'a appris a communiquer et a mieuc comprendre les beosins des autres dans leurs travaux. "
### Comment lancer notre jeu ? 
Pour lancer le jeu sur le port 8000:   ``` npm start```  

Pour lancer le server : ```node server/index.ts```

Lien du jeu : <http://localhost:8000/>