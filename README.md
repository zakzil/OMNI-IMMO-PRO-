# OMNI IMMO PRO

Une plateforme moderne combinant des produits de luxe (OMNI) et des professionnels de l'immobilier (IMMO PRO).

## FonctionnalitÃ©s

- **OMNI** : Catalogue de produits de luxe (montres, sacs, bijoux, champagnes)
- **IMMO PRO** : Annuaire de professionnels immobiliers certifiÃ©s (agents, diagnostiqueurs, notaires, architectes)
- **Speed Insights** : Suivi des performances de l'application avec Vercel Speed Insights

## Technologies

- **Next.js 14.2** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Vercel Speed Insights** - Monitoring des performances

## Installation

```bash
# Installer les dÃÃÂ©pendances
npm install

# Lancer en mode dÃÃÂ©veloppement
npm run dev

# Construire pour la production
npm run build

# Lancer en production
npm start
```

## Speed Insights

Ce projet intÃÃÂ¨gre Vercel Speed Insights pour suivre les performances de l'application en temps rÃÃÂ©el.

### Configuration

Le composant `<SpeedInsights />` est intÃÃÂ©grÃÃÂ© dans le layout principal (`app/layout.tsx`) et collecte automatiquement les mÃÃÂ©triques de performance :

- **LCP** (Largest Contentful Paint)
- **FID** (First Input Delay)
- **CLS** (Cumulative Layout Shift)
- **TTFB** (Time to First Byte)
- **FCP** (First Contentful Paint)

### Activation sur Vercel

Pour activer Speed Insights sur votre dÃÃÂ©ploiement Vercel :

1. Allez dans votre dashboard Vercel
2. SÃÃÂ©lectionnez votre projet
3. Ouvrez l'onglet **Speed Insights**
4. Cliquez sur **Enable**

AprÃÃÂ¨s le prochain dÃÃÂ©ploiement, les routes `/_vercel/speed-insights/*` seront disponibles et la collecte des donnÃÃÂ©es commencera automatiquement.

### Visualisation des donnÃÃÂ©es

Une fois l'application dÃÃÂ©ployÃÃÂ©e et visitÃÃÂ©e par des utilisateurs, vous pourrez visualiser les mÃÃÂ©triques de performance dans le dashboard Vercel sous l'onglet **Speed Insights**.

## Structure du projet

```
.
Ã¢ Ã¢Ã¢Ã¢ app/
Ã¢   Ã¢ Ã¢Ã¢Ã¢ layout.tsx       # Layout principal avec Speed Insights
Ã¢   Ã¢ Ã¢Ã¢Ã¢ page.tsx          # Page d'accueil avec OMNI et IMMO PRO
Ã¢ Ã¢Ã¢Ã¢ next.config.js        # Configuration Next.js
Ã¢ Ã¢Ã¢Ã¢ tsconfig.json         # Configuration TypeScript
Ã¢ Ã¢Ã¢Ã¢ package.json          # DÃÃÂ©pendances et scripts
Ã¢ Ã¢Ã¢Ã¢ README.md             # Documentation
```

## DÃÃÂ©ploiement

Pour dÃÃÂ©ployer sur Vercel :

```bash
# Installer la CLI Vercel
npm i -g vercel

# DÃÃÂ©ployer
vercel deploy

# Ou pour la production
vercel --prod
```

Vous pouvez ÃÃÂ©galement connecter votre dÃÃÂ©pÃÃÂ´t Git pour des dÃÃÂ©ploiements automatiques.

## Licence

PrivÃ©
