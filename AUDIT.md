# Audit de Trouve ton artisan — décembre 2026

## Dépendances

Installation propre réussie avec Node 24.24.0 et npm 11.6.2. npm a été exécuté localement depuis le dossier de travail ignoré par Git. Angular 20.3.36, CLI 20.3.43, TypeScript 5.9.3 et RxJS 7.8.2 respectent la [matrice Angular](https://angular.dev/reference/versions). Aucune migration majeure.

Le verrou initial associait glob à foreground-child 3.3.1 puis cross-spawn 7.0.6. Après actualisation, foreground-child disparaît. npm ls trouve uniquement @angular/cli → @modelcontextprotocol/sdk 1.32.1 → cross-spawn 7.1.2. Cette version inclut la correction de [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) concernant l’exécution de commandes sous Windows.

| npm audit | Critiques | Élevées | Modérées | Faibles | Total |
|---|---:|---:|---:|---:|---:|
| Initial | 7 | 51 | 23 | 5 | 86 |
| Final | 0 | 5 | 23 | 0 | 28 |
| Final hors développement | 0 | 0 | 0 | 0 | 0 |

Les chiffres comptent les paquets signalés, y compris les parents affectés. Le verrou a été actualisé dans les plages déclarées, puis npm audit fix exécuté sans forçage. Des overrides ciblent Vite, http-proxy-middleware, semver, terser et websocket-driver. Ce dernier passe de la branche 0.7 à 0.8 hors plage de SockJS. Le build et les tests passent, mais le rechargement à chaud du serveur de développement reste à vérifier. Réexaminer ces contraintes à la prochaine mise à jour du CLI.

- Élevées — beasties, css-select, domutils, htmlparser2, tar.
- Modérées — @angular-devkit/build-angular, @angular-devkit/build-webpack, @angular/build, @angular/cli, @npmcli/package-json, @npmcli/run-script, @sigstore/sign, @sigstore/tuf, @tufjs/models, cacache, css-what, glob, ignore-walk, make-fetch-happen, minimatch, npm-packlist, npm-registry-fetch, pacote, sigstore, sockjs, tuf-js, uuid, webpack-dev-server.

Les avis directs restants visent css-what, domutils, glob, minimatch, tar et uuid. La correction automatique compatible ne les a pas éliminés. Plusieurs chemins proposés par npm exigent Angular CLI ou build-angular 22. Conserver le serveur de développement en local et réévaluer les correctifs avant une publication. Le résultat hors développement ne couvre ni les CDN ni les risques liés à la chaîne de compilation.

## Application et contrôles

- Démarrage NgModule rétabli avec AppComponent, déclarations explicites et injection unique du service. Correction du chemin Graphik, du favicon de test, de la virgule finale du JSON annexe et de la limite des trois artisans du mois.
- Compilation de production réussie. 23 tests Jasmine/Karma réussis sous Chrome Headless. Ajout de contrôles sur le catalogue, la recherche et la validation. Lint absent.
- Chrome aux largeurs 1 440 et 375 pixels sur le build local. Accueil, catalogue, Bâtiment (5), Services (6), Fabrication (3), Alimentation (3), 17 fiches, quatre pages légales, route inconnue et identifiant absent contrôlés. Aucun débordement horizontal ou échec d’image locale détecté. Navigation testée de la recherche à la fiche, menu mobile inclus.
- Recherche par nom, métier et ville. Casse, accents et espaces périphériques normalisés. Résultats vides vérifiés. Les catégories constituent le filtre disponible.
- Formulaire masqué pour une fiche inconnue. Les champs nom, objet et message demandent 3, 5 et 10 caractères après suppression des espaces périphériques. Vérification des champs vides, trop courts, puis valides et de la réinitialisation. Aucun envoi réel.
- Libellés français, bouton de recherche avec loupe intégrée, niveaux de titres et contraste du texte de présentation corrigés. Six analyses axe sans violation détectée après correction sur accueil, catalogue et première fiche aux deux largeurs. La loupe intégrée a été ajoutée après ces analyses. Pas de certification RGAA ni de test sur téléphone physique.
- Les 12 URL renseignées dans l’annexe utilisent HTTPS. Les sites tiers et le CDN ont été bloqués pendant les tests du navigateur. Leur disponibilité reste inconnue.
- Recherche par motifs dans les différences textuelles des cinq commits Git locaux, toutes références locales confondues. Aucune correspondance pour les signatures de clés privées, jetons GitHub, clés AWS ou Google et affectations de secrets recherchées. Les binaires et secrets atypiques restent hors couverture. Les coordonnées de l’exercice sont visibles côté client.
