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

- Harkou Ilies
- Ung Meï-Li
- Viloda -- Rivière Manon

### Notre univers :

Nous avons choisis de faire un jeux sur le thème de BrawlStars avec la particularité de changer les personnage par des chats. Nous nous sommes donc très fortement intéressés à leur design pour réaliser le notre.

### Nos fonctionnalités :

Nous avons plusieurs fonctionnalités dans notre jeux:

- un mode solo :
  - En mode solo, les ennemies nous poursuivent dans une map que nous avons imaginé. Notre but étant de ne pas se faire tuer pour nos ennemies (les souris).
- un mode multi-joueur :
  - En mode multi-joueur, un serveur nous permet de nous connecter à plusieurs sur une même partie.
- une page de "connexion":
  - Cette page nous permet de choisir un login/ un pseudo mais aussi de choisir notre avatar et le mode de jeu voulu.
- un choix de mode de jeux entre souris et clavier :
  - Nous avons le choix entre jouer avec la souris, avec les mouvements de notre avatar qui font suivre la souris mais aussi prendre en vitesse si notre souris s'éloigne de notre avatar, et nous avons le choix de jouer avec les flèches directionnelles de notre clavier ( <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd>) ou <kbd>Z</kbd> <kbd>Q</kbd> <kbd>S</kbd> <kbd>D</kbd>
- une page "recap" en fin de partie :
  - En fin de partie, nous avons une page nous affichant un récapitulatif de la partie terminée (score, nombre d'ennemies eliminés) ainsi que plusieurs boutons pour rejouer ou quitter la jeu ( qui renvoie sur la page d'accueil).
- une page de crédits :
  - Cette page, nous montre les informations de cette membre de l'équipe ( nom, prenom,groupe, surnom, jeu preféré et pourcentage de la note du groupe ).
- Bonus de jeu :
  - Lors de nos parties certains bonus sont disponibles, comme des points de vie supplémentaire mais aussi des bonus de rapidité ( pour notre avatar)

## Diagramme de séquences :

<' insérer une image du diagramme '>

## La partie technique :

### Difficulté rencontrés :

Lors de notre projet, nous avons rencontrés quelque difficultés notamment pour le mode multi-joueur.
-   Sur la gestion de temps de jeu  

Mais aussi pour la gestion générale du jeu tel que:
-  les déplacements du joueur, notamment l'inertie

### Point d'amélioration :

Nous pouvons classer les axes d'amélioration dans certaines catégorie.  
 Tout d'abord, tout ce qui concerne **l'esthétisme** du jeu. Par exemple, nous pourrions rajouter un fond animé pour les pages d'accueil, du son au jeu, mais aussi rajouter plusieurs map avec différents style au lieu de se contenter d'une seule map, voir même les complexifier.  
Mais nous avons aussi une catégorie **technique** pour nos axes d'amélioration. En ce qui concerne le mode multi-joueur nous pourrions faire en sorte de faire plusieurs équipes s'affrontant dans une même map, avec par exemple des défis quotidiens (comme "éliminer x nombres d'ennemies dans un temps limité "). Nous pourrions aussi mettre à disposition des joueurs un outil de personnalisation de leur avatar afin de correspsondre au mieux aux goûts de chacun de nos joueurs. Nous avions pensé aussi à rendre les bonus plus visuels, afin de voir très clairement les bonus activés lors de nos parties.

### Ce dont nous sommes le plus fières :

#### Ilies :

#### Meï-Li : La gestion de déplacement du joueur

#### Manon :

### Comment lancer notre jeu ?

Pour lancer le jeu sur le port 8000: ` npm start`

Pour lancer le server : `node server/index.ts`

Lien du jeu : <http://localhost:8000/>
