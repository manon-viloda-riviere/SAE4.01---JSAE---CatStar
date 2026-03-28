---
title: SAE 4.01.2
subtitle: Groupe I3
author: Harkou.I, Ung.M, Viloda--Rivière.M
date: 28/03/2026
---

# CatStars

## Présentation du projet :

### Description :

Lors de ce projet, nous devions réaliser un jeu en ligne multijoueur du type "shoot them up".

### Notre équipe :

- Harkou Ilies
- Ung Meï-Li
- Viloda -- Rivière Manon

### Notre univers :

Nous avons choisi de faire un jeu sur le thème de Brawl Stars avec la particularité de changer les personnages par des chats. Nous nous sommes donc très fortement intéressés à leur design pour réaliser le nôtre.

### Nos fonctionnalités :

Nous avons plusieurs fonctionnalités dans notre jeu :

- un mode solo :
  - En mode solo, les ennemis nous poursuivent dans une map que nous avons imaginée. Notre but étant de ne pas se faire tuer par nos ennemis (les souris).
- un mode multijoueur :
  - En mode multijoueur, un serveur nous permet de nous connecter à plusieurs sur une même partie. Nous pouvons donc créer une partie et/ou rejoindre des parties en cours sur différentes machines.
- une page de "connexion" :
  - Cette page nous permet de choisir un login / un pseudo mais aussi de choisir notre avatar et le mode de jeu voulu.
- un choix de mode de jeu entre souris et clavier :
  - Nous avons le choix entre jouer avec la souris (les mouvements de notre avatar suivent la souris mais celui-ci prend aussi de la vitesse si notre souris se rapproche de notre avatar) et jouer avec les flèches directionnelles de notre clavier (<kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd>) ou <kbd>Z</kbd> <kbd>Q</kbd> <kbd>S</kbd> <kbd>D</kbd>.
- une page "récap" en fin de partie :
  - En fin de partie, nous avons une page nous affichant un récapitulatif de la partie terminée (score, nombre d'ennemis éliminés) ainsi que plusieurs boutons pour rejouer ou quitter le jeu (ce qui renvoie sur la page d'accueil).
- une page de crédits :
  - Cette page nous montre les informations de chaque membre de l'équipe (nom, prénom, groupe, surnom, jeu préféré et pourcentage de la note du groupe).
- Bonus de jeu :
  - Lors de nos parties, certains bonus sont disponibles, comme des points de vie supplémentaires mais aussi des bonus de rapidité (pour notre avatar).

## Diagramme de séquences :

![Diagramme de séquence](./public/images/digrammeSeq.png)

## La partie technique :

### Difficultés rencontrées :

Lors de notre projet, nous avons rencontrés quelque difficultés notamment pour le mode multi-joueur.
-   Sur la gestion de temps de jeu  

Mais aussi pour la gestion générale du jeu tel que:
-  les déplacements du joueur, notamment l'inertie

### Points d'amélioration :

Nous pouvons classer les axes d'amélioration dans certaines catégories.  
 Tout d'abord, tout ce qui concerne **l'esthétisme** du jeu. Par exemple, nous pourrions rajouter un fond animé pour les pages d'accueil, mais aussi rajouter plusieurs maps avec différents styles au lieu de se contenter d'une seule map, voire même complexifier les maps.  
Mais nous avons aussi une catégorie **technique** pour nos axes d'amélioration. En ce qui concerne le mode multijoueur, nous pourrions faire en sorte de faire plusieurs équipes s'affrontant dans une même map, avec pourquoi pas des défis quotidiens (comme "éliminer x nombre d'ennemis dans un temps limité"). Nous pourrions aussi mettre à disposition des joueurs un outil de personnalisation de leurs avatars afin de correspondre au mieux aux goûts de chacun. Nous avions pensé aussi à rendre les bonus plus visuels, afin de voir très clairement les bonus activés lors de nos parties.

### Ce dont nous sommes le plus fiers :

#### Ilies :

"Ce dont je suis le plus fier, c'est que notre équipe a su gérer les conflits de merge et que chacun a su travailler sur ses branches sans devoir par la suite faire un _git push --force_. Tout ça m'a appris à communiquer et à aider les autres dans leurs travaux."

#### Meï-Li :

"Ce dont je suis le plus fière dans le jeu, c'est la gestion des déplacements des joueurs. Faire cette partie m'a permis de m'améliorer avec les canvas et de mieux comprendre leur fonctionnement."

#### Manon :

"Ce dont je suis le plus fière, c'est d'avoir su communiquer sur les différents problèmes rencontrés lors de nos différentes issues. Cela m'a appris à communiquer et à mieux comprendre les besoins des autres dans leurs travaux."

### Comment lancer notre jeu ?

Pour lancer le jeu sur le port 8000 : ` npm start`

Pour lancer le serveur : `node server/index.ts`

Lien du jeu : <http://localhost:8000/>
