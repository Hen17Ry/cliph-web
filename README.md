# ClipH Web

Site officiel de ClipH, le gestionnaire de presse-papiers moderne et persistant pour Linux.

## Fonctionnalités du site

- présentation de ClipH et de ses fonctionnalités ;
- récupération automatique de la dernière release GitHub ;
- téléchargement des paquets Flatpak et Debian ;
- téléchargement des empreintes SHA-256 ;
- guide d’installation par distribution Linux ;
- documentation de prise en main et de dépannage ;
- interface bilingue français/anglais ;
- design responsive.

## Stack

- Nuxt 4 ;
- Vue 3 ;
- TypeScript strict ;
- Tailwind CSS 4 ;
- Nuxt i18n ;
- Lucide Vue ;
- GSAP.

## Installation locale

Prérequis :

- Node.js récent ;
- pnpm.

```bash
pnpm install
pnpm dev
```

Le serveur de développement est disponible sur :

```text
http://localhost:3000
```

## Validation

```bash
pnpm build
```

## Production

```bash
pnpm build
pnpm preview
```

## Données de release

L’endpoint interne `/api/release` interroge les releases publiques du dépôt :

```text
Hen17Ry/cliph
```

Il expose automatiquement :

- le bundle `.flatpak` ;
- son empreinte `.flatpak.sha256` ;
- le paquet `_amd64.deb` ;
- son empreinte `_amd64.deb.sha256` ;
- le script `install-cliph.sh`.

Les réponses sont mises en cache pendant 15 minutes afin de limiter les appels à l’API GitHub.
