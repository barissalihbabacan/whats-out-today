<img src="logo.svg" alt="Dört baskı noktası: camgöbeği, macenta, sarı ve siyah" width="200">

# What's Out Today

[English](README.md) · **Türkçe** · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md)

Bugün ve bu hafta çıkan her şey tek bir yerde. Site, RSS kaynaklarını toplar ve bir gazete gibi dizer; böylece her kaynağı tek tek gezmeden yeni ne olduğunu görürsün.

> **Durum:** [whats-out-today.pages.dev](https://whats-out-today.pages.dev) adresinde yayında. İki saatte bir yeni sayı çıkar.

> Bu bir çeviridir. İki metin ayrışırsa [İngilizce README](README.md) geçerlidir.

## Ne yapar

- RSS kaynaklarından **bugün** ve **bu hafta** çıkanları toplayıp gösterir.
- İki grubu kapsar. **Yeni çıkanlar (Just out):** film, dizi ve TV, oyun, müzik, kitap ve yazılım. **Haberler (In the news):** dünya, yapay zeka, teknoloji, bilim, ekonomi, spor ve kültür.
- Her haberi kendi sayfasında açar: yayıncının izin verdiği yerde ilk paragraflar ve haberin tamamına giden bağlantı.
- Sayfanın yanından açılan menüyle, ilgilendiğin konuları takip etmeni sağlar.
- Açık ve koyu teması vardır. Sen seçene kadar sisteminin temasını izler; yeni tema, düğmeden bir daire şeklinde yayılır (View Transitions API).
- Gazete gibi görünür. Logo, renkli baskının dört mürekkep noktasıdır: camgöbeği, macenta, sarı ve siyah.

## Kararlar

| Konu | Karar | Neden |
| --- | --- | --- |
| Hesap | İlk sürümde yok. Takip edilen konular tarayıcıda saklanır. | Giriş yok, veritabanı yok ve seçimlerin kendi cihazında kalır. |
| Barındırma | Statik site olarak Cloudflare Pages | Bu boyutta bir site için ücretsiz, ileride sunucu kodu eklenebilir. |
| Güncelleme | Site belirli aralıklarla yeniden derlenir, başlangıçta iki saatte bir | Her derlemeyi küçük bir Cloudflare Worker başlatır, çünkü GitHub'ın kendi zamanlaması bazı çalışmaları atlar. GitHub Actions'ta ayda yaklaşık 360 derleme, ücretsiz dakikaların içinde. |

## Çalıştırma

Node.js 22.18 veya üzeri gerekir.

```bash
npm install
npm run dev
```

`npm run dev` ve `npm run build` önce bütün kaynakları okuyup `.edition/edition.json` dosyasına yazar; bütün sayfalar bu tek dosyadan üretilir. `npm run build` ardından statik siteyi `out/` klasörüne yazar. Yanıt vermeyen kaynak günlüğe yazılır; derleme yalnızca hiç haber yoksa durur. `npm run check` tipleri, lint kurallarını, testleri ve derlemeyi çalıştırır.

### Önbellek

- Her kaynağın son geçerli yanıtı `.edition/feeds/` klasöründe tutulur. 15 dakika boyunca kaynağa yeniden sorulmadan bu kopya kullanılır.
- Sonrasında kaynağa yalnızca neyin değiştiği sorulur (`ETag` ve `Last-Modified`).
- Kaynak kapalıysa son kopyası kullanılır. Henüz kopyası olmayan kaynak dışarıda kalır.
- Her şeyi baştan okumak için `.edition/feeds/` klasörünü sil.
- Cloudflare Pages'te [`public/_headers`](public/_headers), tarayıcıların betikleri, stilleri ve yazı tiplerini bir yıl saklamasına izin verir; içerikleri değişince adları da değişir.

## Kaynak ekleme

Kaynağı [`src/data/feeds.ts`](src/data/feeds.ts) dosyasına ekle ve ona bir konu ver. `site`, footer'ın bağlantı verdiği sayfadır. Bir konuda ilk kaynak öne çıkar, sütunlar da sırayla her kaynaktan bir haber alır. Kaynağın açıklamaları göstermeye değmiyorsa ya da yayıncının koşulları buna izin vermiyorsa `hasSummary` değerini `false` yap; o zaman yalnızca başlık ve bağlantı görünür. Birkaç bölümü karıştıran kaynaklarda `section`, yalnızca o metni içeren adresleri tutar. `leaveOut`, başlığı onunla başlayan bir diziyi dışarıda bırakır. Creative Commons gibi açık lisanslı bir kaynakta `license` değerini ver; haber sayfası o zaman yazarı ve lisansı yazar.

İki kaynak aynı adresi verirse haber, listede önce gelen kaynakta kalır.

Site hiçbir zaman bir yazının tamamını kopyalamaz: haber sayfası, kaynağın RSS ile kendisinin gönderdiği ilk paragrafları gösterir. Kaynak uzun metin gönderiyorsa en çok yarısı, 1.500 karaktere kadar gösterilir. Birçok kaynak yalnızca bir iki cümle gönderir. Haber sayfaları, haber gazetede kaldığı sürece, yani yaklaşık bir hafta durur.

## Reklam ve sponsorluk

Reklam için üç yer vardır: ana haberlerin altı, ön sayfadaki iki grubun arası ve her haberin altı. Boş yer sponsor arar ya da gizli kalır.

- **Reklam yayınlama:** Reklamı [`src/data/ads.ts`](src/data/ads.ts) dosyasına ekle. Metin olarak, reklam olduğu belirtilerek gösterilir; sponsor ziyaretleri görebilsin diye bağlantısına UTM parametreleri eklenir. Haber kaynaklarına giden bağlantılara eklenmez.
- **Sponsor formu:** `/sponsor`, bir Cloudflare Pages Function olan [`functions/api/sponsor.ts`](functions/api/sponsor.ts) dosyasına gönderir. Mesajlar, `SPONSOR_REQUESTS` adıyla bağlanan bir KV alanında bir yıl saklanır. `npm run dev` içinde fonksiyon çalışmadığı için form orada gönderemediğini söyler. Denemek için `npm run build`, ardından `npm run preview` çalıştır.
- **Reklam ağları:** Betikleri genellikle çerez bırakır. Birini eklemeden önce okuyuculardan izin iste ve takip olmadığını söyleyen footer'ı değiştir.
- **Kaynaklar:** Bazı yayıncılar kaynaklarının yalnızca ticari olmayan kullanımına izin verir. Site reklam taşımadan önce her kaynağın koşullarını kontrol et.

## Yayınlama

[`publish.yml`](.github/workflows/publish.yml) siteyi GitHub Actions'ta derler ve Cloudflare Pages'e yükler: iki saatte bir ve `main` dalına her gönderimden sonra. Aşağıdaki adımlar bir kez yapılana kadar hiçbir şey yapmaz:

1. Projeyi ve sponsor mesajlarının saklanacağı yeri oluştur:

```bash
npx wrangler login
npx wrangler pages project create whats-out-today --production-branch main
npx wrangler kv namespace create SPONSOR_REQUESTS
```

2. Cloudflare panelinde Pages projesini, ardından ayarlarını aç ve KV alanını `SPONSOR_REQUESTS` adıyla bağla.
3. Tek izinli bir API token oluştur: Account, Cloudflare Pages, Edit.
4. Hesap kimliğini ve token'ı GitHub'a ver (her komut değeri sorar), sonra yayınla:

```bash
gh variable set CLOUDFLARE_ACCOUNT_ID
gh secret set CLOUDFLARE_API_TOKEN
gh workflow run publish.yml
```

5. Zamanlayıcıyı başlat. Yalnızca bu repo için, tek izinli bir GitHub token'ı (fine-grained) oluştur: Actions, Read and write. Sonra [`scheduler/`](scheduler/wrangler.jsonc) klasöründeki Worker'ı hesabına yükle ve token'ı ona ver (ikinci komut sorar). `publish.yml` dosyasını iki saatte bir o başlatır:

```bash
npx wrangler deploy -c scheduler/wrangler.jsonc
npx wrangler secret put GITHUB_TOKEN -c scheduler/wrangler.jsonc
```

Çalışmaları ve hataları Cloudflare panelinde, Worker'ın kendi sayfasında görünür. Token'ın süresi dolunca ikinci komutu yeni token ile tekrar çalıştır. Kendi kopyanda önce `src/lib/repositoryUrl.ts` dosyasını değiştir.

Adres `whats-out-today.pages.dev` değilse ya da site kendi alan adını alırsa, adresi sonunda eğik çizgi olmadan `gh variable set SITE_URL` ile ver. Paylaşım ve arama motoru bağlantıları bu adresten üretilir.

## Arama ve paylaşım

- Her sayfanın kendi başlığı, açıklaması ve paylaşım bilgisi var (Open Graph ve X). WhatsApp, X ve diğerleri 1200 × 630 boyutundaki [`public/share.png`](public/share.png) görselini gösterir.
- `robots.txt`, `sitemap.xml`, web manifesti ve ikonlar derleme sırasında üretilir.
- Arama motorları ana sayfayı ve sponsor sayfasını listeler. Haber sayfaları paylaşılabilir ama `noindex` ile işaretlidir: metinleri yayıncılara aittir ve bir hafta sonra kaldırılır.

## Güvenlik

- **Kaynak metinleri:** HTML etiketleri temizlenir, kalanı React düz metin olarak yazar. Yalnızca `http` ve `https` bağlantıları kabul edilir.
- **İçerik politikası:** [`scripts/protectPages.ts`](scripts/protectPages.ts), her sayfaya kendi betiklerinin özetlerini içeren bir Content-Security-Policy ekler. Tarayıcı diğer bütün betikleri engeller, böylece siteler arası betik çalıştırma (XSS) denemesi çalıştıracak bir şey bulamaz. Dışarıdan bir betik, örneğin bir reklam ağınınki, [`createContentPolicy.ts`](src/lib/createContentPolicy.ts) dosyasına eklenmelidir.
- **Başlıklar:** [`public/_headers`](public/_headers) HTTPS'i zorunlu kılar, sitenin başka sitelerin içinde gösterilmesini yasaklar, kamera, mikrofon ve konumu kapatır.
- **Sponsor formu:** yalnızca sitenin kendisinden gelen, belirli boyutu aşmayan mesajları kabul eder ve botlar için bir tuzak alanı vardır.
- Derlenen siteyi politikaları ve başlıklarıyla görmek için `npm run build`, ardından `npm run preview` çalıştır.

## Teknolojiler

Yapılandırma dosyaları dahil her şey TypeScript'tir; repoda JavaScript dosyası yoktur. Her zaman en son kararlı sürümleri kullanırız.

| Paket | Sürüm (30 Aralık 2026) |
| --- | --- |
| React, React DOM | 19.3.1 |
| Next.js (App Router) | 16.5.3 |
| Tailwind CSS | 4.3.5 |
| TypeScript | 6.0.3 |
| ESLint | 10.17.0 |

**Yapılandırma:** `eslint.config.ts`, `jiti` ile yüklenir. Tailwind CSS, `next.config.ts` içinde ayarlanan `@tailwindcss/turbopack` ile çalışır; bu yüzden PostCSS yapılandırması yoktur.

**Kurulum betikleri:** npm 12 bunları engeller ve uyarı verir. `esbuild` ve `fsevents` kendi betikleri olmadan da çalıştığı için `package.json` içindeki `allowScripts` ikisini de kapatır.

**Neden TypeScript 7 değil:** 7.1.2 çıktı, ama `any` yasağını denetleyen `typescript-eslint` yalnızca 6.1'in altındaki sürümleri destekliyor. Destek gelince geçeceğiz.

**ESLint:** 9 artık desteklenmiyor ve kurulumda uyarı veriyor, bu yüzden 10 kullanıyoruz. Next.js'in kullandığı üç eklenti ESLint 10 desteğini henüz bildirmedi. O zamana kadar `package.json` içinde şu gerekir:

```json
"overrides": {
  "eslint-plugin-import": { "eslint": "$eslint" },
  "eslint-plugin-jsx-a11y": { "eslint": "$eslint" },
  "eslint-plugin-react": { "eslint": "$eslint" }
}
```

## Kod kuralları

### 1. `any` yok

- Açıkça yazılmış `any`, `as any` veya `any[]` kullanılmaz.
- Dışarıdan gelen bir `any` da yayılmamalıdır: `JSON.parse` gibi sonuçları `unknown` olarak al, sonra doğrula ve daralt.
- Kuralı `eslint-disable`, `@ts-ignore`, `@ts-expect-error` veya `@ts-nocheck` ile aşma.

### 2. Uyarılar hatadır

- TypeScript `strict` modda çalışır.
- ESLint `--max-warnings 0` ile çalışır; tek bir uyarı denetimi başarısız yapar.
- `npm install` da uyarısız biter; kullanımdan kaldırılmış paket yoktur.
- Uyarısı veya hatası olan hiçbir şey birleştirilmez.

### 3. Her dosyada tek tanım

- Her dosya tek bir bileşen, enum, tip, fonksiyon veya sabit tanımlar.
- Bir bileşenin props tipi kendi dosyasındadır.
- Dosya, tanımının adını taşır: `Button.tsx`, `ButtonProps.ts`, `Color.ts`. Next.js'in belirlediği adlar (`layout.tsx`, `page.tsx`) istisnadır.

### 4. Layout dosyaları yalnızca bileşen kullanır

- `layout.tsx` veya `page.tsx` içinde bileşen tanımlanmaz. Tek tanım, Next.js'in istediği varsayılan dışa aktarımdır.
- Bu dosyalar bileşenleri içe aktarır ve yerleştirir.
- `metadata` kendi dosyasındadır ve yeniden dışa aktarılır.

### 5. Bileşenler kendi `.tsx` dosyalarındadır

- Her bileşenin `src/components/` altında kendi dosyası vardır.

### 6. Tasarım değerleri enum'lardan gelir

- Renkler, tipografi, boşluklar, köşe yuvarlaklıkları ve aralıklar `src/enums/` içindeki enum'lardan alınır.
- Bileşenlerde `bg-…`, `p-…`, `rounded-…` veya `gap-…` gibi sınıflar, hex renkler, piksel değerleri veya `style` bulunmaz.
- Enum değeri, Tailwind sınıf adının tamamıdır. Tailwind kaynak metni taradığı için `` `gap-${n}` `` gibi parçalardan kurulan adlar çalışmaz.
- Gerçek renkler `globals.css` dosyasının `@theme` bloğunda tanımlıdır.

### 7. `max-width` yok

- Sayfalar ekranın tüm genişliğini doldurur; `max-w-*` ve `container` kullanılmaz. Geniş ekranlarda satırları sütunlar kısa tutar.

## Klasör yapısı

```text
.github/        issue ve pull request formları, otomatik denetim ve yayınlama
src/
  app/          layout.tsx, page.tsx, globals.css
  components/   her .tsx dosyasında bir bileşen
  data/         kaynaklar ve konular
  enums/        Color, Typography, Spacing, Radius, Gap ve diğer sabit değerler
  hooks/        okuyucunun saati ve takip ettiği konular
  lib/          kaynakları okuma ve sayfayı dizme
  metadata/     sayfa başlıkları ve açıklamaları
  types/        props tipleri ve diğer tipler
public/         paylaşım görseli, ikonlar, önbellek ve güvenlik başlıkları
scripts/        edition dosyasını ve içerik politikalarını yazar
functions/      Cloudflare Pages'te sponsor formunu alır
scheduler/      yayını iki saatte bir başlatan Cloudflare Worker
tests/          birim testleri ve örnek kaynakları
wiki/           wiki sayfaları
```

## Örnek

Kuralların kısa bir örneği; sitenin kendi dosyaları değildir:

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

## Kurallar nasıl denetleniyor

`npm run check` bunların hepsini çalıştırır:

| Kural | Denetim |
| --- | --- |
| Yalnızca TypeScript | ESLint `no-restricted-syntax`: her `.js`, `.jsx`, `.mjs` veya `.cjs` dosyası hatadır |
| `any` yok | `typescript-eslint` `strictTypeChecked` (`no-explicit-any` ve `no-unsafe-*`), `noInlineConfig` |
| Uyarılar hatadır | `eslint --max-warnings 0`, `tsc --noEmit` ve `next build` |
| Her dosyada tek tanım, layout'larda bileşen yok | ESLint `no-restricted-syntax` |
| Tasarım değerleri enum'lardan | ESLint `no-restricted-syntax` (`className` içindeki tasarım sınıfları ve `style`) |
| `max-width` yok | ESLint `no-restricted-syntax` |
| Dosya adları ve klasörler | Kod incelemesi |

## Katkıda bulunma

Kaynak önerileri, düzeltmeler ve fikirler memnuniyetle karşılanır. Nasıl yapılacağını [CONTRIBUTING.md](CONTRIBUTING.md) anlatır, [davranış kuralları](CODE_OF_CONDUCT.md) projenin her yerinde geçerlidir. Güvenlik sorunlarını [SECURITY.md](SECURITY.md) dosyasındaki gibi gizli olarak bildir.

## Lisans

Kod [MIT Lisansı](LICENSE) ile yayınlanır. Kaynaklardaki başlıklar, özetler ve görseller yayıncılarına aittir, lisans onları kapsamaz.
