# Méthode de travail – Projet de développement web

Le projet est découpé en fonctionnalités, elles-mêmes découpées en issues, réparties dans une dizaine de sprints d’environ 2 semaines, pour une remise au plus tard le 22 mai 2027. Chaque sprint livre un résultat visible à l’écran. L’analyse se fait au début de chaque sprint, pas en une fois au départ.

## Vocabulaire

| Mot | Question | Définition | Exemple |
| --- | --- | --- | --- |
| Feature (fonctionnalité) | Quelle partie ? | Une grande partie de l’application | Créneaux |
| Issue | Quoi faire ? | Une tâche précise d’une feature | Ajouter des pauses |
| Sprint | Quand ? | Une période de 2 semaines | Sprint 2 |

Une feature contient plusieurs issues, réparties dans un ou plusieurs sprints.

## Déroulement d’un sprint

1. Cadrer : ce que le sprint doit faire et les données nécessaires.
2. Coder le back, puis le front.
3. Tester le back et le front.
4. Mettre à jour le dossier d’architecture et le suivi.

Un sprint est fini quand :

- le résultat fonctionne à l’écran, y compris sur smartphone ;
- les tests passent ;
- le code est sur Git ;
- le dossier d’architecture et le suivi sont à jour.

On ne commence pas un nouveau sprint tant que le sien n’est pas fini.

## Priorités

- **P1, indispensable :** sans ça, l’application ne sert à rien.
- **P2, important :** l’application marche sans, mais il manque quelque chose.
- **P3, bonus :** seulement s’il reste du temps.

Tous les P1 passent avant les P2.

| Fonctionnalité | P1 | P2 | P3 |
| --- | --- | --- | --- |
| A. Créneaux | Création, présentiel/distanciel, pauses, duplication et récurrence, ajout après inscriptions | – | – |
| B. Comptes | Création et activation, connexion et rôles, validation de l’adresse mail | – | Administrateur |
| C. Session | Import CSV, dates, blocage s’il manque des créneaux | Liens d’invitation | – |
| D. Préférences | Répondre, modifier ses choix | – | – |
| E. Attribution | Attribution au hasard, modification et validation | Planning équitable, mail en cas de changement | – |
| F. Après validation | Désinscription | Mail au professeur | Échanges, créneau libéré proposé à un autre étudiant |
| G. Documents | – | PDF, rapport de satisfaction | Fichier ICS |

## Sprints

| Sprint | Fonctionnalité | Contenu | Priorité | A besoin des sprints |
| --- | --- | --- | --- | --- |
| 1 | A. Créneaux | Mise en place du projet, vérification automatique des tests, créer un créneau, voir la liste | P1 | – |
| 2 | A. Créneaux | Présentiel/distanciel, pauses | P1 | 1 |
| 3 | A. Créneaux | Duplication, récurrence | P1 | 1 |
| 4 | B. Comptes | Création, activation, connexion, rôles, validation de l’adresse mail | P1 | 1 |
| 5 | C. Session | Import CSV, dates, blocage s’il manque des créneaux | P1 | 1 et 4 |
| 6 | D. Préférences, A. Créneaux | Réponses et modification des choix, ajout de créneaux après inscriptions | P1 | 5 |
| 7 | E. Attribution, F. Après validation | Attribution au hasard, modification, validation, désinscription | P1 | 5 |
| 8 | E. Attribution | Planning équitable | P2 | 6 et 7 |
| 9 | C. Session, E. Attribution, F. Après validation | Liens d’invitation, mail en cas de changement, mail au professeur en cas de désinscription | P2 | 5 et 7 |
| 10 | G. Documents | PDF, rapport de satisfaction | P2 | 6 et 7 |
| 11 | Toutes | Finitions, puis P3 s’il reste du temps | P3 | Tous |

Calendrier indicatif, avec les sprints faits en parallèle :

- **Janvier :** sprint 1, en tenant compte des examens.
- **Février :** sprints 2, 3 et 4 en parallèle.
- **Mars :** sprint 5, puis sprints 6 et 7 en parallèle.
- **Avril :** sprints 8, 9 et 10 en parallèle.
- **Mai, jusqu’au 22 :** sprint 11, finitions et dossier d’architecture.

## Travail à trois

Les sprints faits l’un après l’autre prennent tout le temps disponible. Le travail en parallèle crée de la marge :

- sprint 1 : la mise en place est faite par un seul membre, pour poser la même base de code, puis les autres issues se répartissent ;
- sprints 2, 3 et 4 en même temps ;
- sprints 6 et 7 en même temps ;
- sprints 8, 9 et 10 en même temps, un par personne.

## Gérer les dépendances entre sprints

Certains sprints ont besoin du résultat d’un autre. Trois règles évitent de rester bloqué :

1. **Se mettre d’accord sur l’échange avant de coder.** Chacun annonce ce que sa partie fournira aux autres, par exemple : un étudiant avec un identifiant, un nom et une adresse mail.
2. **Utiliser de fausses données en attendant.** On avance avec des données écrites en dur, puis on les remplace quand la vraie partie est prête.
3. **Fusionner souvent, par petits morceaux.** Dès qu’une issue est finie, elle entre dans `main`, même si le sprint n’est pas terminé.

## Travailler à trois sur GitHub

Tout le code, front et back, se trouve dans un seul dépôt public partagé par l’équipe.

- **Issues :** une issue par élément à faire, attribuée à une personne.
- **Branches :** une branche par issue, par exemple `feature/creation-creneau`. Personne ne code directement sur `main`.
- **Pull requests :** chaque branche passe par une pull request, relue et approuvée par les deux autres membres avant d’entrer dans `main`.
- **Relecture :** on ne valide une pull request que si on peut expliquer ce que fait le code.
- **Mise à jour :** chacun récupère `main` au début de chaque séance, pour limiter les conflits.

## Conversations et suivi

Chaque sprint a sa propre conversation. Une conversation de pilotage sert à l’avancement, aux priorités et à la répartition.

Le fichier `docs/suivi.md`, sur GitHub, aligne toute l’équipe. Il contient :

- l’avancement par sprint et par issue ;
- ce que chaque fonctionnalité fournit aux autres (données, adresses d’API) ;
- les décisions prises et leur raison ;
- les questions ouvertes ;
- les rétrospectives de fin de sprint.

Chacun le met à jour dans la pull request de son issue. Les conversations Claude le lisent à partir de son adresse sur GitHub et proposent le texte à y ajouter.
