# YNS Studio — Consignes pour Claude Code

## Identité et objectif
YNS Studio est un studio digital indépendant pour les entreprises et indépendants en France. Le site doit être une vitrine commerciale compréhensible immédiatement, avec des preuves réelles, un contact WhatsApp et des offres claires.

## Dépôt et environnement
Ce dépôt contient **uniquement YNS Studio**. Ne jamais modifier `Atemani/portfolio-younes` ni son bureau interactif. Les deux projets sont indépendants.

Projet **statique** en HTML/CSS/JavaScript : pas de framework, backend, base de données, ni dépendance npm. Les pages HTML sont directement éditables :
- `index.html`
- `services/creation-web/index.html`
- `services/audiovisuel/index.html`
- `services/automatisation/index.html`
- `services/conseil/index.html`
- `realisations/index.html`, `studio/index.html`, `contact/index.html`
- `mentions-legales/index.html`

Styles communs : `assets/styles.css`. Interactions : `assets/main.js`. Logos et images : `assets/`.

## Direction artistique validée
- Marque **YNS Studio**, inspirée du prénom Younès sans nom de famille.
- DA Brut Éditorial : noir profond, blanc franc, bleu électrique (~#0046FF), grand contraste, typographies affirmées, espaces aérés, compositions soignées.
- **Ne pas remplacer ou redessiner le logo validé sans autorisation** : typographie géométrique YNS, trait bleu fin, STUDIO fin et espacé, composition entièrement contenue dans un cadre invisible.
- Éviter les gradients SaaS génériques, les cartes répétées, les couleurs marron et les visuels IA artificiels.
- Mobile soigné, lisibilité, contrastes et respect de `prefers-reduced-motion`.

## Positionnement commercial
1. Création web & e-commerce : landing 290 €, Présence 490 €, Visibilité 790 €, Signature 1 290 €, Shopify 990 € — **prix « à partir de », non définitifs**.
2. Contenus & audiovisuel : prestations à partir de, selon le format.
3. IA & automatisation : **diagnostic initial gratuit**, projets uniquement sur devis.
4. Conseil, stratégie & pilotage digital : **premier rendez-vous gratuit**, accompagnement sur devis.

Web : rédaction assistée par IA (dans le périmètre défini), images client ou banques d'images compatibles, responsive, SEO de base, mise en ligne, deux séries de corrections. Création visuelle IA premium, photographie, fonctionnalités spéciales et SEO approfondi sont des options. Distinguer strictement hébergement, maintenance technique, modifications de contenu et suivi SEO.

## Intégrité et confidentialité
- Ne jamais inventer témoignages, statistiques, certifications, équipes ou partenariats.
- Décrire honnêtement les projets académiques, personnels et professionnels. Ne rendre publics que les éléments autorisés.
- Ne pas afficher d'entités confidentielles issues de missions privées.
- Ce site est en **prépublication** : laisser `noindex, nofollow` tant que les mentions légales, le nom de marque, les tarifs et les références n'ont pas été validés.
- Ne jamais committer secrets, clés, mots de passe, données personnelles ou tokens.

## Contact
Le formulaire actuel prépare un message pour WhatsApp sans stocker de données. Le numéro a été volontairement communiqué comme contact professionnel. Conserver ce parcours tant qu'aucun remplacement n'est demandé.

## Manière de travailler
1. Lire ce fichier et `README.md` avant tout changement.
2. Présenter un plan bref pour les modifications importantes.
3. Travailler dans une branche dédiée et proposer une PR pour les changements structurants.
4. Vérifier les liens internes, la disponibilité des assets et les versions mobile/ordinateur.
5. Conserver les URLs et les fonctionnalités existantes.
6. Ne pas déployer sur le projet Cloudflare Pages du portfolio.

## Hébergement futur
Créer un **projet Cloudflare Pages indépendant** relié au dépôt `Atemani/yns-studio`, branche `main`, preset `None`, aucune commande de build, répertoire de sortie : racine du dépôt (`/`). Le site actuellement visible dans `portfolio-younes.pages.dev/yns-studio/` reste un aperçu temporaire distinct.
