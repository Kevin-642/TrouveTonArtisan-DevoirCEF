# Trouve ton artisan

Projet pédagogique réalisé dans le cadre de la formation Développeur web et web mobile du Centre Européen de Formation (CEF). Créé avec Angular CLI 17.3.8, le site a été modernisé en décembre 2026 sur la branche Angular 20.3 existante.

L’annuaire présente 17 artisans d’Auvergne-Rhône-Alpes. L’accueil met en avant trois profils. La navigation permet de parcourir quatre catégories et de rechercher un nom, une spécialité ou une ville, avec ou sans accents.

**Le contact est une simulation locale.** Aucun courriel ne part. Les coordonnées et descriptions proviennent de l’exercice.

## Démarrage

Utiliser Node.js 24 et npm 11. Depuis la racine du dépôt, lancer les commandes suivantes puis ouvrir [le site local](http://localhost:4200).

```sh
npm ci
npm start
```

## Vérifications

```sh
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
npm ls cross-spawn
npm audit
npm audit --omit=dev
```

Les tests Karma nécessitent Chrome. Aucun script de lint n’est configuré. Le build produit les fichiers statiques dans `dist/trouve-ton-artisan1/browser`. Pour ouvrir directement une fiche, le serveur doit rediriger les routes Angular vers `index.html`.

## Organisation

- `src/app/app.module.ts` et `app-routing.module.ts` assurent le démarrage et le routage.
- `src/app/artisans-data-service.service.ts` contient le catalogue utilisé par l’application.
- `src/assets` contient les images et les polices. Bootstrap est installé par npm. Des icônes Font Awesome proviennent de cdnjs.
- `Annexe` réunit les données de référence, maquettes et captures pédagogiques.

Consulter le [rapport de décembre 2026](AUDIT.md) pour les résultats, limites et alertes npm restantes.
