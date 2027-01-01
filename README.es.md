<img src="logo.svg" alt="Cuatro puntos de impresión: cian, magenta, amarillo y negro" width="200">

# What's Out Today

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · **Español**

Todo lo que ha salido hoy y esta semana, en un solo lugar. El sitio reúne fuentes RSS y las compone como un periódico, para que veas las novedades sin visitar cada fuente.

> **Estado:** publicado en [whats-out-today.pages.dev](https://whats-out-today.pages.dev). Cada dos horas sale una edición nueva.

> Esto es una traducción. Si hay diferencias, vale el [README en inglés](README.md).

## Qué hace

- Muestra lo que ha salido **hoy** y **esta semana**, reunido de fuentes RSS.
- Abarca dos grupos. **Novedades (Just out):** cine, televisión, juegos, música, libros y software. **Noticias (In the news):** mundo, IA, tecnología, ciencia, economía, deportes y cultura.
- Abre cada noticia en su propia página, con los primeros párrafos cuando el medio lo permite, y un enlace a la noticia completa en el sitio original.
- Te permite seguir los temas que te interesan, desde un panel que se abre en el lateral de la página.
- Tiene un tema claro y uno oscuro. Sigue el de tu sistema hasta que elijas uno; el tema nuevo se extiende entonces en círculo desde el botón (View Transitions API).
- Parece un periódico. El logotipo son los cuatro puntos de tinta de la impresión en color: cian, magenta, amarillo y negro.

## Decisiones

| Tema | Decisión | Por qué |
| --- | --- | --- |
| Cuentas | Ninguna en la primera versión. Los temas que sigues se guardan en el navegador. | Sin inicio de sesión, sin base de datos, y tus elecciones se quedan en tu dispositivo. |
| Alojamiento | Cloudflare Pages, como sitio estático | Gratis para un sitio de este tamaño, y más adelante se puede añadir código de servidor. |
| Actualizaciones | El sitio se vuelve a compilar de forma programada, al principio cada dos horas | Un pequeño Worker de Cloudflare inicia cada una, porque la programación de GitHub se salta ejecuciones. Unas 360 compilaciones al mes en GitHub Actions, dentro de los minutos gratuitos. |

## Ejecutarlo

Necesitas Node.js 22.18 o posterior.

```bash
npm install
npm run dev
```

`npm run dev` y `npm run build` leen primero todas las fuentes y las guardan en `.edition/edition.json`; todas las páginas se crean a partir de ese único archivo. Después, `npm run build` escribe el sitio estático en `out/`. Si una fuente no responde, queda anotado en el registro; la compilación solo falla cuando no hay ninguna noticia. `npm run check` comprueba los tipos y las reglas de lint, y ejecuta las pruebas y la compilación.

### Caché

- La última respuesta válida de cada fuente se guarda en `.edition/feeds/`. Durante 15 minutos se usa sin volver a consultar la fuente.
- Después, a la fuente solo se le pide lo que ha cambiado (`ETag` y `Last-Modified`).
- Si una fuente no responde, se usa su última copia. Una fuente que aún no tiene copia se deja fuera.
- Para leerlo todo de nuevo, borra `.edition/feeds/`.
- En Cloudflare Pages, [`public/_headers`](public/_headers) permite que los navegadores guarden scripts, estilos y tipografías durante un año; sus nombres cambian cuando cambia su contenido.

## Añadir una fuente

Añade la fuente a [`src/data/feeds.ts`](src/data/feeds.ts) y asígnale un tema. `site` es la página a la que enlaza el pie de página. Dentro de un tema, la primera fuente va delante, y las columnas toman por turnos una noticia de cada fuente. Pon `hasSummary` en `false` cuando no merezca la pena mostrar las descripciones de la fuente, o cuando las condiciones del medio no lo permitan; entonces solo aparecen titulares y enlaces. En una fuente que mezcla secciones, `section` conserva solo las direcciones que contienen ese texto. `leaveOut` descarta una serie cuyos títulos empiezan así. Indica `license` en una fuente con licencia abierta, como Creative Commons; la página de la noticia nombra entonces al autor y la licencia.

Cuando dos fuentes dan la misma dirección, la noticia se queda con la que aparece primero.

El sitio nunca copia un artículo entero: la página de una noticia muestra los primeros párrafos que envía la propia fuente. Cuando una fuente envía textos largos, se muestra como máximo la mitad, hasta 1.500 caracteres. Muchas fuentes envían solo una o dos frases. Las páginas duran lo mismo que la noticia en el periódico, alrededor de una semana.

## Anuncios y patrocinadores

Hay tres espacios para anuncios: debajo de las noticias principales, entre los dos grupos de la portada y debajo de cada noticia. Un espacio vacío invita a los patrocinadores o queda oculto.

- **Publicar un anuncio:** añádelo a [`src/data/ads.ts`](src/data/ads.ts). Se muestra como texto, marcado como publicidad, y su enlace recibe parámetros UTM para que el patrocinador vea las visitas. Los enlaces a las fuentes de noticias no los llevan.
- **Formulario de patrocinio:** `/sponsor` envía a [`functions/api/sponsor.ts`](functions/api/sponsor.ts), una Cloudflare Pages Function. Guarda los mensajes durante un año en un espacio KV vinculado como `SPONSOR_REQUESTS`. `npm run dev` no ejecuta funciones, así que allí el formulario avisa de que no pudo enviar. Para probarlo, ejecuta `npm run build` y después `npm run preview`.
- **Redes de anuncios:** sus scripts suelen instalar cookies. Antes de añadir uno, pide el consentimiento de los lectores y cambia el pie de página, que dice que no hay rastreo.
- **Fuentes:** algunos editores permiten sus fuentes solo para uso no comercial. Revisa las condiciones de cada una antes de que el sitio lleve anuncios.

## Publicar

[`publish.yml`](.github/workflows/publish.yml) compila el sitio en GitHub Actions y lo sube a Cloudflare Pages: cada dos horas y después de cada push a `main`. No hace nada hasta que se completen estos pasos, una sola vez:

1. Crea el proyecto y el lugar para los mensajes de patrocinadores:

```bash
npx wrangler login
npx wrangler pages project create whats-out-today --production-branch main
npx wrangler kv namespace create SPONSOR_REQUESTS
```

2. En el panel de Cloudflare, abre el proyecto de Pages, después su configuración, y vincula el espacio KV como `SPONSOR_REQUESTS`.
3. Crea un token de API con un solo permiso: Account, Cloudflare Pages, Edit.
4. Da a GitHub el ID de la cuenta y el token (cada comando pide el valor) y publica:

```bash
gh variable set CLOUDFLARE_ACCOUNT_ID
gh secret set CLOUDFLARE_API_TOKEN
gh workflow run publish.yml
```

5. Pon en marcha el reloj. Crea un token de GitHub de permisos detallados (fine-grained) solo para este repositorio, con un único permiso: Actions, Read and write. Después sube a tu cuenta el Worker de [`scheduler/`](scheduler/wrangler.jsonc) y dale el token (el segundo comando lo pide). Él inicia `publish.yml` cada dos horas:

```bash
npx wrangler deploy -c scheduler/wrangler.jsonc
npx wrangler secret put GITHUB_TOKEN -c scheduler/wrangler.jsonc
```

Sus ejecuciones y errores están en el panel de Cloudflare, en la página del Worker. Cuando caduque el token, repite el segundo comando con uno nuevo. En tu propia copia, cambia antes `src/lib/repositoryUrl.ts`.

Si la dirección no es `whats-out-today.pages.dev`, o cuando el sitio tenga su propio dominio, indícala con `gh variable set SITE_URL`, sin barra al final. De ella salen los enlaces para compartir y para los buscadores.

## Búsqueda y compartir

- Cada página tiene su título, su descripción y sus datos para compartir (Open Graph y X). WhatsApp, X y otros muestran [`public/share.png`](public/share.png), 1200 × 630.
- `robots.txt`, `sitemap.xml`, el manifiesto web y los iconos se crean al compilar.
- Los buscadores muestran la portada y la página de patrocinio. Las páginas de noticias se pueden compartir, pero llevan `noindex`: su texto es de los medios y desaparecen al cabo de una semana.

## Seguridad

- **Textos de las fuentes:** se quita el HTML y React escribe el resto como texto simple. Solo se aceptan enlaces `http` y `https`.
- **Política de contenido:** [`scripts/protectPages.ts`](scripts/protectPages.ts) da a cada página una Content-Security-Policy con los hashes de sus propios scripts. El navegador bloquea cualquier otro, así que el cross-site scripting (XSS) no tiene nada que ejecutar. Un script externo, por ejemplo el de una red publicitaria, debe añadirse en [`createContentPolicy.ts`](src/lib/createContentPolicy.ts).
- **Cabeceras:** [`public/_headers`](public/_headers) obliga a usar HTTPS, prohíbe mostrar el sitio dentro de otros y desactiva la cámara, el micrófono y la ubicación.
- **Formulario de patrocinio:** solo acepta mensajes enviados desde el propio sitio, hasta un tamaño fijo, y tiene un campo trampa para bots.
- Para ver el sitio compilado con sus políticas y cabeceras, ejecuta `npm run build` y después `npm run preview`.

## Tecnologías

Todo es TypeScript, incluidos los archivos de configuración; el repositorio no tiene ningún archivo JavaScript. Usamos siempre las últimas versiones estables.

| Paquete | Versión (30 de diciembre de 2026) |
| --- | --- |
| React, React DOM | 19.3.1 |
| Next.js (App Router) | 16.5.3 |
| Tailwind CSS | 4.3.5 |
| TypeScript | 6.0.3 |
| ESLint | 10.17.0 |

**Configuración:** `eslint.config.ts` se carga con `jiti`. Tailwind CSS funciona con `@tailwindcss/turbopack`, configurado en `next.config.ts`, así que no hay configuración de PostCSS.

**Scripts de instalación:** npm 12 los bloquea y muestra un aviso. `esbuild` y `fsevents` funcionan sin los suyos, así que `allowScripts`, en `package.json`, desactiva ambos.

**Por qué no TypeScript 7:** ya salió la 7.1.2, pero `typescript-eslint`, que hace cumplir la prohibición de `any`, solo admite versiones inferiores a la 6.1. Actualizaremos en cuanto la admita.

**ESLint:** la versión 9 ya no tiene soporte y muestra un aviso al instalarla, por eso usamos la 10. Tres plugins de los que depende Next.js aún no han declarado compatibilidad con ESLint 10. Hasta que lo hagan, `package.json` necesita:

```json
"overrides": {
  "eslint-plugin-import": { "eslint": "$eslint" },
  "eslint-plugin-jsx-a11y": { "eslint": "$eslint" },
  "eslint-plugin-react": { "eslint": "$eslint" }
}
```

## Reglas de código

### 1. Nada de `any`

- Nada de `any` explícito, `as any` ni `any[]`.
- Un `any` que venga de fuera tampoco debe extenderse: recibe resultados como los de `JSON.parse` como `unknown`, y después valídalos y acota su tipo.
- No esquives la regla con `eslint-disable`, `@ts-ignore`, `@ts-expect-error` ni `@ts-nocheck`.

### 2. Los avisos son errores

- TypeScript funciona en modo `strict`.
- ESLint se ejecuta con `--max-warnings 0`; un solo aviso hace fallar la comprobación.
- `npm install` también termina sin avisos; no hay paquetes obsoletos.
- No se fusiona nada que tenga un aviso o un error.

### 3. Una definición por archivo

- Cada archivo define un componente, un enum, un tipo, una función o una constante.
- El tipo de las props de un componente tiene su propio archivo.
- El archivo se llama como su definición: `Button.tsx`, `ButtonProps.ts`, `Color.ts`. Los nombres que fija Next.js (`layout.tsx`, `page.tsx`) son la excepción.

### 4. Los archivos de layout solo usan componentes

- En `layout.tsx` y `page.tsx` no se define ningún componente. La única definición es la exportación por defecto que exige Next.js.
- Estos archivos importan componentes y los colocan.
- `metadata` tiene su propio archivo y se reexporta.

### 5. Los componentes tienen su propio archivo `.tsx`

- Cada componente tiene su propio archivo en `src/components/`.

### 6. Los valores de diseño vienen de enums

- Los colores, la tipografía, los espaciados, los redondeos y las separaciones se importan de los enums de `src/enums/`.
- Los componentes nunca contienen clases como `bg-…`, `p-…`, `rounded-…` o `gap-…`, ni colores hexadecimales, ni valores en píxeles, ni `style`.
- El valor de un enum es el nombre completo de la clase de Tailwind. Tailwind analiza el texto del código, así que los nombres formados por partes, como `` `gap-${n}` ``, no funcionan.
- Los colores en sí se definen en el bloque `@theme` de `globals.css`.

### 7. Nada de `max-width`

- Las páginas ocupan todo el ancho de la pantalla; no se usan `max-w-*` ni `container`. En pantallas anchas, las columnas mantienen cortas las líneas.

## Estructura de carpetas

```text
.github/        formularios de issues y pull requests, comprobaciones automáticas y publicación
src/
  app/          layout.tsx, page.tsx, globals.css
  components/   un componente por archivo .tsx
  data/         las fuentes y los temas
  enums/        Color, Typography, Spacing, Radius, Gap y otros valores fijos
  hooks/        la hora del lector y los temas que sigue
  lib/          lectura de las fuentes y composición de la página
  metadata/     títulos y descripciones de las páginas
  types/        tipos de las props y otros tipos
public/         imagen para compartir, iconos, cabeceras de caché y de seguridad
scripts/        escribe el archivo de la edición y las políticas de contenido
functions/      recibe el formulario de patrocinio en Cloudflare Pages
scheduler/      el Worker de Cloudflare que inicia la publicación cada dos horas
tests/          pruebas unitarias y sus fuentes de ejemplo
wiki/           las páginas del wiki
```

## Ejemplo

Un ejemplo breve de las reglas, no los archivos del propio sitio:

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

## Cómo se comprueban las reglas

`npm run check` ejecuta todo esto:

| Regla | Comprobación |
| --- | --- |
| Solo TypeScript | ESLint `no-restricted-syntax`: cualquier archivo `.js`, `.jsx`, `.mjs` o `.cjs` es un error |
| Nada de `any` | `typescript-eslint` `strictTypeChecked` (`no-explicit-any` y `no-unsafe-*`), `noInlineConfig` |
| Los avisos son errores | `eslint --max-warnings 0`, `tsc --noEmit` y `next build` |
| Una definición por archivo, sin componentes en los layouts | ESLint `no-restricted-syntax` |
| Valores de diseño desde enums | ESLint `no-restricted-syntax` (clases de diseño en `className`, y `style`) |
| Nada de `max-width` | ESLint `no-restricted-syntax` |
| Nombres de archivos y carpetas | Revisión de código |

## Contribuir

Las fuentes, las correcciones y las ideas son bienvenidas. [CONTRIBUTING.md](CONTRIBUTING.md) explica cómo hacerlo, y el [código de conducta](CODE_OF_CONDUCT.md) se aplica en todo el proyecto. Informa de los problemas de seguridad en privado, como indica [SECURITY.md](SECURITY.md).

## Licencia

El código está bajo la [licencia MIT](LICENSE). Los titulares, los resúmenes y las imágenes de las fuentes pertenecen a sus medios; la licencia no los cubre.
