# YNS Studio

Site commercial indépendant de YNS Studio : création web, audiovisuel, automatisation et conseil.

Ce dépôt est distinct de `Atemani/portfolio-younes` et doit être modifié uniquement pour le studio.

## Développement

Le site est en HTML/CSS/JavaScript statiques, sans installation de dépendances.

- Accueil : `index.html`
- Styles : `assets/styles.css`
- Scripts : `assets/main.js`
- Prestations : `services/`
- Réalisations : `realisations/`
- Contact : `contact/`
- Page « Mode jeu » (one-page alternative, univers visuel original inspiré des jeux en monde ouvert) : `mode-jeu/`, avec `assets/mode-jeu.css` et `assets/mode-jeu.js`

Pour un aperçu local : `python3 -m http.server 8000`, puis ouvrir `http://localhost:8000`.

Déploiement recommandé : Cloudflare Pages, branche `main`, preset `None`, sans commande de build, répertoire `/` (racine du dépôt).

**Avant publication officielle** : valider les mentions légales, les tarifs, les droits sur les visuels et la disponibilité du nom. Le site conserve `noindex, nofollow` pendant la phase de prévisualisation.

Voir `CLAUDE.md` pour les consignes de travail de Claude Code.
