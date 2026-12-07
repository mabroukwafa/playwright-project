# Valentino Magic Beans

Suite d'automatisation de tests pour le site [Valentino's Magic Beans](https://valentinos-magic-beans.click/) et son API.

Le projet combine **Playwright Test**, **TypeScript** et **Cucumber** pour couvrir :

- les parcours utilisateur sur l'interface web ;
- les appels HTTP à l'API ;
- le parcours de création de commande ;
- le mock et l'interception des réponses réseau ;
- les scénarios en behavior-driven development (BDD).

## Sommaire

- [Technologies](#technologies)
- [Architecture](#architecture)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Exécution des tests Playwright](#exécution-des-tests-playwright)
- [Exécution des tests Cucumber](#exécution-des-tests-cucumber)
- [Rapports et artefacts](#rapports-et-artefacts)
- [Services externes](#services-externes)
- [Tests actuellement disponibles](#tests-actuellement-disponibles)
- [Conseils de développement](#conseils-de-développement)

## Technologies

| Technologie | Utilisation |
| --- | --- |
| Playwright Test | Tests UI, API et interception réseau |
| TypeScript | Implémentation des tests et des page objects |
| Cucumber | Scénarios BDD écrits en Gherkin |
| Node.js / npm | Exécution et gestion des dépendances |
| Mail.tm | Création d'une adresse temporaire pour valider l'inscription |

## Architecture

```text
Valentino-magic-beans/
├── locators/                 # Sélecteurs des pages
├── pages/                    # Page objects Playwright
├── src/
│   ├── features/             # Scénarios Cucumber en Gherkin
│   ├── step-definitions/     # Implémentation des étapes Cucumber
│   └── index.ts              # Lanceur des profils Cucumber
├── tests/
│   ├── api-tests/            # Tests des produits, commandes et API
│   ├── e2e-ihm/              # Parcours navigateur
│   └── mocking/              # Interception et blocage réseau
├── utils/
│   ├── envConfig.ts          # URLs et données de test
│   └── EmailUtils.ts         # Gestion des boîtes temporaires Mail.tm
├── reports/                  # Rapports Cucumber
├── playwright.config.ts      # Configuration Playwright
├── tsconfig.json             # Configuration TypeScript
└── package.json              # Dépendances et scripts npm
```

## Prérequis

- Node.js **18 ou supérieur** recommandé
- npm
- Une connexion Internet
- Firefox installé pour les tests Cucumber
- Firefox installé pour le projet Playwright configuré

Installer le navigateur Playwright utilisé par le projet :

```bash
npx playwright install firefox
```

Sur Windows, PowerShell peut être utilisé pour toutes les commandes ci-dessous.

## Installation

Depuis la racine du projet :

```bash
npm install
```

Si les navigateurs Playwright ne sont pas encore présents :

```bash
npx playwright install
```

## Configuration

### Configuration Playwright

Le fichier [playwright.config.ts](playwright.config.ts) définit :

- le dossier des tests : `tests` ;
- l'exécution parallèle ;
- l'utilisation de Firefox ;
- l'URL de base : `https://valentinos-magic-beans.click/` ;
- le mode trace lors du premier nouvel essai ;
- deux tentatives sur les environnements CI ;
- un seul worker sur CI.

Les tests utilisent également les constantes du fichier [utils/envConfig.ts](utils/envConfig.ts) :

```text
BASE_URL
CART_URL
SIGNUP_URL
LOGIN_URL
FIRST_NAME
LAST_NAME
PASSEWORD
```

L'API des tests est principalement configurée directement dans les fichiers de tests à l'adresse :

```text
https://api.valentinos-magic-beans.click
```

Le projet Playwright nommé `api-tests` existe dans une section mise en commentaire dans `playwright.config.ts`. Il peut être réactivé si les tests API doivent être séparés des tests navigateur.

### Configuration Cucumber

Les scénarios Gherkin se trouvent dans [src/features/HomePage.feature](src/features/HomePage.feature).

Le navigateur Cucumber est lancé en mode visible par défaut dans [src/step-definitions/hooks/hooks.ts](src/step-definitions/hooks/hooks.ts). Le contexte Firefox est fermé après chaque scénario.

## Exécution des tests Playwright

Exécuter toute la suite avec Firefox :

```bash
npx playwright test
```

Exécuter un dossier précis :

```bash
npx playwright test tests/api-tests
npx playwright test tests/e2e-ihm
npx playwright test tests/mocking
```

Exécuter un fichier précis :

```bash
npx playwright test tests/api-tests/products.spec.ts
npx playwright test tests/e2e-ihm/Auth-flow.spec.ts
npx playwright test tests/mocking/ApiIntercept.spec.ts
```

Exécuter un seul test avec son titre :

```bash
npx playwright test -g "get all products"
```

Exécuter les tests en mode UI interactif :

```bash
npx playwright test --ui
```

Exécuter les tests en affichant le navigateur :

```bash
npx playwright test --headed
```

## Exécution des tests Cucumber

Lancer tous les scénarios configurés :

```bash
npm run cucumberWithTS
```

Lancer un profil Cucumber :

```bash
npm run cucumber -- regression
npm run cucumber -- smoke
npm run cucumber -- login
npm run cucumber -- addProduct
```

Le profil sélectionné correspond à un tag Gherkin. Le lancement génère les rapports JSON et HTML dans `reports/`.

Remarque : le lanceur vérifie actuellement les profils `smoke`, `regression`, `login` et `addProduct`. Le fichier [src/features/HomePage.feature](src/features/HomePage.feature) utilise principalement le tag `@regression`.

## Rapports et artefacts

### Rapport Playwright

À la fin d'une exécution, ouvrir le rapport HTML :

```bash
npx playwright show-report
```

Le rapport Playwright se trouve par défaut dans `playwright-report/`. Les captures, traces et données temporaires peuvent se trouver dans `test-results/`.

### Rapport Cucumber

Les tests Cucumber produisent :

- un rapport JSON : `reports/report.json` ;
- un rapport HTML : `reports/report.html` ;
- des captures d'écran en cas d'échec : `reports/screenshots/`.

Ouvrir le rapport Cucumber sur Windows :

```powershell
Start-Process .\reports\report.html
```

## Services externes

### Site et API Valentino

Les tests dépendent de :

```text
https://valentinos-magic-beans.click/
https://api.valentinos-magic-beans.click
```

La disponibilité, les données et les réponses de ces services peuvent affecter directement les résultats.

### Mail.tm

Le parcours d'inscription utilise [Mail.tm](https://mail.tm/) :

1. création d'un domaine disponible ;
2. génération d'une adresse temporaire ;
3. création du compte temporaire ;
4. récupération du jeton d'authentification ;
5. recherche du dernier message reçu ;
6. extraction d'un code de confirmation à six chiffres.

Le délai d'attente par défaut est de 30 secondes et les messages sont vérifiés toutes les 2 secondes.

## Tests actuellement disponibles

### API

- récupération de tous les produits ;
- vérification du statut, du contenu JSON et de la liste de produits ;
- création d'une commande pour un client invité ;
- sélection automatique d'un produit disponible ;
- vérification de l'identifiant de commande créé ;
- vérification des données et des codes HTTP de retour.

### Interface utilisateur

- navigation vers les pages d'inscription, connexion, produits et panier ;
- remplissage du formulaire d'inscription ;
- récupération du code de confirmation ;
- connexion avec les identifiants créés ;
- ajout du premier produit ;
- ajout d'un produit sélectionné ;
- ajout de tous les produits ;
- comparaison des produits affichés dans le panier.

### Mocking réseau

- journalisation des méthodes HTTP et des URLs appelées ;
- interception de l'API produits ;
- remplacement de la réponse live par des données simulées ;
- vérification des produits mockés dans l'interface ;
- blocage de ressources réseau telles que des images.

### Cucumber / BDD

Le scénario `@regression` couvre :

- ajout du premier produit ;
- ajout de tous les produits ;
- ajout d'un produit sélectionné ;
- navigation vers le panier ;
- vérification des produits présents dans le panier.

## Conseils de développement

- Préférer les page objects pour isoler les interactions et les locators.
- Centraliser les URLs et les données partagées dans `utils/envConfig.ts`.
- Utiliser des données uniques pour les créations de compte.
- Vérifier les codes HTTP et les structures JSON avant les assertions métier.
- Ne pas dépendre d'un état existant : préparer les données dans chaque test lorsque possible.
- Pour les tests Cucumber, lancer Firefox avec le profil approprié et vérifier que `reports/` est accessible.
- Ajouter les nouvelles captures, traces et rapports générés au `.gitignore` lorsque nécessaire.

## Licence

La licence n'est pas définie dans le fichier `package.json`. Ajoutez une licence au projet si celui-ci doit être distribué.
