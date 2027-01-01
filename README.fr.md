<img src="logo.svg" alt="Quatre points d'impression : cyan, magenta, jaune et noir" width="200">

# What's Out Today

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · **Français** · [Español](README.es.md)

Tout ce qui est sorti aujourd'hui et cette semaine, au même endroit. Le site rassemble des flux RSS et les met en page comme un journal, pour voir les nouveautés sans visiter chaque source.

> **État :** en ligne sur [whats-out-today.pages.dev](https://whats-out-today.pages.dev). Une nouvelle édition paraît toutes les deux heures.

> Ceci est une traduction. En cas de différence, le [README anglais](README.md) fait foi.

## Ce que fait le site

- Affiche ce qui est sorti **aujourd'hui** et **cette semaine**, à partir de flux RSS.
- Couvre deux groupes. **Nouveautés (Just out) :** films, télévision, jeux, musique, livres et logiciels. **Actualités (In the news) :** monde, IA, technologie, sciences, économie, sport et culture.
- Ouvre chaque article sur sa propre page, avec les premiers paragraphes quand l'éditeur le permet, et un lien vers l'article complet chez la source.
- Permet de suivre les sujets qui vous intéressent, depuis un panneau qui s'ouvre sur le côté de la page.
- Propose un thème clair et un thème sombre. Il suit votre système jusqu'à ce que vous en choisissiez un ; le nouveau thème se déploie alors en cercle depuis le bouton (View Transitions API).
- Ressemble à un journal. Le logo reprend les quatre points d'encre de l'impression en couleur : cyan, magenta, jaune et noir.

## Décisions

| Sujet | Décision | Pourquoi |
| --- | --- | --- |
| Comptes | Aucun dans la première version. Les sujets suivis restent dans le navigateur. | Pas de connexion, pas de base de données, et vos choix restent sur votre appareil. |
| Hébergement | Cloudflare Pages, en site statique | Gratuit pour un site de cette taille, et du code serveur pourra être ajouté plus tard. |
| Mises à jour | Le site est reconstruit à intervalles réguliers, toutes les deux heures pour commencer | Un petit Worker Cloudflare lance chaque build, car la planification de GitHub en saute. Environ 360 builds par mois sur GitHub Actions, dans la limite des minutes gratuites. |

## Lancer le projet

Il faut Node.js 22.18 ou une version plus récente.

```bash
npm install
npm run dev
```

`npm run dev` et `npm run build` lisent d'abord tous les flux dans `.edition/edition.json` ; toutes les pages sont créées à partir de ce seul fichier. `npm run build` écrit ensuite le site statique dans `out/`. Un flux qui ne répond pas est consigné dans le journal ; le build n'échoue que s'il n'y a aucun article. `npm run check` vérifie les types et les règles de lint, puis lance les tests et le build.

### Cache

- La dernière réponse valide de chaque flux est conservée dans `.edition/feeds/`. Pendant 15 minutes, elle est utilisée sans interroger de nouveau le flux.
- Ensuite, on ne demande au flux que ce qui a changé (`ETag` et `Last-Modified`).
- Quand un flux ne répond pas, sa dernière copie est utilisée. Un flux sans copie est laissé de côté.
- Pour tout relire, supprimez `.edition/feeds/`.
- Sur Cloudflare Pages, [`public/_headers`](public/_headers) permet aux navigateurs de garder les scripts, les styles et les polices pendant un an ; leurs noms changent avec leur contenu.

## Ajouter une source

Ajoutez le flux à [`src/data/feeds.ts`](src/data/feeds.ts) et donnez-lui un sujet. `site` est la page vers laquelle pointe le pied de page. Dans un sujet, la première source passe en tête, et les colonnes prennent un article de chaque source à tour de rôle. Mettez `hasSummary` à `false` quand les descriptions du flux ne méritent pas d'être affichées, ou quand les conditions de l'éditeur ne le permettent pas ; seuls les titres et les liens apparaissent alors. Pour un flux qui mélange plusieurs rubriques, `section` ne garde que les adresses qui contiennent ce texte. `leaveOut` écarte une série dont les titres commencent ainsi. Renseignez `license` pour une source sous licence ouverte, comme Creative Commons ; la page de l'article indique alors l'auteur et la licence.

Quand deux flux donnent la même adresse, l'article reste avec le flux placé en premier.

Le site ne copie jamais un article entier : une page d'article montre les premiers paragraphes que le flux envoie lui-même. Quand un flux envoie des textes longs, la moitié au plus est affichée, jusqu'à 1 500 caractères. Beaucoup de flux n'envoient qu'une phrase ou deux. Les pages d'article durent aussi longtemps que l'article reste dans le journal, environ une semaine.

## Publicité et sponsors

Il y a trois emplacements publicitaires : sous les articles principaux, entre les deux groupes de la page d'accueil et sous chaque article. Un emplacement vide invite les sponsors ou reste masqué.

- **Publier une annonce :** ajoutez-la à [`src/data/ads.ts`](src/data/ads.ts). Elle s'affiche sous forme de texte, est signalée comme publicité, et son lien reçoit des paramètres UTM pour que le sponsor voie les visites. Les liens vers les sources d'actualité n'en reçoivent pas.
- **Formulaire pour les sponsors :** `/sponsor` envoie à [`functions/api/sponsor.ts`](functions/api/sponsor.ts), une Cloudflare Pages Function. Elle conserve les messages pendant un an dans un espace KV lié sous le nom `SPONSOR_REQUESTS`. `npm run dev` n'exécute pas de fonctions ; le formulaire y signale donc qu'il n'a pas pu envoyer. Pour l'essayer, lancez `npm run build`, puis `npm run preview`.
- **Régies publicitaires :** leurs scripts déposent en général des cookies. Avant d'en ajouter un, demandez le consentement des lecteurs et modifiez le pied de page, qui dit qu'il n'y a pas de suivi.
- **Sources :** certains éditeurs n'autorisent leurs flux que pour un usage non commercial. Vérifiez les conditions de chaque source avant d'afficher de la publicité.

## Publier

[`publish.yml`](.github/workflows/publish.yml) construit le site sur GitHub Actions et l'envoie sur Cloudflare Pages : toutes les deux heures, et après chaque push sur `main`. Il ne fait rien tant que ces étapes n'ont pas été faites, une seule fois :

1. Créez le projet et l'espace pour les messages des sponsors :

```bash
npx wrangler login
npx wrangler pages project create whats-out-today --production-branch main
npx wrangler kv namespace create SPONSOR_REQUESTS
```

2. Dans le tableau de bord Cloudflare, ouvrez le projet Pages, puis ses paramètres, et liez l'espace KV sous le nom `SPONSOR_REQUESTS`.
3. Créez un jeton d'API avec une seule permission : Account, Cloudflare Pages, Edit.
4. Donnez à GitHub l'identifiant du compte et le jeton (chaque commande demande la valeur), puis publiez :

```bash
gh variable set CLOUDFLARE_ACCOUNT_ID
gh secret set CLOUDFLARE_API_TOKEN
gh workflow run publish.yml
```

5. Lancez l'horloge. Créez un jeton GitHub à granularité fine (fine-grained) pour ce dépôt uniquement, avec une seule permission : Actions, Read and write. Mettez ensuite le Worker de [`scheduler/`](scheduler/wrangler.jsonc) sur votre compte et donnez-lui le jeton (la deuxième commande le demande). Il lance `publish.yml` toutes les deux heures :

```bash
npx wrangler deploy -c scheduler/wrangler.jsonc
npx wrangler secret put GITHUB_TOKEN -c scheduler/wrangler.jsonc
```

Ses exécutions et ses erreurs se trouvent dans le tableau de bord Cloudflare, sur la page du Worker. Quand le jeton expire, relancez la deuxième commande avec un nouveau. Dans votre propre copie, modifiez d'abord `src/lib/repositoryUrl.ts`.

Si l'adresse n'est pas `whats-out-today.pages.dev`, ou quand le site aura son propre domaine, indiquez-la avec `gh variable set SITE_URL`, sans barre oblique à la fin. Les liens de partage et pour les moteurs de recherche en dépendent.

## Recherche et partage

- Chaque page a son titre, sa description et ses données de partage (Open Graph et X). WhatsApp, X et les autres affichent [`public/share.png`](public/share.png), 1200 × 630.
- `robots.txt`, `sitemap.xml`, le manifeste web et les icônes sont créés pendant le build.
- Les moteurs de recherche affichent la une et la page des sponsors. Les pages d'article peuvent être partagées mais portent `noindex` : leur texte appartient aux éditeurs, et elles disparaissent au bout d'une semaine.

## Sécurité

- **Textes des flux :** le HTML est retiré et React écrit le reste comme du texte simple. Seuls les liens `http` et `https` sont acceptés.
- **Politique de contenu :** [`scripts/protectPages.ts`](scripts/protectPages.ts) donne à chaque page une Content-Security-Policy avec les empreintes de ses propres scripts. Le navigateur bloque tous les autres, si bien que le cross-site scripting (XSS) n'a rien à exécuter. Un script extérieur, celui d'une régie publicitaire par exemple, doit être ajouté dans [`createContentPolicy.ts`](src/lib/createContentPolicy.ts).
- **En-têtes :** [`public/_headers`](public/_headers) impose HTTPS, interdit l'affichage du site dans d'autres sites et désactive la caméra, le micro et la position.
- **Formulaire des sponsors :** n'accepte que les messages envoyés depuis le site, jusqu'à une taille fixe, et contient un champ piège pour les robots.
- Pour voir le site construit avec ses politiques et ses en-têtes, lancez `npm run build`, puis `npm run preview`.

## Technologies

Tout est en TypeScript, y compris les fichiers de configuration ; le dépôt ne contient aucun fichier JavaScript. Nous utilisons toujours les dernières versions stables.

| Paquet | Version (30 décembre 2026) |
| --- | --- |
| React, React DOM | 19.3.1 |
| Next.js (App Router) | 16.5.3 |
| Tailwind CSS | 4.3.5 |
| TypeScript | 6.0.3 |
| ESLint | 10.17.0 |

**Configuration :** `eslint.config.ts` est chargé avec `jiti`. Tailwind CSS passe par `@tailwindcss/turbopack`, réglé dans `next.config.ts` ; il n'y a donc pas de configuration PostCSS.

**Scripts d'installation :** npm 12 les bloque et affiche un avertissement. `esbuild` et `fsevents` fonctionnent sans les leurs ; `allowScripts`, dans `package.json`, désactive donc les deux.

**Pourquoi pas TypeScript 7 :** la version 7.1.2 est sortie, mais `typescript-eslint`, qui fait respecter l'interdiction de `any`, ne prend en charge que les versions inférieures à 6.1. Nous passerons à la version 7 dès que ce sera possible.

**ESLint :** la version 9 n'est plus maintenue et affiche un avertissement à l'installation ; nous utilisons donc la 10. Trois plugins dont dépend Next.js n'ont pas encore déclaré la prise en charge d'ESLint 10. En attendant, `package.json` a besoin de :

```json
"overrides": {
  "eslint-plugin-import": { "eslint": "$eslint" },
  "eslint-plugin-jsx-a11y": { "eslint": "$eslint" },
  "eslint-plugin-react": { "eslint": "$eslint" }
}
```

## Règles de code

### 1. Pas de `any`

- Pas de `any` explicite, ni `as any`, ni `any[]`.
- Un `any` venu de l'extérieur ne doit pas se propager non plus : recevez les résultats comme ceux de `JSON.parse` en `unknown`, puis validez-les et affinez leur type.
- Ne contournez pas la règle avec `eslint-disable`, `@ts-ignore`, `@ts-expect-error` ou `@ts-nocheck`.

### 2. Les avertissements sont des erreurs

- TypeScript fonctionne en mode `strict`.
- ESLint est lancé avec `--max-warnings 0` ; un seul avertissement fait échouer la vérification.
- `npm install` se termine aussi sans avertissement ; aucun paquet obsolète.
- Rien n'est fusionné avec un avertissement ou une erreur.

### 3. Une définition par fichier

- Chaque fichier définit un composant, un enum, un type, une fonction ou une constante.
- Le type des props d'un composant a son propre fichier.
- Le fichier porte le nom de sa définition : `Button.tsx`, `ButtonProps.ts`, `Color.ts`. Les noms imposés par Next.js (`layout.tsx`, `page.tsx`) font exception.

### 4. Les fichiers de layout n'utilisent que des composants

- Aucun composant n'est défini dans `layout.tsx` ou `page.tsx`. La seule définition est l'export par défaut exigé par Next.js.
- Ces fichiers importent des composants et les placent.
- `metadata` a son propre fichier et est réexporté.

### 5. Les composants ont leur propre fichier `.tsx`

- Chaque composant a son propre fichier sous `src/components/`.

### 6. Les valeurs de design viennent des enums

- Les couleurs, la typographie, les espacements, les arrondis et les écarts sont importés des enums de `src/enums/`.
- Les composants ne contiennent jamais de classes comme `bg-…`, `p-…`, `rounded-…` ou `gap-…`, ni couleurs hexadécimales, ni valeurs en pixels, ni `style`.
- La valeur d'un enum est le nom complet de la classe Tailwind. Tailwind analyse le texte source ; les noms assemblés, comme `` `gap-${n}` ``, ne fonctionnent donc pas.
- Les couleurs elles-mêmes sont définies dans le bloc `@theme` de `globals.css`.

### 7. Pas de `max-width`

- Les pages occupent toute la largeur de l'écran ; `max-w-*` et `container` ne sont pas utilisés. Sur les grands écrans, les colonnes gardent des lignes courtes.

## Structure des dossiers

```text
.github/        formulaires des issues et pull requests, contrôles automatiques et publication
src/
  app/          layout.tsx, page.tsx, globals.css
  components/   un composant par fichier .tsx
  data/         les flux et les sujets
  enums/        Color, Typography, Spacing, Radius, Gap et autres valeurs fixes
  hooks/        l'heure du lecteur et les sujets suivis
  lib/          lecture des flux et mise en page
  metadata/     titres et descriptions des pages
  types/        types des props et autres types
public/         image de partage, icônes, en-têtes de cache et de sécurité
scripts/        écrit le fichier d'édition et les politiques de contenu
functions/      reçoit le formulaire des sponsors sur Cloudflare Pages
scheduler/      le Worker Cloudflare qui lance la publication toutes les deux heures
tests/          tests unitaires et leurs exemples de flux
wiki/           les pages du wiki
```

## Exemple

Un court exemple des règles, et non les fichiers du site :

`src/enums/Color.ts`

```ts
export enum Color {
  Accent = "bg-accent",
  OnAccent = "text-on-accent",
}
```

`src/types/ButtonProps.ts`

```ts
export type ButtonProps = {
  readonly label: string;
};
```

`src/components/button/Button.tsx`

```tsx
import { Color } from "@/enums/Color";
import { Radius } from "@/enums/Radius";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { ButtonProps } from "@/types/ButtonProps";

export function Button({ label }: ButtonProps) {
  return (
    <button
      type="button"
      className={`${Color.Accent} ${Color.OnAccent} ${Typography.Label} ${Radius.Medium} ${Spacing.Medium}`}
    >
      {label}
    </button>
  );
}
```

`src/app/page.tsx`

```tsx
import { Button } from "@/components/button/Button";

export default function Page() {
  return <Button label="Today" />;
}
```

`src/app/layout.tsx`

```tsx
import "./globals.css";

import type { RootLayoutProps } from "@/types/RootLayoutProps";

export { rootMetadata as metadata } from "@/metadata/rootMetadata";

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

## Comment les règles sont vérifiées

`npm run check` lance tout ceci :

| Règle | Vérification |
| --- | --- |
| TypeScript uniquement | ESLint `no-restricted-syntax` : tout fichier `.js`, `.jsx`, `.mjs` ou `.cjs` est une erreur |
| Pas de `any` | `typescript-eslint` `strictTypeChecked` (`no-explicit-any` et `no-unsafe-*`), `noInlineConfig` |
| Les avertissements sont des erreurs | `eslint --max-warnings 0`, `tsc --noEmit` et `next build` |
| Une définition par fichier, pas de composant dans les layouts | ESLint `no-restricted-syntax` |
| Valeurs de design issues des enums | ESLint `no-restricted-syntax` (classes de design dans `className`, et `style`) |
| Pas de `max-width` | ESLint `no-restricted-syntax` |
| Noms de fichiers et dossiers | Revue de code |

## Contribuer

Les sources, les corrections et les idées sont les bienvenues. [CONTRIBUTING.md](CONTRIBUTING.md) explique comment faire, et le [code de conduite](CODE_OF_CONDUCT.md) s'applique partout dans le projet. Signalez les problèmes de sécurité en privé, comme l'indique [SECURITY.md](SECURITY.md).

## Licence

Le code est sous [licence MIT](LICENSE). Les titres, les résumés et les images des flux appartiennent à leurs éditeurs ; la licence ne les couvre pas.
