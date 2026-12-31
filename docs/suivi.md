# Suivi du projet – exam-calendar-booking

Ce fichier relie le travail de l'équipe : avancement, décisions, questions ouvertes et rétrospectives.
L'avancement détaillé des tâches se trouve aussi dans les issues et les milestones GitHub.

**Documents de référence**
- Règles de l'application : [cahier-des-charges.md](cahier-des-charges.md)
- Méthode, priorités et sprints : [methode-de-travail.md](methode-de-travail.md)
- Dossier d'architecture : [../dossier-architecture-technique.md](../dossier-architecture-technique.md)

**Remise du projet : 22/05/2027 au plus tard.**

## Règles d'utilisation de ce fichier

- Chacun met à jour ce fichier dans la pull request de son issue.
- On écrit seulement dans la partie qui concerne son sprint ou son issue.
- On récupère `main` avant de modifier ce fichier, pour éviter les conflits.
- Une issue finie est cochée : `- [x]`.

---

## Où on en est

**Sprint en cours :** sprint 1.

**Prochaine action :** Faire la rétrospective du sprint 1, puis commencer le sprint 2.

---

## Avancement des sprints

États possibles d'un sprint : à faire · en cours · fini.
Chaque ligne cochable correspond à une issue GitHub. Le numéro de règle renvoie au cahier des charges.

### Sprint 1 – A. Créneaux (P1)
État : en cours

- [X] Mettre en place le projet (front + back) — Qui : Adem
- [X] Ajouter la vérification automatique des tests (GitHub Actions), puis activer « Require status checks to pass » sur `main` — Qui : Hamza
- [X] Créer un créneau (règles 4, 5) — Qui : Hamza
- [X] Afficher la liste des créneaux — Qui : Ismail

### Sprint 2 – A. Créneaux (P1)
État : à faire · Besoin du sprint 1

- [ ] Indiquer présentiel ou distanciel par jour (règle 6) — Qui :
- [ ] Ajouter des pauses (règle 2) — Qui :

### Sprint 3 – A. Créneaux (P1)
État : à faire · Besoin du sprint 1

- [ ] Dupliquer des horaires (règle 4) — Qui :
- [ ] Définir une récurrence (règle 4) — Qui :

### Sprint 4 – B. Comptes (P1)
État : à faire · Besoin du sprint 1

- [ ] Créer et activer un compte (règle 14) — Qui :
- [ ] Se connecter avec un rôle (règle 14) — Qui :
- [ ] Valider l'adresse mail selon l'école (règles 14, 15) — Qui :

### Sprint 5 – C. Session (P1)
État : à faire · Besoin des sprints 1 et 4

- [ ] Importer les étudiants par CSV (règle 13) — Qui :
- [ ] Fixer les dates d'ouverture et de fin (règle 11) — Qui :
- [ ] Bloquer l'ouverture s'il manque des créneaux (règle 3) — Qui :

### Sprint 6 – D. Préférences, A. Créneaux (P1)
État : à faire · Besoin du sprint 5

- [ ] Répondre oui / oui si nécessaire / non (règle 7) — Qui :
- [ ] Modifier ses choix tant que la session est ouverte (règle 11) — Qui :
- [ ] Ajouter des créneaux après les inscriptions (règle 10) — Qui :

### Sprint 7 – E. Attribution, F. Après validation (P1)
État : à faire · Besoin du sprint 5

- [ ] Attribuer les créneaux au hasard (règle 7) — Qui :
- [ ] Modifier et valider le planning (règle 8) — Qui :
- [ ] Se désinscrire d'un créneau (règle 16) — Qui :

### Sprint 8 – E. Attribution (P2)
État : à faire · Besoin des sprints 6 et 7

- [ ] Proposer un planning équitable (règles 1, 7, 19) — Qui :

### Sprint 9 – C. Session, E. Attribution, F. Après validation (P2)
État : à faire · Besoin des sprints 5 et 7

- [ ] Envoyer les liens d'invitation (règles 12, 20) — Qui :
- [ ] Prévenir l'étudiant si son créneau change (règle 8) — Qui :
- [ ] Prévenir le professeur en cas de désinscription (règle 16) — Qui :

### Sprint 10 – G. Documents (P2)
État : à faire · Besoin des sprints 6 et 7

- [ ] Générer le PDF de l'horaire (règle 17) — Qui :
- [ ] Générer le rapport de satisfaction (règle 18) — Qui :

### Sprint 11 – Toutes (P3)
État : à faire · Besoin de tous les sprints

- [ ] Finitions — Qui :
- [ ] Échanger des créneaux (règle 9, à confirmer) — Qui :
- [ ] Proposer un créneau libéré à un autre étudiant (bonus) — Qui :
- [ ] Gérer plusieurs examens et professeurs comme administrateur (bonus) — Qui :
- [ ] Générer le fichier ICS pour l'agenda (bonus) — Qui :

---

## Ce que chaque fonctionnalité fournit aux autres

À compléter à la fin de chaque sprint : données (entités, champs) et adresses d'API.

- A. Créneaux :
    - Entité `Creneau` : `id`, `date`, `startTime`, `endTime`.
    - `POST /api/creneaux` : crée les créneaux d'une plage. Reçoit `date`, `startTime`, `endTime`, `examDuration`, `addExtraSlot`. Renvoie 201 avec la liste créée, ou 400 avec le message d'erreur dans `detail`.
    - `GET /api/creneaux` : renvoie 200 avec tous les créneaux, triés par date puis par heure de début. La liste est vide s'il n'y en a aucun.
    - Front : service `CreneauApi`, à compléter pour les autres appels sur les créneaux.
- B. Comptes :
- C. Session :
- D. Préférences :
- E. Attribution :

---

## Décisions prises

- **20/12/2026** – Pas d'analyse complète au départ : l'analyse se fait au début de chaque sprint. *Raison : beaucoup de choses vont changer en codant.*
- **20/12/2026** – Une conversation par sprint, plus une conversation de pilotage. *Raison : un début et une fin clairs, certains sprints touchent plusieurs fonctionnalités.*
- **20/12/2026** – Attribution au hasard en P1, planning équitable en P2. *Raison : avoir vite une application complète. L'équité est la règle 1 : c'est le premier P2 à faire.*
- **20/12/2026** – Tous les mails dans un même sprint (sprint 9). *Raison : un seul faux serveur SMTP à mettre en place.*
- **24/12/2026** – Dépôt GitHub public `exam-calendar-booking`, documents dans `docs/`, dossier d'architecture à la racine. *Raison : exigé par les consignes, un seul dépôt pour le code et les documents.*
- **24/12/2026** – `main` protégée : pull request obligatoire, 2 approbations, approbations annulées si le code change, conversations résolues avant fusion. *Raison : chacun doit relire et comprendre tout le code pour l'examen.*
- **24/12/2026** – Fusion uniquement en Squash. *Raison : un commit par pull request, historique simple à lire.*
- **24/12/2026** – Vérification automatique des tests reportée après la mise en place. *Raison : pas encore de code ni de tests à vérifier.*
- **25/12/2026** – Si le dernier créneau dépasse l'heure de fin, le système avertit le professeur, qui choisit de le créer ou non. *Raison : le professeur garde la main sur son horaire.*
- **26/12/2026** – Tailwind CSS pour le style, puis Angular Material pour certains éléments si besoin. *Raison : un seul outil à apprendre au départ, et on décore directement dans le HTML.*
- **27/12/2026** – Le back découpe la plage en créneaux, le front affiche seulement le nombre prévu. *Raison : les règles restent à un seul endroit sûr.*
- **27/12/2026** – Le créneau en plus se choisit avec une case à cocher. Fenêtre Oui/Non en bonus. *Raison : plus simple à réaliser.*
- **28/12/2026** – Les règles sont vérifiées dans le front et dans le back. *Raison : le front aide le professeur tout de suite, le back protège les données.*
- **29/12/2026** – Les créneaux qui se chevauchent ou dépassent minuit sont refusés. *Raison : éviter les conflits et les heures incohérentes.*
- **29/12/2026** – Le service Angular qui appelle le back est écrit à la main. *Raison : une seule adresse à appeler pour l'instant, à revoir si leur nombre augmente.*
- **31/12/2026** – Les créneaux sont triés par le back, pas par le front. *Raison : l'ordre est le même pour toutes les pages qui utiliseront cette liste.*

---

## Questions ouvertes

- Échanges de créneaux (règle 9) : à confirmer avec le professeur.
- Adresses mail (règles 14 et 15) : adresses EPHEC uniquement, ou aussi celles d'autres écoles ?
- Des champs comme : nom d'examen, description, local, lors de la création de créneaux ?

---

## À améliorer plus tard

- Afficher « 9 créneaux créés », avec le nombre renvoyé par le back.
- Message plus clair quand le back refuse un champ vide ou incorrect.

---

## Rétrospectives

À remplir à la fin de chaque sprint, en 10 minutes : ce qui a bien marché, ce qui a bloqué, ce qu'on change au suivant.

### Sprint 1
- Ce qui a bien marché :
- Ce qui a bloqué :
- Ce qu'on change au suivant :
