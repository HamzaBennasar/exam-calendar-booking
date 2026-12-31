# Dossier d'architecture technique — _<nom du projet>_

> **Mode d'emploi du template**
>
> - Les blocs de citation commençant par 🎯 sont des **consignes** : lisez-les, puis **supprimez-les** dans votre rendu.
> - Les textes `_À compléter_` et `<...>` sont à remplacer.
> - **Ne supprimez aucune section.** Si une section ne s'applique pas à votre projet, gardez le titre et écrivez « Non
>   applicable » avec **une phrase de justification**.
> - Soyez **succincts et concrets** : un tableau, un schéma ou un extrait de code bien choisi vaut mieux qu'un
>   paragraphe général. Les longueurs indiquées sont des maximums.
> - Tout ce que vous décrivez doit **exister dans votre code**. Citez les fichiers/classes réels (ex.
>   `backend/src/main/java/.../FormationController.java`).

|               |                           |
|---------------|---------------------------|
| **Équipe**    | _Nom Prénom, Nom Prénom…_ |
| **Dépôt Git** | _URL_                     |

---

## 1. Contexte et périmètre

> 🎯 **5 lignes maximum.** Que fait l'application, pour qui ? Quelles sont les 3 à 5 fonctionnalités principales ?
> Pas de copier-coller de l'énoncé : reformulez avec vos mots.

_À compléter_

**Fonctionnalités principales :**

1. _À compléter_
2. _À compléter_
3. _À compléter_

---

## 2. Vue d'ensemble de l'architecture

### 2.1 Schéma général

> 🎯 **Un schéma obligatoire**, en PlantUML ou Mermaid (le code source du schéma doit être dans ce fichier ou dans le
> dépôt, pas uniquement une image).
> Il doit faire apparaître : le navigateur, le frontend, le backend, la base de données, et tout système externe (API
> tierce, service mail, stockage de fichiers, fournisseur d'identité…).
> Indiquez sur les flèches le **protocole** (HTTP/REST, JDBC, SMTP, WebSocket…).

```plantuml
@startuml
!include <C4/C4_Container>

Person(user, "Utilisateur", "Navigateur web")

System_Boundary(app, "<nom du projet>") {
  Container(front, "Frontend", "Angular", "SPA servie sur :4200")
  Container(back, "Backend", "Spring Boot", "API REST sur :8080")
  ContainerDb(db, "Base de données", "<PostgreSQL / H2 / ...>", "Données métier")
}

System_Ext(ext, "<Système externe>", "<rôle>")

Rel(user, front, "Utilise", "HTTPS")
Rel(front, back, "Appelle", "HTTP/JSON")
Rel(back, db, "Lit / écrit", "JDBC")
Rel(back, ext, "<...>", "<protocole>")
@enduml
```

<details>
<summary>Alternative en Mermaid (rendu natif sur GitHub / GitLab)</summary>

```mermaid
flowchart LR
    U[Utilisateur / navigateur] -->|HTTPS| F[Frontend Angular]
    F -->|HTTP/JSON| B[Backend Spring Boot]
    B -->|JDBC| D[(Base de données)]
    B -->|protocole ?| X[Système externe]
```

</details>

### 2.2 Commentaire du schéma

> 🎯 **10 lignes maximum.** Expliquez le rôle de chaque bloc et pourquoi vous avez découpé ainsi.

_À compléter_

### 2.3 Stack technique

> 🎯 Uniquement les éléments **structurants** (ceux qui influencent la manière dont le code est écrit).
> Pas besoin de lister chaque dépendance du `package.json` / `pom.xml`.
> La colonne « Pourquoi » est **obligatoire** : « parce que c'était dans le cours » n'est pas une justification
> suffisante — dites ce que l'outil vous apporte.

| Partie            | Librairie / framework / outil      | Version | Rôle dans le projet | Pourquoi ce choix |
|-------------------|------------------------------------|---------|---------------------|-------------------|
| Frontend          | Angular                            | _x.y_   | _Framework SPA_     | _À compléter_     |
| Frontend          | _..._                              |         |                     |                   |
| Backend           | Spring Boot                        | _x.y_   | _..._               | _À compléter_     |
| Backend           | _..._                              |         |                     |                   |
| Persistance       | _..._                              |         |                     |                   |
| Tests             | _..._                              |         |                     |                   |
| Build / outillage | _Maven, npm, OpenAPI Generator..._ |         |                     |                   |

---

## 3. Contrat d'API

> 🎯 Décrivez comment le frontend et le backend se mettent d'accord sur l'API.

|                                                       |                                                                                                 |
|-------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| **URL du Swagger UI** (application démarrée en local) | _ex. `http://localhost:8080/swagger-ui.html`_                                                   |
| **URL de la spécification OpenAPI** (JSON/YAML)       | _ex. `http://localhost:8080/v3/api-docs`_                                                       |
| **Approche**                                          | ☐ _code-first_ (spec générée depuis le code)  ☐ _contract-first_ (code généré depuis la spec) |
| **Client frontend**                                   | ☐ écrit à la main  ☐ généré (outil : _..._, commande : _..._)                                 |

**Conventions REST appliquées** (cochez et complétez) :

- [ ] Nommage des ressources : _ex. pluriel, kebab-case : `/api/formations/{id}`_
- [ ] Codes HTTP utilisés : _ex. 200, 201 + `Location`, 204, 400, 404, 409…_
- [ ] Format des erreurs : _ex. `ProblemDetail` (RFC 9457)_ — donnez un exemple de réponse d'erreur ci-dessous
- [ ] Pagination / tri / filtres : _comment ?_
- [ ] Versionnement de l'API : _oui / non, comment ?_

```json
// Exemple de réponse d'erreur renvoyée par votre API
```

---

## 4. Architecture du backend

### 4.1 Couches et responsabilités

> 🎯 Remplissez le tableau pour **chaque couche réellement présente** dans votre code.
> La colonne « Ne doit PAS » est importante : elle montre que vous avez compris les frontières entre couches.

| Couche                                   | Responsabilité                                                        | Ne doit PAS…                                                  | Exemple de classe       |
|------------------------------------------|-----------------------------------------------------------------------|---------------------------------------------------------------|-------------------------|
| Présentation (API)                       | _Recevoir les requêtes HTTP, valider le format, mapper DTO ↔ domaine_ | _contenir de règle métier, accéder directement au repository_ | _`FormationController`_ |
| _Autre (config, sécurité, intégration…)_ |                                                                       |                                                               |                         |
| ...                                      | ...                                                                   | ...                                                           |                         |

### 4.2 Objets échangés entre couches

> 🎯 Expliquez quels types d'objets circulent entre les couches (entité JPA, DTO, record, objet de domaine…) et **où** se
> fait la conversion (mapper manuel, MapStruct…).
> Justifiez : pourquoi ne pas exposer directement vos entités/modèles dans l'API ?

_À compléter_

### 4.3 Gestion des erreurs et validation

> 🎯 Où sont validées les données entrantes (Bean Validation, service…) ? Comment une exception métier devient-elle une
> réponse HTTP (ex. `@RestControllerAdvice`) ?
> Les données sont vérifiées à trois endroits :

> **📝 Brouillon** : notes prises pendant le sprint 1, à remettre au propre avant la remise.

1. **Front** (validateurs du formulaire) : le professeur voit l'erreur tout de suite.
2. **Controller** (`@Valid` et annotations de `NewCreneauDto`) : les champs sont présents et ont une valeur possible.
3. **Service** (`CreneauService.validate`) : les règles de l'application.

Règles pour la création de créneaux :

| Règle | Front | Back |
|---|---|---|
| Date et heures obligatoires | oui | `@NotNull` |
| Durée d'au moins 1 minute | oui | `@Min(1)` |
| Fin après le début | oui | service |
| Durée pas plus longue que la plage | oui | service |
| Début pas dans le passé | oui | service (et `@FutureOrPresent` sur la date) |
| Créneaux terminés avant minuit | non | service |
| Pas de chevauchement avec un créneau existant | non | service, avec la base de données |

Quand une règle du service n'est pas respectée, il lance une `InvalidCreneauException`. `GlobalExceptionHandler` (`@RestControllerAdvice`) la transforme en réponse 400 au format `ProblemDetail`. Le front affiche le message reçu dans `detail`.

_À compléter_

---

## 5. Architecture du frontend

### 5.1 Couches et responsabilités

> 🎯 Même exercice que pour le backend.

| Couche | Responsabilité | Ne doit PAS… | Exemple |
|--------|----------------|--------------|---------|
| ...    | ...            | ...          | ...     |


### 5.2 Gestion de l'état et de la réactivité

> 🎯 Comment l'état de l'application est-il géré ? (signals, `resource()`, observables RxJS, store…)
> Indiquez **quand** vous utilisez quoi, et donnez un extrait de code court (≤ 15 lignes).

_À compléter_

```ts
// extrait représentatif
```

### 5.3 Navigation

> 🎯 Liste des routes principales et protections éventuelles (guards).

| Route | Composant     | Protégée ? |
|-------|---------------|------------|
| `/creneaux`       | `CreneauForm` | Non        |
| `/creneaux/liste` | `CreneauList` | Non        |

---

## 6. Fil rouge : un cas d'utilisation de bout en bout

> 🎯 **Section clé.** Choisissez **un ou deux** cas d'utilisation représentatifs (idéalement une lecture et une écriture,
> ex. « lister les formations » et « créer une formation »).
> Suivez la requête **depuis le clic de l'utilisateur jusqu'à la base de données et retour**, en nommant les **vrais**
> fichiers/classes/méthodes traversés.
> Un diagramme de séquence est **obligatoire** pour au moins un des cas.

### 6.1 Cas : _<nom du cas>_

```plantuml
@startuml
actor Utilisateur
participant "<Composant Angular>" as C
participant "<Service Angular>" as S
participant "<Controller>" as Ctrl
participant "<Service métier>" as Svc
participant "<Repository>" as Repo
database "BD" as DB

Utilisateur -> C : <action>
C -> S : <méthode>()
S -> Ctrl : POST /api/<...>
Ctrl -> Svc : <méthode>(dto)
Svc -> Repo : save(entity)
Repo -> DB : INSERT ...
DB --> Repo
Repo --> Svc
Svc --> Ctrl
Ctrl --> S : 201 Created
S --> C
C --> Utilisateur : <affichage>
@enduml
```

| Étape | Couche             | Fichier / méthode | Ce qui se passe (validation, transformation, règle métier…) |
|-------|--------------------|-------------------|-------------------------------------------------------------|
| 1     | Front — composant  |                   |                                                             |
| 2     | Front — service    |                   |                                                             |
| 3     | Back — controller  |                   |                                                             |
| 4     | Back — service     |                   |                                                             |
| 5     | Back — persistance |                   |                                                             |

**Que se passe-t-il en cas d'erreur ?** (ex. donnée invalide, ressource inexistante) — décrivez le chemin de l'erreur
jusqu'à l'affichage pour l'utilisateur :

_À compléter_

### 6.2 Cas : _<nom du second cas>_ (optionnel)

_À compléter_

---

## 7. Données

### 7.1 Modèle de données

> 🎯 Diagramme de classes (entités) ou diagramme entité-relation. Faites apparaître les cardinalités.

```plantuml
@startuml
entity Formation {
  * id : Long
  --
  titre : String
  ...
}
@enduml
```

### 7.2 Persistance

|                                 |                                                                                     |
|---------------------------------|-------------------------------------------------------------------------------------|
| SGBD (dev / tests / prod)       | _ex. H2 en test, PostgreSQL en dev_                                                 |
| Création / évolution du schéma  | ☐ `ddl-auto`  ☐ Flyway  ☐ Liquibase  ☐ script SQL manuel                        |
| Données initiales (jeu de démo) | _comment sont-elles chargées ?_                                                     |
| Transactions                    | _où sont placées les frontières transactionnelles (`@Transactional`) et pourquoi ?_ |

---

## 8. Traitements particuliers

> 🎯 Pour **chaque** traitement qui sort du simple « requête HTTP → réponse synchrone », remplissez une fiche.
> Exemples : traitement asynchrone (`@Async`, file de messages), tâche planifiée / batch (`@Scheduled`, Spring Batch),
> envoi d'e-mail, import/export de fichiers (CSV, PDF), upload, notifications temps réel (WebSocket, SSE), appel à une
> API
> externe, cache…
> Si vous n'en avez **aucun**, écrivez-le et expliquez **lequel serait pertinent** dans votre application et comment
> vous l'implémenteriez.

### 8.x Traitement : _<nom>_

|                                 |                                                                                 |
|---------------------------------|---------------------------------------------------------------------------------|
| **Type**                        | _asynchrone / batch planifié / temps réel / intégration externe / …_            |
| **Déclencheur**                 | _action utilisateur, cron (`0 0 2 * * *`), événement…_                          |
| **Pourquoi pas en synchrone ?** | _durée, volume, découplage, disponibilité du système externe…_                  |
| **Implémentation**              | _classes, annotations, librairies_                                              |
| **Gestion des erreurs**         | _retry ? que voit l'utilisateur ? que se passe-t-il si ça plante à mi-chemin ?_ |
| **Comment le tester ?**         | _À compléter_                                                                   |

---

## 9. Sécurité

> 🎯 Soyez honnêtes : si quelque chose n'est pas sécurisé, dites-le (et dites comment vous le feriez). C'est mieux évalué
> qu'une affirmation fausse.

| Aspect                               | Votre solution                                                     |
|--------------------------------------|--------------------------------------------------------------------|
| Authentification (qui es-tu ?)       | _ex. aucune / session / JWT / OAuth2 + fournisseur…_               |
| Autorisation (as-tu le droit ?)      | _rôles ? où est fait le contrôle : front, back, les deux ?_        |
| CORS                                 | _origines autorisées, où est-ce configuré ?_                       |
| Validation des entrées               |                                                                    |
| Secrets (mots de passe BD, clés API) | _où sont-ils stockés ? sont-ils dans Git ? (ils ne devraient pas)_ |
| Autres (injection SQL, XSS, CSRF…)   |                                                                    |

---

## 10. Configuration, exécution et déploiement

### 10.1 Lancer le projet en local

> 🎯 Les commandes **exactes** pour qu'une personne qui clone le dépôt lance le projet. Testez-les sur une machine «
> propre ».

**Prérequis :** _ex. JDK 25, Node 22, Docker…_

```bash
# Backend
cd backend
./mvnw spring-boot:run

# Frontend
cd frontend
npm ci
npm start
```

### 10.2 Configuration et environnements

| Paramètre               | Où est-il défini ?                           | Valeur en dev | Remarque |
|-------------------------|----------------------------------------------|---------------|----------|
| URL de l'API côté front | _`environment.ts`_                           |               |          |
| Connexion BD            | _`application.properties` / variable d'env._ |               |          |
|                         |                                              |               |          |

### 10.3 Déploiement (si applicable)

> 🎯 Docker / docker-compose, CI/CD, hébergement… Un schéma de déploiement est un plus.

_À compléter ou « Non applicable »_

---

## 11. Stratégie de tests

### 11.1 Vue d'ensemble

> 🎯 Pour chaque type de test : **ce que vous testez**, **avec quel outil**, et **ce que vous ne testez pas
> volontairement**.

| Type de test            | Partie       | Outils                                           | Ce qui est testé                 | Nombre de tests | Commande pour les lancer |
|-------------------------|--------------|--------------------------------------------------|----------------------------------|-----------------|--------------------------|
| Unitaires               | Back         | _JUnit 5, Mockito, AssertJ_                      | _ex. règles métier des services_ |                 | `./mvnw test`            |
| Intégration / « slice » | Back         | _`@WebMvcTest`, `@DataJpaTest`, Testcontainers…_ |                                  |                 |                          |
| Unitaires               | Front        | _Vitest / Jasmine…_                              |                                  |                 | `npm test`               |
| Composants              | Front        | _TestBed, Testing Library…_                      |                                  |                 |                          |
| End-to-end              | Front + back | _Playwright, Cypress…_                           |                                  |                 |                          |
| Contrat d'API           |              |                                                  |                                  |                 |                          |

### 11.2 Exemples commentés

> 🎯 Montrez **un test par niveau** que vous avez réellement écrit (extrait ≤ 20 lignes) et expliquez en 2-3 lignes ce
> qu'il garantit et pourquoi il est utile.

**Test unitaire :**

```java
// extrait
```

_Ce qu'il garantit :_ _À compléter_

**Test d'intégration :**

```java
// extrait
```

_Ce qu'il garantit :_ _À compléter_

### 11.3 Données de test et isolation

> 🎯 Comment les tests obtiennent-ils leurs données ? Sont-ils indépendants les uns des autres et de l'ordre
> d'exécution ? Utilisent-ils une vraie BD, une BD en mémoire, des mocks ?

_À compléter_

### 11.4 Couverture et limites

> 🎯 Couverture mesurée (outil : JaCoCo, Istanbul…) si disponible. Surtout : **qu'est-ce qui n'est pas testé et quel est
> le risque ?**

_À compléter_

---

## 12. Décisions d'architecture

> 🎯 **Entre 2 et 5 décisions** importantes que vous avez prises, au format ADR (Architecture Decision Record) court.
> Une bonne décision documentée mentionne **au moins une alternative écartée** et une **conséquence négative** assumée.

### ADR-1 : _<titre, ex. « Générer le client Angular depuis la spec OpenAPI »>_

- **Contexte :** _quel problème ?_
- **Décision :** _qu'avez-vous choisi ?_
- **Alternatives envisagées :** _et pourquoi écartées_
- **Conséquences :** _+ avantages / − inconvénients_

### ADR-2 : _<titre>_

_..._

---

## 13. Limites, dette technique et améliorations

> 🎯 Ce qui ne fonctionne pas, ce qui est fragile, ce que vous feriez avec 2 semaines de plus. **Liste à puces, 5 à 10
> éléments.**

- _À compléter_

---

## 14. Utilisation d'outils d'IA

> 🎯 Quels outils d'IA avez-vous utilisés (assistant de code, chat…) et **pour quelles parties** ? Qu'avez-vous dû
> corriger ou vérifier vous-mêmes ?

_À compléter_

---

