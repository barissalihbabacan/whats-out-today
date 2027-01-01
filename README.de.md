<img src="logo.svg" alt="Vier Druckpunkte: Cyan, Magenta, Gelb und Schwarz" width="200">

# What's Out Today

[English](README.md) · [Türkçe](README.tr.md) · **Deutsch** · [Français](README.fr.md) · [Español](README.es.md)

Alles, was heute und in dieser Woche erschienen ist, an einem Ort. Die Website sammelt RSS-Feeds und setzt sie wie eine Zeitung, damit du siehst, was neu ist, ohne jede Quelle einzeln zu besuchen.

> **Status:** veröffentlicht unter [whats-out-today.pages.dev](https://whats-out-today.pages.dev). Alle zwei Stunden erscheint eine neue Ausgabe.

> Dies ist eine Übersetzung. Bei Abweichungen gilt das [englische README](README.md).

## Was die Website kann

- Zeigt, was **heute** und **in dieser Woche** erschienen ist, gesammelt aus RSS-Feeds.
- Umfasst zwei Gruppen. **Neu erschienen (Just out):** Film, TV, Spiele, Musik, Bücher und Software. **Nachrichten (In the news):** Welt, KI, Technik, Wissenschaft, Wirtschaft, Sport und Kultur.
- Öffnet jeden Beitrag auf einer eigenen Seite, mit den ersten Absätzen, wo der Verlag es erlaubt, und einem Link zum vollständigen Beitrag bei der Quelle.
- Lässt dich Themen folgen, die dich interessieren, über ein Menü, das sich an der Seite öffnet.
- Hat ein helles und ein dunkles Design. Bis du eines wählst, folgt es deinem System; das neue Design breitet sich dann vom Knopf aus als Kreis aus (View Transitions API).
- Sieht aus wie eine Zeitung. Das Logo besteht aus den vier Farbpunkten des Farbdrucks: Cyan, Magenta, Gelb und Schwarz.

## Entscheidungen

| Thema | Entscheidung | Warum |
| --- | --- | --- |
| Konten | In der ersten Version keine. Die Themen, denen du folgst, bleiben im Browser. | Keine Anmeldung, keine Datenbank, und deine Auswahl bleibt auf deinem Gerät. |
| Hosting | Cloudflare Pages, als statische Website | Kostenlos für eine Website dieser Größe, und Servercode lässt sich später ergänzen. |
| Aktualisierung | Die Website wird nach Zeitplan neu gebaut, zu Beginn alle zwei Stunden | Ein kleiner Cloudflare Worker startet jeden Build, weil GitHubs eigener Zeitplan Läufe auslässt. Etwa 360 Builds im Monat auf GitHub Actions, innerhalb der kostenlosen Minuten. |

## Starten

Du brauchst Node.js 22.18 oder neuer.

```bash
npm install
npm run dev
```

`npm run dev` und `npm run build` lesen zuerst alle Feeds in `.edition/edition.json` ein; alle Seiten entstehen aus dieser einen Datei. `npm run build` schreibt danach die statische Website nach `out/`. Ein Feed, der nicht erreichbar ist, wird protokolliert; der Build bricht nur ab, wenn es gar keinen Beitrag gibt. `npm run check` prüft die Typen und die Lint-Regeln und führt die Tests und den Build aus.

### Cache

- Die letzte gültige Antwort jedes Feeds liegt in `.edition/feeds/`. 15 Minuten lang wird sie verwendet, ohne den Feed erneut abzufragen.
- Danach wird der Feed nur nach Änderungen gefragt (`ETag` und `Last-Modified`).
- Ist ein Feed nicht erreichbar, wird seine letzte Kopie verwendet. Ein Feed ohne Kopie wird ausgelassen.
- Um alles neu einzulesen, lösche `.edition/feeds/`.
- Auf Cloudflare Pages erlaubt [`public/_headers`](public/_headers) den Browsern, Skripte, Stile und Schriften ein Jahr lang zu behalten; ihre Namen ändern sich mit dem Inhalt.

## Eine Quelle hinzufügen

Trage den Feed in [`src/data/feeds.ts`](src/data/feeds.ts) ein und gib ihm ein Thema. `site` ist die Seite, auf die der Footer verlinkt. Innerhalb eines Themas steht die erste Quelle vorn, und die Spalten nehmen reihum je einen Beitrag aus jeder Quelle. Setze `hasSummary` auf `false`, wenn es sich nicht lohnt, die Beschreibungen des Feeds zu zeigen, oder wenn die Bedingungen des Verlags es nicht erlauben; dann erscheinen nur Überschriften und Links. Bei einem Feed, der mehrere Rubriken mischt, behält `section` nur die Adressen, die diesen Text enthalten. `leaveOut` lässt eine Reihe weg, deren Titel damit beginnen. Setze `license` bei einer Quelle unter einer offenen Lizenz wie Creative Commons; die Beitragsseite nennt dann Autor und Lizenz.

Führen zwei Feeds dieselbe Adresse, bleibt der Beitrag bei dem Feed, der zuerst kommt.

Die Website kopiert nie einen ganzen Artikel: Eine Beitragsseite zeigt die ersten Absätze, die der Feed selbst sendet. Sendet ein Feed lange Texte, wird höchstens die Hälfte gezeigt, bis zu 1.500 Zeichen. Viele Feeds senden nur ein oder zwei Sätze. Beitragsseiten bleiben so lange, wie der Beitrag in der Zeitung steht, etwa eine Woche.

## Werbung und Sponsoren

Es gibt drei Plätze für Werbung: unter den wichtigsten Beiträgen, zwischen den beiden Gruppen auf der Titelseite und unter jedem Beitrag. Ein leerer Platz lädt Sponsoren ein oder bleibt verborgen.

- **Anzeige schalten:** Trage sie in [`src/data/ads.ts`](src/data/ads.ts) ein. Sie erscheint als Text, ist als Anzeige gekennzeichnet, und ihr Link erhält UTM-Parameter, damit der Sponsor die Besuche sieht. Links zu Nachrichtenquellen erhalten keine.
- **Sponsorenformular:** `/sponsor` sendet an [`functions/api/sponsor.ts`](functions/api/sponsor.ts), eine Cloudflare Pages Function. Sie bewahrt Nachrichten ein Jahr lang in einem KV-Namespace auf, der als `SPONSOR_REQUESTS` eingebunden ist. Unter `npm run dev` laufen keine Functions, deshalb meldet das Formular dort, dass es nicht senden konnte. Zum Ausprobieren: `npm run build`, dann `npm run preview`.
- **Werbenetzwerke:** Ihre Skripte setzen meist Cookies. Hole vor dem Einbau die Einwilligung der Leser ein und ändere den Footer, der sagt, dass es kein Tracking gibt.
- **Quellen:** Manche Verlage erlauben ihre Feeds nur für nicht kommerzielle Zwecke. Prüfe die Bedingungen jeder Quelle, bevor die Website Werbung zeigt.

## Veröffentlichen

[`publish.yml`](.github/workflows/publish.yml) baut die Website auf GitHub Actions und lädt sie zu Cloudflare Pages hoch: alle zwei Stunden und nach jedem Push auf `main`. Bis diese Schritte einmal erledigt sind, passiert nichts:

1. Lege das Projekt und den Speicher für Sponsorennachrichten an:

```bash
npx wrangler login
npx wrangler pages project create whats-out-today --production-branch main
npx wrangler kv namespace create SPONSOR_REQUESTS
```

2. Öffne im Cloudflare-Dashboard das Pages-Projekt und seine Einstellungen und binde den KV-Namespace als `SPONSOR_REQUESTS` ein.
3. Erstelle ein API-Token mit einer einzigen Berechtigung: Account, Cloudflare Pages, Edit.
4. Gib GitHub die Konto-ID und das Token (jeder Befehl fragt nach dem Wert) und veröffentliche dann:

```bash
gh variable set CLOUDFLARE_ACCOUNT_ID
gh secret set CLOUDFLARE_API_TOKEN
gh workflow run publish.yml
```

5. Starte die Uhr. Erstelle ein fein abgestuftes GitHub-Token (fine-grained) nur für dieses Repository, mit einer einzigen Berechtigung: Actions, Read and write. Lade dann den Worker aus [`scheduler/`](scheduler/wrangler.jsonc) in dein Konto und gib ihm das Token (der zweite Befehl fragt danach). Er startet `publish.yml` alle zwei Stunden:

```bash
npx wrangler deploy -c scheduler/wrangler.jsonc
npx wrangler secret put GITHUB_TOKEN -c scheduler/wrangler.jsonc
```

Seine Läufe und Fehler stehen im Cloudflare-Dashboard auf der Seite des Workers. Wenn das Token abläuft, führe den zweiten Befehl mit einem neuen erneut aus. Ändere in deiner eigenen Kopie zuerst `src/lib/repositoryUrl.ts`.

Lautet die Adresse nicht `whats-out-today.pages.dev` oder bekommt die Website eine eigene Domain, setze sie mit `gh variable set SITE_URL`, ohne Schrägstrich am Ende. Die Links zum Teilen und für Suchmaschinen entstehen daraus.

## Suche und Teilen

- Jede Seite hat einen eigenen Titel, eine Beschreibung und Daten zum Teilen (Open Graph und X). WhatsApp, X und andere zeigen [`public/share.png`](public/share.png), 1200 × 630.
- `robots.txt`, `sitemap.xml`, das Web-Manifest und die Icons entstehen beim Build.
- Suchmaschinen listen die Titelseite und die Sponsorenseite. Beitragsseiten lassen sich teilen, sind aber mit `noindex` markiert: Ihr Text gehört den Verlagen, und nach einer Woche sind sie weg.

## Sicherheit

- **Texte aus Feeds:** HTML wird entfernt, und React schreibt den Rest als reinen Text. Nur Links mit `http` und `https` werden akzeptiert.
- **Inhaltsrichtlinie:** [`scripts/protectPages.ts`](scripts/protectPages.ts) gibt jeder Seite eine Content-Security-Policy mit den Hashes ihrer eigenen Skripte. Der Browser blockiert jedes andere Skript, sodass Cross-Site-Scripting (XSS) nichts ausführen kann. Ein Skript von außen, etwa das eines Werbenetzwerks, muss in [`createContentPolicy.ts`](src/lib/createContentPolicy.ts) ergänzt werden.
- **Header:** [`public/_headers`](public/_headers) erzwingt HTTPS, verbietet die Anzeige innerhalb anderer Websites und schaltet Kamera, Mikrofon und Standort ab.
- **Sponsorenformular:** nimmt nur Nachrichten an, die von der Website selbst kommen, bis zu einer festen Größe, und hat ein Fallenfeld für Bots.
- Um die gebaute Website mit Richtlinien und Headern zu sehen, führe `npm run build` und dann `npm run preview` aus.

## Technik

Alles ist TypeScript, auch die Konfigurationsdateien; das Repository enthält keine JavaScript-Datei. Wir verwenden immer die neuesten stabilen Versionen.

| Paket | Version (30. Dezember 2026) |
| --- | --- |
| React, React DOM | 19.3.1 |
| Next.js (App Router) | 16.5.3 |
| Tailwind CSS | 4.3.5 |
| TypeScript | 6.0.3 |
| ESLint | 10.17.0 |

**Konfiguration:** `eslint.config.ts` wird mit `jiti` geladen. Tailwind CSS läuft über `@tailwindcss/turbopack`, eingestellt in `next.config.ts`; eine PostCSS-Konfiguration gibt es deshalb nicht.

**Installationsskripte:** npm 12 blockiert sie und warnt. `esbuild` und `fsevents` funktionieren auch ohne ihre Skripte, deshalb schaltet `allowScripts` in `package.json` beide ab.

**Warum nicht TypeScript 7:** 7.1.2 ist erschienen, aber `typescript-eslint`, das das `any`-Verbot durchsetzt, unterstützt nur Versionen unter 6.1. Sobald sich das ändert, steigen wir um.

**ESLint:** Version 9 wird nicht mehr unterstützt und warnt bei der Installation, deshalb verwenden wir 10. Drei Plugins, auf die Next.js aufbaut, haben die Unterstützung für ESLint 10 noch nicht angegeben. Bis dahin braucht `package.json`:

```json
"overrides": {
  "eslint-plugin-import": { "eslint": "$eslint" },
  "eslint-plugin-jsx-a11y": { "eslint": "$eslint" },
  "eslint-plugin-react": { "eslint": "$eslint" }
}
```

## Code-Regeln

### 1. Kein `any`

- Kein ausdrückliches `any`, `as any` oder `any[]`.
- Auch ein `any` von außen darf sich nicht ausbreiten: Nimm Ergebnisse wie die von `JSON.parse` als `unknown` entgegen, prüfe sie und grenze sie dann ein.
- Umgehe die Regel nicht mit `eslint-disable`, `@ts-ignore`, `@ts-expect-error` oder `@ts-nocheck`.

### 2. Warnungen sind Fehler

- TypeScript läuft im Modus `strict`.
- ESLint läuft mit `--max-warnings 0`; eine einzige Warnung lässt die Prüfung scheitern.
- Auch `npm install` endet ohne Warnungen; keine veralteten Pakete.
- Nichts mit einer Warnung oder einem Fehler wird gemergt.

### 3. Eine Definition pro Datei

- Jede Datei definiert eine Komponente, ein Enum, einen Typ, eine Funktion oder eine Konstante.
- Der Props-Typ einer Komponente liegt in einer eigenen Datei.
- Die Datei heißt wie ihre Definition: `Button.tsx`, `ButtonProps.ts`, `Color.ts`. Ausgenommen sind Namen, die Next.js vorgibt (`layout.tsx`, `page.tsx`).

### 4. Layout-Dateien verwenden nur Komponenten

- In `layout.tsx` oder `page.tsx` wird keine Komponente definiert. Die einzige Definition ist der Default-Export, den Next.js verlangt.
- Diese Dateien importieren Komponenten und ordnen sie an.
- `metadata` liegt in einer eigenen Datei und wird re-exportiert.

### 5. Komponenten liegen in eigenen `.tsx`-Dateien

- Jede Komponente hat ihre eigene Datei unter `src/components/`.

### 6. Designwerte kommen aus Enums

- Farben, Typografie, Abstände, Rundungen und Zwischenräume werden aus den Enums in `src/enums/` importiert.
- Komponenten enthalten nie Klassen wie `bg-…`, `p-…`, `rounded-…` oder `gap-…`, keine Hex-Farben, keine Pixelwerte und kein `style`.
- Ein Enum-Wert ist der vollständige Tailwind-Klassenname. Tailwind durchsucht den Quelltext, deshalb funktionieren zusammengesetzte Namen wie `` `gap-${n}` `` nicht.
- Die eigentlichen Farben stehen im `@theme`-Block von `globals.css`.

### 7. Kein `max-width`

- Seiten füllen die ganze Bildschirmbreite; `max-w-*` und `container` werden nicht verwendet. Auf breiten Bildschirmen halten Spalten die Zeilen kurz.

## Ordnerstruktur

```text
.github/        Formulare für Issues und Pull Requests, automatische Prüfung und Veröffentlichung
src/
  app/          layout.tsx, page.tsx, globals.css
  components/   eine Komponente pro .tsx-Datei
  data/         die Feeds und die Themen
  enums/        Color, Typography, Spacing, Radius, Gap und andere feste Werte
  hooks/        die Uhrzeit der Leser und die Themen, denen sie folgen
  lib/          Feeds lesen und die Seite setzen
  metadata/     Seitentitel und Beschreibungen
  types/        Props-Typen und andere Typen
public/         Vorschaubild, Icons, Cache- und Sicherheits-Header
scripts/        schreibt die Edition-Datei und die Inhaltsrichtlinien
functions/      nimmt das Sponsorenformular auf Cloudflare Pages entgegen
scheduler/      der Cloudflare Worker, der alle zwei Stunden die Veröffentlichung startet
tests/          Unit-Tests und ihre Beispiel-Feeds
wiki/           die Seiten des Wikis
```

## Beispiel

Ein kurzes Beispiel für die Regeln, nicht die Dateien der Website selbst:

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

## Wie die Regeln geprüft werden

`npm run check` führt all das aus:

| Regel | Prüfung |
| --- | --- |
| Nur TypeScript | ESLint `no-restricted-syntax`: Jede `.js`-, `.jsx`-, `.mjs`- oder `.cjs`-Datei ist ein Fehler |
| Kein `any` | `typescript-eslint` `strictTypeChecked` (`no-explicit-any` und `no-unsafe-*`), `noInlineConfig` |
| Warnungen sind Fehler | `eslint --max-warnings 0`, `tsc --noEmit` und `next build` |
| Eine Definition pro Datei, keine Komponenten in Layouts | ESLint `no-restricted-syntax` |
| Designwerte aus Enums | ESLint `no-restricted-syntax` (Designklassen in `className` und `style`) |
| Kein `max-width` | ESLint `no-restricted-syntax` |
| Dateinamen und Ordner | Code-Review |

## Mitmachen

Quellen, Korrekturen und Ideen sind willkommen. [CONTRIBUTING.md](CONTRIBUTING.md) erklärt, wie es geht, und der [Verhaltenskodex](CODE_OF_CONDUCT.md) gilt überall im Projekt. Melde Sicherheitsprobleme vertraulich, wie in [SECURITY.md](SECURITY.md) beschrieben.

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE). Überschriften, Zusammenfassungen und Bilder in den Feeds gehören den Verlagen; die Lizenz gilt nicht für sie.
