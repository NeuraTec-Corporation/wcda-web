# WCDA change log - pending approval

## WCDA-LOCAL-001: Dental Implants card title

- **Date:** 2026-10-25
- **Status:** Pending approval
- **Working folder:** `C:\z_PTJ_NeuraTec\Projects\WCDA\wcda-contact-B-local`
- **Branch:** `experiment/contact-optimized-20261024`
- **Base commit:** `3f04eecf281dd3795e6453797b54aa71779743d1`
- **Commit:** None; changes remain local and uncommitted.

### Change

On `services.html`, the approved editorial transformation in
[`scripts/approved-editorial.mjs`](../scripts/approved-editorial.mjs) (lines 52-55)
selects only the `services2` card whose link is
`services-details-DentalImplantsCranford.html`, and changes its exact `h5` title
from `Dental Implants - Cranford` to `Dental Implants`.

The generated React component is `ServicesOriginalPage` in
[`src/generated/pages/ServicesOriginalPage.tsx`](../src/generated/pages/ServicesOriginalPage.tsx)
(line 8). Its only content difference from the base version is:

```diff
- <h5>{"Dental Implants - Cranford"}</h5>
+ <h5>{"Dental Implants"}</h5>
```

The card description, photograph, button/link, styling, and dimensions were not
changed. The original HTML in `reference-html/` remains unchanged. No other
reference to Cranford was edited.

### Verification

- `node scripts/generate-original-pages.mjs`: completed; generated 25 pages.
- `npm run typecheck`: passed.
- `npx eslint scripts/approved-editorial.mjs src/generated/pages/ServicesOriginalPage.tsx`: passed.
- Exact-diff assertion against the base component: passed; confirms the generated
  component differs only by the requested title. The reference HTML content is
  unchanged.
- Local Next.js page `http://127.0.0.1:3100/services.html`: HTTP 200. DOM check
  confirms the new title, unchanged description and original link; image
  `/wcda-assets/img/services/04.jpg` loaded at 770x770. No horizontal overflow
  at the 390px mobile viewport.
- **2026-10-25, 11:48 EDT:** Confirmed port 3100 was initially closed, then
  started the current project with
  `npm run dev -- --hostname 127.0.0.1 --port 3100`. The local page returned
  HTTP 200. Browser DOM verification confirmed the exact title
  `Dental Implants`, unchanged description and link, and the image loaded at
  770x770. The server was left running for manual review from this project
  folder; listener PID was 23132.
- Visual review: desktop 1440x900 (card 306x220) and mobile 390x844 (card
  366x440). Screenshots are in
  [`evidence/pages/wcda-local-001-dental-implants-desktop.png`](../evidence/pages/wcda-local-001-dental-implants-desktop.png)
  and
  [`evidence/pages/wcda-local-001-dental-implants-mobile.png`](../evidence/pages/wcda-local-001-dental-implants-mobile.png).
  Their dimensions and SHA-256 hashes are listed in the provisional file
  manifest.
- `out-hostinger/services.html` was not modified and still contains the previous
  title. No build/export was run, so no production-export files were generated
  or refreshed.

### Publication state

- **GitHub:** Not published; no commit or push.
- **Vercel:** Not deployed.
- **Hostinger:** Not modified.
- **Notion:** Not updated from this local environment; canonical project record is
  pending.
- **Approval:** Pending. Stop here until approval is given.

See [`WCDA_LOCAL_001_FILES.json`](./WCDA_LOCAL_001_FILES.json) for the
provisional source/build/Hostinger file manifest.

## WCDA-LOCAL-002: Browser title and favicon

- **Date:** 2026-10-25, 22:48 EDT
- **Status:** Pending approval
- **Working folder:** `C:\z_PTJ_NeuraTec\Projects\WCDA\wcda-contact-B-local`
- **Branch:** `experiment/contact-optimized-20261024`
- **Base commit:** `3f04eecf281dd3795e6453797b54aa71779743d1`
- **Commit:** None; changes remain local and uncommitted.

### Change

The shared title is now
`West Caldwell Dental Arts | Family & Cosmetic Dentistry`. The shared
Next.js metadata in [`src/app/layout.tsx`](../src/app/layout.tsx) also declares
the existing WCDA logo at `/brand/logo-official.png` for the browser icon and
Apple touch icon.

To let this shared identity inherit consistently, the legacy-route title
override and the local title overrides were removed from:

- [`src/app/[legacyPage]/page.tsx`](../src/app/%5BlegacyPage%5D/page.tsx)
- [`src/app/page.tsx`](../src/app/page.tsx)
- [`src/app/not-found.tsx`](../src/app/not-found.tsx)
- [`src/app/homologacion/about-services/page.tsx`](../src/app/homologacion/about-services/page.tsx)

The prior generated page titles included
`Denart - Dentist & Dental Clinic HTML Template` and page-specific `Denart - …`
titles; the comparison route previously used `WCDA | About and Services
homologation`. They now inherit the shared WCDA title above. The generic favicon
reference in immutable original HTML was not edited.

- **Favicon files created or replaced:** None. The existing WCDA asset
  `public/brand/logo-official.png` is used unchanged; it also exists in the
  current local `out-hostinger/brand/` export.
- **Generator changed:** None. Next.js layout and route metadata are the source
  of the generated document head; the original-page generator and immutable
  `reference-html/` were not changed.
- **Generated HTML changed in this task:** None. No build or export was run.
- **Potential future Hostinger HTML replacements:** The 25 exported HTML files
  listed in `WCDA_LOCAL_001_FILES.json`. They need a future authorized export
  before publication. The favicon asset is already present in the current local
  export; whether it exists in the currently published package was not checked.

### Verification

- `npm run typecheck`: passed.
- Targeted ESLint across all five changed source files: passed.
- Local browser title: `West Caldwell Dental Arts | Family & Cosmetic Dentistry`.
- Browser DOM reports both `rel="icon"` and `rel="apple-touch-icon"` pointing
  to `/brand/logo-official.png`; both icon requests returned HTTP 200
  (`image/png`).
- Requested all 25 existing export page URLs from the local Next.js server:
  all returned the expected branded title and favicon link. The 24 normal
  pages returned HTTP 200; `/404.html` returned the expected 404 status in
  Next.js development mode and still contained the shared title and icon link.
- Existing `out-hostinger` files were not modified. Its 25 HTML pages still
  require a later build/export to reflect the new head metadata.
- The Next.js development server on `127.0.0.1:3100` was left running.

### Publication state

- **GitHub:** Not published; no commit or push.
- **Vercel:** Not deployed.
- **Hostinger:** Not modified.
- **Notion:** Canonical project record remains pending.
- **Approval:** Pending. Stop here until approval is given.

The cumulative source/build/Hostinger inventory remains in
[`WCDA_LOCAL_001_FILES.json`](./WCDA_LOCAL_001_FILES.json).

## WCDA — Diagnóstico P0 local: Next.js en puerto 3100

- **Fecha:** 2026-10-25, 23:03 EDT
- **Estado:** Diagnóstico completado; WCDA-LOCAL-001 y WCDA-LOCAL-002 siguen
  pendientes de aprobación.
- **Rama/HEAD:** `experiment/contact-optimized-20261024` /
  `3f04eecf281dd3795e6453797b54aa71779743d1`.

### Causa comprobada

El proceso inicial de puerto 3100 era `next dev`, mientras
[`next.config.ts`](../next.config.ts) establece `output: "export"` y la ruta
dinámica `[legacyPage]` usa `generateStaticParams()`. En esta combinación, el
modo de desarrollo y el export Hostinger usan convenciones de parámetros
distintas: sin `WCDA_EXPORT_TARGET=hostinger`,
`generateStaticParams()` conserva nombres `*.html`; el procedimiento de
exportación activa esa variable y genera los parámetros sin la extensión.
Next informó:

`Page "/[legacyPage]/page" is missing param "/[legacyPage]" in "generateStaticParams()", which is required with "output: export" config.`

El procedimiento de exportación ya existente fija
`WCDA_EXPORT_TARGET=hostinger`; Next.js compiló y generó correctamente las
rutas estáticas con esa configuración. El error se observó en `next dev`; el
build/export Hostinger no falla con su convención de rutas. No se volvió a
iniciar `next dev` para reproducirlo, ya que se dejó el puerto sirviendo la
exportación estática. No se modificaron `next.config.ts`,
`generateStaticParams()` ni la ruta.

### Build y servidor para revisión

- Se identificó el PID 23132 como el servidor Next de este proyecto en
  `127.0.0.1:3100` y se detuvo de forma controlada.
- **Build:** `npm run build:hostinger` — aprobado. Next.js 16.4.2 compiló,
  pasó TypeScript y generó 228 páginas estáticas; se confirmó la salida plana
  de 25 archivos HTML en `out-hostinger/`.
- **Comando del servidor actual:**
  `python -m http.server 3100 --bind 127.0.0.1 --directory "C:\z_PTJ_NeuraTec\Projects\WCDA\wcda-contact-B-local\out-hostinger"`
- La exportación está servida en `127.0.0.1:3100` por Python HTTP server, PID
  33784. Se dejó en ejecución para revisión manual.
- `/`, `/index.html`, `/services.html`, `/contact.html`, el detalle de
  Dental Implants, el logo, la fotografía, CSS y JavaScript comprobaron HTTP
  200.
- Home y Services muestran
  `West Caldwell Dental Arts | Family & Cosmetic Dentistry` y el icono
  `/brand/logo-official.png`. En Services, el DOM y la exportación confirman el
  título exacto `Dental Implants`, la descripción y el enlace originales; la
  imagen `/wcda-assets/img/services/04.jpg` carga a 770x770.

### Archivos y cambios

- **Fuentes/configuración/rutas editadas por el diagnóstico:** ninguno.
- **Archivos de exportación regenerados:** salida estática en `out-hostinger/`,
  incluidos sus 25 HTML y recursos del build. Esto refleja los cambios locales
  pendientes WCDA-LOCAL-001 y WCDA-LOCAL-002.
- El postprocesamiento prescrito por `scripts/build-hostinger-export.mjs`
  elimina de la salida regenerable los destinos `_not-found.html`,
  `_not-found.txt` y `homologacion/`. Tras el build, esos destinos no existen
  en `out-hostinger/`; no se verificó si estaban presentes antes. El contenido
  fuente y la salida Vercel `out/` no se modificaron.
- El registro WCDA y el manifiesto acumulativo se actualizaron para documentar
  este diagnóstico. Sin cambios a PAGES.

### Estado y restricciones

- **WCDA-LOCAL-001:** cambios fuente pendientes; el build local ya los refleja.
- **WCDA-LOCAL-002:** cambios de metadatos pendientes; el build local ya los
  refleja.
- Sin commit ni push; sin despliegue Vercel; Hostinger no modificado.
- El servidor estático permanece activo para revisión. No continuar con cambios
  ni sustituirlo por `next dev` sin autorización.

## WCDA-LOCAL-001B: Descripción de Dental Implants

- **Fecha:** 2026-10-25, 23:25 EDT
- **Estado:** Pendiente de aprobación.
- **Rama/HEAD base:** `experiment/contact-optimized-20261024` /
  `3f04eecf281dd3795e6453797b54aa71779743d1`.

### Cambio

En la tarjeta de `services.html` identificada por el enlace
`services-details-DentalImplantsCranford.html`, se mantuvo el título
`Dental Implants` y se sustituyó únicamente el párrafo:

```diff
- Restore missing teeth with natural-looking implants at our Cranford location.
+ Restore missing teeth with natural-looking implants.
```

La transformación fuente se encuentra en
[`scripts/approved-editorial.mjs`](../scripts/approved-editorial.mjs) (línea 56);
la salida fuente React regenerada por el generador es
[`ServicesOriginalPage`](../src/generated/pages/ServicesOriginalPage.tsx)
(línea 8). No se editó el HTML inmutable de referencia ni se cambiaron otras
referencias a Cranford, tarjetas o estilos.

### Archivos afectados

- **Fuentes realmente modificadas para LOCAL-001B:**
  `scripts/approved-editorial.mjs` y
  `src/generated/pages/ServicesOriginalPage.tsx`.
- **Generación de páginas:** `node scripts/generate-original-pages.mjs`
  regeneró 25 páginas; solo `ServicesOriginalPage.tsx` presenta una diferencia
  de contenido asociada a LOCAL-001B. El diff fuente acumulado respecto al HEAD
  base contiene el título de LOCAL-001 y esta descripción.
- **Exportación generada realmente modificada por el build:**
  127 archivos existentes/nuevos en `out-hostinger/` cambiaron hash, y se
  retiraron tres manifests estáticos hashados antiguos. Incluye 25 HTML planos,
  los datos de ruta/payloads estáticos de Next y manifests del build. La lista
  exacta se desglosa en `WCDA_LOCAL_001_FILES.json`, separada de las fuentes.
- De esos artefactos, la descripción nueva aparece específicamente en:
  `out-hostinger/services.html`,
  `out-hostinger/services.txt`,
  `out-hostinger/services/__next._full.txt` y
  `out-hostinger/services/__next.$d$legacyPage/__PAGE__.txt`.
- **Candidatos futuros de reemplazo en Hostinger:** `services.html` para el
  HTML visible y, solo si la publicación conserva los payloads estáticos de
  Next, los tres archivos de datos anteriores. Son candidatos basados en la
  salida local; no se compararon con el paquete publicado y no se modificaron
  en Hostinger.

### Validación

- `node scripts/generate-original-pages.mjs`: aprobado; generó 25 páginas.
- `npm run typecheck`: aprobado.
- ESLint enfocado en `scripts/approved-editorial.mjs` y
  `src/generated/pages/ServicesOriginalPage.tsx`: aprobado.
- Aserción del archivo generado: el cambio con respecto al HEAD consiste
  exactamente en el título previo de LOCAL-001 y la nueva frase de LOCAL-001B;
  la referencia HTML original sigue intacta.
- `npm run build:hostinger`: aprobado; compilación, TypeScript y exportación
  estática completados. La salida plana contiene 25 HTML.
- En `http://127.0.0.1:3100/services.html`, el navegador muestra la tarjeta con
  el título, la descripción nueva, el icono, la imagen `04.jpg` cargada
  (770x770) y el enlace originales; el título y favicon corporativos siguen
  presentes. La captura inspeccionada muestra la frase completa en la tarjeta.
- Revalidación final: el manifiesto JSON parsea correctamente y sus 127 rutas
  generadas existen; las cuatro salidas que contienen la descripción nueva ya
  no contienen la frase anterior. `services.html` respondió HTTP 200 y contiene
  el título, la frase exacta, el enlace, la imagen y el favicon; `git diff
  --check` y ESLint enfocado aprobaron.
- **Servidor:** continúa activo en `127.0.0.1:3100` (PID 33784), sirviendo
  `out-hostinger/`. No detenerlo.

### Estado de publicación

- WCDA-LOCAL-001 y WCDA-LOCAL-002 permanecen pendientes de aprobación.
- LOCAL-001B permanece pendiente de aprobación.
- Sin commit ni push; Vercel sin despliegue; Hostinger sin cambios; PAGES sin
  cambios.
- Detener aquí y esperar aprobación.

## WCDA-LOCAL-003: Favicon corporativo universal

- **Fecha:** 2026-10-26
- **Estado:** Pendiente de aprobación.
- **Carpeta:** `C:\z_PTJ_NeuraTec\Projects\WCDA\wcda-contact-B-local`
- **Rama/HEAD base:** `experiment/contact-optimized-20261024` /
  `3f04eecf281dd3795e6453797b54aa71779743d1`.

### Cambio

Se extrajo únicamente el símbolo dental original de
`public/brand/logo-official.png`, usando su canal alfa como máscara (sin
redibujar su forma). El diseño final tiene un círculo #002774, símbolo blanco
#FFFFFF y exterior transparente. Se aplica el mismo diseño en claro y oscuro.
Se generaron `favicon.ico` con tamaños 16×16, 32×32 y 48×48, PNG individuales
de esos tamaños, un PNG de 192×192 y un icono Apple de 180×180.

[`src/app/layout.tsx`](../src/app/layout.tsx) referencia los recursos con
`?v=20261026-2` para evitar la reutilización de la URL anterior por caché. No
quedan referencias al logo de texto como favicon. El título se conserva como
`West Caldwell Dental Arts | Family & Cosmetic Dentistry`.

### Archivos

- **Fuente modificada:** `src/app/layout.tsx` (referencias versionadas).
- **Recursos creados/actualizados:** `public/brand/wcda-favicon.ico`,
  `public/brand/wcda-favicon-16.png`, `public/brand/wcda-favicon-32.png`,
  `public/brand/wcda-favicon-48.png`, `public/brand/wcda-favicon-192.png` y
  `public/brand/wcda-apple-touch-icon.png`.
- **Fuente original usada sin modificar:** `public/brand/logo-official.png`.
- **Exportación local:** el build cambió 133 archivos en `out-hostinger/` y
  retiró tres manifests hashados antiguos. El recuento incluye 25 páginas HTML,
  seis iconos bajo `brand/`, 27 snapshots planos, 69 payloads de rutas, tres
  payloads not-found y tres manifests actuales. Las rutas exactas están en
  `WCDA_LOCAL_001_FILES.json`. Son candidatos locales de reemplazo; no se
  comparó el paquete publicado, por lo que ninguna ruta de Hostinger está
  confirmada.

### Validación

- TypeScript, ESLint enfocado, `npm run build:hostinger` y
  `node scripts/verify-brand.mjs`: aprobados; Next generó 228 páginas.
- Validación de dimensiones/color/transparencia e ICO: aprobada; tramas
  16×16, 32×32 y 48×48; azul #002774; exterior transparente; máscara blanca
  procedente del alfa original.
- Las 25 páginas exportadas conservan el título aprobado y solo declaran las
  referencias versionadas al diseño nuevo. `out/` de Vercel no cambió.
- Todas las URLs versionadas de favicon respondieron HTTP 200 en el servidor
  local. La página Services se abrió con un parámetro nuevo de comprobación;
  el título y las referencias metadata se verificaron en Chromium, y el PNG
  favicon de 48×48 se revisó visualmente. No se detectaron errores de recursos.
- Se repitieron TypeScript, ESLint enfocado y `npm run build:hostinger` con los
  iconos definitivos y el parámetro actualizado `v=20261026-2`: todo aprobado.
  La comparación SHA-256 final de `out-hostinger/` confirmó 133 archivos
  cambiados y tres manifests hashados previos retirados; `out/` de Vercel sigue
  intacto. `verify-brand.mjs` aprobó las 25 páginas.
- Chromium abrió Services y los recursos con URL de caché nueva; la metadata
  contiene seis enlaces de icono, todas las URLs versionadas responden HTTP
  200, el título corporativo se conserva y el preview 48×48 muestra el símbolo
  blanco sobre el círculo azul con exterior transparente. El chequeo de color,
  transparencia, dimensiones y tramas del ICO también aprobó.
- El servidor existente sigue activo en `127.0.0.1:3100` (PID 33784),
  sirviendo `out-hostinger/`.

### Estado de publicación

- Candidatos locales para publicación: las 25 páginas HTML y los seis recursos
  bajo `brand/`; los snapshots, payloads y manifests exportados solo si el
  paquete publicado los incluye. Ninguna ruta de Hostinger se confirmó porque
  el paquete publicado no se comparó.
- WCDA-LOCAL-003 pendiente de aprobación.
- Sin commit ni push; Vercel sin despliegue; Hostinger y PAGES sin cambios.

## WCDA-LOCAL-004: Fotografías aprobadas de los doctores

- **Fecha:** 2026-10-27
- **Estado:** Pendiente de aprobación visual.
- **Carpeta:** `C:\z_PTJ_NeuraTec\Projects\WCDA\wcda-contact-B-local`
- **Rama / commit base:** `experiment/contact-optimized-20261024` /
  `3f04eecf281dd3795e6453797b54aa71779743d1`.

### Cambios limitados

- **Home — Dra. Vega:** la tarjeta identificada como Dra. Katherine Vega ahora
  usa la imagen aprobada `public/brand/wcda-local-004-vega.png`. Se conserva
  la proporción cuadrada de la tarjeta y el recorte centrado.
- **Home — Dr. Matute:** su tarjeta sigue usando
  `/wcda-assets/img/team/a.jpg`; la imagen original de la sección Home que
  importa `reference-html/img/about.jpg` también permanece intacta.
- **About — Dr. Matute:** su retrato ahora usa
  `public/brand/wcda-local-004-matute.png`.
- **About — Dra. Vega:** la sección generada conserva su recurso independiente
  `public/brand/wcda-local-004-vega.png`; no comparte ni sobrescribe la imagen
  de Matute. Ambos retratos About mantienen la proporción de visualización
  original 10:11 y el recorte se realiza con `object-fit: cover`.
- **Team:** no se modificó. La plantilla contiene nombres genéricos, no
  instancias identificadas de estos doctores. Jennifer Oliveira y las demás
  fotografías permanecen intactas.
- No se modificaron textos, `PAGES`, fotografías originales ni
  `reference-html/`.

### Archivos fuente y recursos realmente afectados

- `scripts/approved-editorial.mjs`: transformaciones acotadas para la segunda
  tarjeta de Home y las secciones de Matute/Vega en About. Es la fuente
  persistente del generador; no se editaron manualmente las páginas generadas.
- `src/generated/pages/IndexOriginalPage.tsx` y
  `src/generated/pages/AboutOriginalPage.tsx`: páginas regeneradas.
- Recursos copiados sin modificar desde Descargas:
  - `C:\Users\NeuraTec IT01\Downloads\WCDA_Dr_Matute_III_luminosa.png` →
    `public/brand/wcda-local-004-matute.png`, SHA-256
    `1b185e8ac0827cd3d64fa2becf999151a974751e3b5ae1902b4d840662153579`.
  - `C:\Users\NeuraTec IT01\Downloads\WCDA_Dra_Vega_luminosa.png` →
    `public/brand/wcda-local-004-vega.png`, SHA-256
    `80e242bb3110c2f4b4b2cca86a50b88f60f8023a51de4ccbda4c8ecd86d030c8`.

### Salida generada y candidatos

- `npm run build:hostinger` regeneró las 25 páginas HTML planas y exportó 228
  páginas estáticas de Next.js.
- Las salidas que contienen las nuevas referencias son:
  `out-hostinger/index.html`, `out-hostinger/about.html`,
  `out-hostinger/index.txt`, `out-hostinger/about.txt`,
  `out-hostinger/__next._full.txt`, `out-hostinger/__next._tree.txt`,
  `out-hostinger/__next.__PAGE__.txt`,
  `out-hostinger/about/__next._full.txt` y
  `out-hostinger/about/__next.$d$legacyPage/__PAGE__.txt`.
- El build también copió las fotos a
  `out-hostinger/brand/wcda-local-004-matute.png` y
  `out-hostinger/brand/wcda-local-004-vega.png`.
- **Candidatos locales, no rutas confirmadas de publicación:** `index.html`,
  `about.html` y los dos recursos bajo `brand/`. Los snapshots `.txt` solo
  serían candidatos si el paquete publicado incluye los datos estáticos de
  Next.js. No se comparó el paquete de Hostinger; no se afirma que estos sean
  destinos remotos.
- No se tomó una instantánea SHA-256 de toda la exportación justo antes del
  primer build de LOCAL-004; por tanto, se registran las rutas que contienen
  las nuevas referencias, no un inventario de diferencias por hash.

### Verificación y evidencia

- `node scripts/generate-original-pages.mjs`: aprobado; generó 25 componentes.
- `npm run typecheck`, `npm run lint`,
  `node scripts/verify-editorial.mjs` y `node scripts/verify-brand.mjs`:
  aprobados.
- `npm run build:hostinger`: aprobado; Next.js 16.4.2 completó la compilación,
  TypeScript interno y exportó 228 páginas.
- Comprobaciones de salida: 25 HTML; Home conserva la foto original de
  Matute y utiliza la foto aprobada de Vega; About utiliza los dos PNG
  independientes; Team sigue sin referencias LOCAL-004.
- Las dos imágenes aprobadas se copiaron byte por byte y sus hashes coinciden
  con los archivos de Descargas. Las fotos y las páginas locales respondieron
  HTTP 200 en `127.0.0.1:3100`.
- Chromium cargó las dos fotos nuevas en About (639×615) y mostró las tarjetas
  de Home con Matute original y Vega aprobada. También se inspeccionaron
  imágenes en móvil. El emulador reportó 253×549 CSS al solicitar 390×844 en
  una comprobación; por ello ese chequeo se registra como revisión móvil
  estrecha, no como una medición fiable a 390 px de CSS.
- Evidencia capturada en `evidence/pages/`:
  `wcda-local-004-home-team-desktop.png`,
  `wcda-local-004-home-team-mobile.png`,
  `wcda-local-004-about-matute-desktop.png`,
  `wcda-local-004-about-matute-mobile.png`,
  `wcda-local-004-about-vega-desktop.png` y
  `wcda-local-004-about-vega-mobile.png`.
- **Defecto heredado observado:** About solicita `about2.jpg` y `about3.jpg`,
  que no existen ni en `reference-html/img/` ni en `out-hostinger/`; Chromium
  registra 404 para esos recursos. No se reemplazaron porque no corresponden a
  las dos fotografías aprobadas ni a este cambio.

### Estado

- WCDA-LOCAL-004 pendiente de aprobación visual.
- Sin commit ni push; GitHub no publicado; Vercel sin despliegue; Hostinger y
  PAGES sin cambios.
- Servidor local conservado en `127.0.0.1:3100` (PID 33784), sirviendo
  `out-hostinger/`.

## WCDA-LOCAL-004B: Fotografía de Matute en Home

- **Fecha:** 2026-10-26
- **Estado:** Pendiente de aprobación visual.
- **Alcance:** Únicamente la imagen de la primera tarjeta, Dr. Jonnathan
  Matute, en `index.html` / sección “OUR EXPERT DOCTORS”.

### Cambio exacto

- **Archivo fuente persistente:** `scripts/approved-editorial.mjs`, función
  `team`, caso exclusivo `home && i === 0`.
- **Página React generada:** `src/generated/pages/IndexOriginalPage.tsx`.
- **Imagen antes:** `/wcda-assets/img/team/a.jpg`
  (`reference-html/img/team/a.jpg`).
- **Imagen después:** `/brand/wcda-local-004-matute.png`, servida desde
  `public/brand/wcda-local-004-matute.png`.
- La tarjeta conserva su marco cuadrado y recorte centrado
  (`aspect-ratio: 1 / 1; object-fit: cover`). Nombre, especialidad, enlace
  `team.html`, botón, disposición y resto de la tarjeta se mantienen.
- No se modificó la otra foto de Matute en Home (sección About), ni las
  tarjetas de Dra. Vega o Jennifer Oliveira, ni otras páginas.

### Imagen proporcionada y archivos

- El nombre solicitado con sufijo
  `WCDA_Dr_Matute_III_luminosa(1).png` no existe en Descargas. Se reutilizó
  `public/brand/wcda-local-004-matute.png`, que ya contiene la fotografía
  aprobada, copiada previamente desde
  `C:\Users\NeuraTec IT01\Downloads\WCDA_Dr_Matute_III_luminosa.png`.
- Se verificó que el archivo disponible sin `(1)` y el recurso aprobado
  existente son byte por byte idénticos: SHA-256
  `1b185e8ac0827cd3d64fa2becf999151a974751e3b5ae1902b4d840662153579`.
- No se creó ni sobrescribió ningún archivo de imagen en este cambio.
- Archivos de fuente modificados en este cambio: `scripts/approved-editorial.mjs`
  y la salida generada `src/generated/pages/IndexOriginalPage.tsx`.
- La exportación de build actualizada incluye `out-hostinger/index.html`;
  el recurso está en `out-hostinger/brand/wcda-local-004-matute.png`. Las salidas
  de datos de Next que también mencionan la foto están enumeradas en
  `docs/WCDA_LOCAL_001_FILES.json`.

### Verificación y candidatos de publicación

- `node scripts/generate-original-pages.mjs`: pasó; generó 25 componentes.
- `npx eslint scripts/approved-editorial.mjs`: pasó.
- `node scripts/verify-editorial.mjs`: pasó; 25 páginas y cero discrepancias
  de contenido original.
- `npm run build:hostinger`: pasó; Next.js 16.4.2 exportó 228 páginas y 25
  archivos HTML planos.
- En el navegador local, la imagen nueva cargó a 639×615 píxeles originales
  y se mostró dentro del mismo cuadro de tarjeta de 298×298 CSS en escritorio
  y 311×311 CSS en móvil. El nombre, especialidad y enlace continuaron iguales.
- Capturas: `evidence/pages/wcda-local-004b-matute-home-desktop.png` y
  `evidence/pages/wcda-local-004b-matute-home-mobile.png`.
- **Candidatos locales para futura comparación/publicación manual:** `index.html`
  y el recurso existente `brand/wcda-local-004-matute.png` si todavía no forma
  parte de la publicación previa. Los snapshots/payloads estáticos de Home
  están enumerados en el manifiesto y solo aplicarían si la publicación los
  incluye. No se comparó el paquete publicado; ninguna ruta remota se confirma.
- `reference-html/`, About, Services, Team, las imágenes de Vega/Jennifer y
  PAGES permanecen sin cambios por LOCAL-004B.
- El servidor sigue activo en `127.0.0.1:3100` (PID 33784), sirviendo
  `out-hostinger/`. Sin commit, push ni despliegue; Hostinger no modificado.

## WCDA-V3: Approved website baseline and Hostinger package

- **Date:** 2026-10-27
- **Approval:** The user explicitly approved inclusion of all pending local
  changes in the current turn. This approval supersedes the earlier pending
  approval labels for WCDA-LOCAL-001, 002, 001B, 003, 004, 004B, 004C, and the
  reactivated WCDA-LOCAL-005 avatar variant.
- **WCDA-LOCAL-005 clarification:** The earlier `JessII.png` implementation
  remains canceled and reverted. The included current variant uses
  `jess_avatar.png`, a generated provisional avatar, not a real photograph.
- **Working folder:** `C:\z_PTJ_NeuraTec\Projects\WCDA\wcda-contact-B-local`
- **Branch / base HEAD:** `experiment/contact-optimized-20261024` /
  `3f04eecf281dd3795e6453797b54aa71779743d1`

### Master build and checks

- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm run build`: passed; complete static export is `out/` and retains PAGES.
- `npm run build:hostinger`: passed; flat static export is `out-hostinger/`.
- `node scripts/verify-editorial.mjs`: passed for 25 pages; the approved
  editorial transformations are recorded in `scripts/approved-editorial.mjs`.
- `node scripts/verify-brand.mjs`: passed for 25 pages.
- `node scripts/verify-hostinger-http.mjs`: 25/25 HTML pages and 25/25
  master/export page parity. 32/34 navigation links and 126/131 resources
  respond; the 2 missing legacy links (`services-2.html`, `services-3.html`)
  and 5 missing image/plugin resources are inherited defects confirmed absent
  from `reference-html/`, not regressions introduced by V3.
- The master export in `out/` retains the Pages navigation and direct routes.
  Packaging did not modify source files, `out/`, `out-hostinger/`, or PAGES.

### Independent Hostinger package

- **ZIP:** `C:\z_PTJ_NeuraTec\Projects\WCDA\WCDA_V3_DELIVERY_20261027\WCDA_V3_HOSTINGER_NO_PAGES.zip`
- **Content manifest:** `C:\z_PTJ_NeuraTec\Projects\WCDA\WCDA_V3_DELIVERY_20261027\WCDA_V3_HOSTINGER_NO_PAGES.manifest.json`
- **ZIP SHA-256:** `6d7665eee2d3c8c35b1064abba727df24300c8d6e7aec379bcbd2680ddbb086e`
- The archive contains 363 files, including 25 flat HTML files at the ZIP root,
  route payloads and static resources. It has no enclosing directory.
- ZIP entries use portable `/` separators. The initial Windows archive with
  backslash entries was replaced before delivery.
- Only the independent staging copy was changed: a package-only inline CSS
  selector hides the Pages dropdown and nested submenu in the navbar at desktop
  and mobile widths. All 338 non-HTML files are byte-identical to
  `out-hostinger/`; the only 25 HTML differences are the inserted style rule.
  All pages and direct routes remain in the archive.
- Package HTTP check: 25/25 HTML pages returned HTTP 200. Home, About,
  Services, Contact, Team, Pricing, Before-After, Dental Implants detail, logo
  favicon, and approved portrait/avatar resources returned HTTP 200.
- Browser verification: Home reviewed at 1440x900 and 390x844. The Pages menu
  computed to `display:none` at both viewports; after opening the mobile
  navigation, Home, About, Services, and Contact remained visible. Direct
  destinations remain accessible. No console errors, page errors, or failed
  responses occurred during the Home browser check.
- Hostinger was not modified. The destination/path for actual publication was
  not verified against a currently published package.

### Local versioning and publication status

- The local consolidation commit and `v3.0.0` tag are created from this
  approved tree on `experiment/contact-optimized-20261024`; no history was
  rewritten. The exact commit is reported in the final audit.
- **Initial consolidation commit:** `4c88d2c00c465e79fb2e97cd40db0e55b0f557ad`
- A documentation-only follow-up records the portable archive paths and final
  checksums; `v3.0.0` points to the final verified tree.
- **Verified backup directory:** `C:\z_PTJ_NeuraTec\Projects\WCDA\wcda-contact-B-local-v3-backup-20261027-015100`
- **Verified backup ZIP:** `C:\z_PTJ_NeuraTec\Projects\WCDA\wcda-contact-B-local-v3-backup-20261027-015100.zip`
- **Backup ZIP SHA-256:** `948a7f572c065e38e3365fab6ed2ea1329fdc70c8f69d81b717fbca95613a957`
- The backup contains 524 files, including `.git`; every file path, size, and
  SHA-256 was compared against the source tree. Only `node_modules/`, `.next/`,
  `out/`, and `out-hostinger/` were excluded as dependencies/regenerable output.
- Its verified aggregate tree SHA-256 is
  `d7ecc2161d3b7c1b2a6b89cb3d1491eff76582f26b71900257ca55fb503e8944`.
- Configured `origin` points to the local bundle
  `C:\z_PTJ_NeuraTec\Projects\WCDA\WCDA_Contact_B_6a639bc.bundle`, not the
  expected GitHub repository; it was not changed. After a read-only preflight,
  the branch and `v3.0.0` tag were pushed normally and atomically to
  `https://github.com/NeuraTec-Corporation/wcda-web.git`. GitHub read-back
  confirmed both refs at `21deaafa6d7f5a78b8f547d596e392c74f6ca70b`; no force
  push was used.
- No explicit Vercel deployment was performed. The Vercel project/preview
  target was not identified or verified; any automatic GitHub integration
  effect was not inspected.
- Notion is not available from this local environment; the canonical WCDA
  Notion record remains pending.
- Hostinger remains untouched and requires separate manual authorization.

## WCDA-LOCAL-005: Avatar provisional de Jessica Matute

- **Fecha:** 2026-10-27
- **Estado actual:** Variante de avatar reactivada; pendiente de aprobación.
- **Historial:** Un intento anterior con `JessII.png` fue cancelado y revertido
  el 2026-10-27. Ese intento no forma parte del cambio actual.
- **Página y tarjeta:** `about.html`, Jessica Matute — Office Manager.

### Registro histórico del intento cancelado con JessII.png

- Imagen anterior: `/wcda-assets/img/team/a.jpg`, originalmente
  `reference-html/img/team/a.jpg`.
- Imagen nueva: `/brand/wcda-local-005-jessica.png`, copiada exactamente desde
  `C:\Users\NeuraTec IT01\Downloads\JessII.png`.
- La transformación persistente está en `scripts/approved-editorial.mjs`,
  dentro de la tarjeta Jessica de About (`!home && i === 0`). Se conserva el
  nombre, cargo, enlace `team.html` y tarjeta; el marco permanece cuadrado y
  `object-fit: contain` muestra la foto completa sin deformar ni recortar el
  rostro.
- Component generado actualizado: `src/generated/pages/AboutOriginalPage.tsx`
  (`AboutOriginalPage`).
- Original preservado como respaldo: `reference-html/img/team/a.jpg` no se
  modificó. La copia exportada original
  `out-hostinger/wcda-assets/img/team/a.jpg` también se mantiene sin cambios.

### Archivos y hashes

- Nuevo recurso fuente del proyecto:
  `public/brand/wcda-local-005-jessica.png`, 1353383 bytes,
  SHA-256 `4c84eb48398d1641f01d82534b096b913fc0c3298bf5e0849707e21188cf8892`.
- Recurso exportado:
  `out-hostinger/brand/wcda-local-005-jessica.png`, con el mismo tamaño y hash.
- El original preservado en `reference-html/img/team/a.jpg` y
  `out-hostinger/wcda-assets/img/team/a.jpg` conserva el hash
  `9f53e788725dd2022a5794f6f31c906fd7c9020054396ff34c5ed00affdfd3b9`.

### Verificación histórica del intento cancelado

- `node scripts/generate-original-pages.mjs`: pasó, 25 páginas.
- `npx eslint scripts/approved-editorial.mjs src/generated/pages/AboutOriginalPage.tsx`: pasó.
- `node scripts/verify-editorial.mjs`: pasó, 25 páginas y cero discrepancias
  del contenido original.
- `npm run build:hostinger`: pasó con Next.js 16.4.2, 228 páginas estáticas.
- Build confirmó cambios de exportación en
  `out-hostinger/about.html`,
  `out-hostinger/brand/wcda-local-005-jessica.png`,
  `out-hostinger/about.txt`, `out-hostinger/about/__next._tree.txt`,
  `out-hostinger/about/__next._full.txt` y
  `out-hostinger/about/__next.$d$legacyPage/__PAGE__.txt`.
- Revisión visual local de `http://127.0.0.1:3100/about.html`: escritorio
  1440×900 y móvil 390×844. La imagen carga a 900×1600; el cuadro de tarjeta
  conserva 298×298 CSS en escritorio y 378.66×378.66 CSS en móvil. Nombre,
  cargo y enlace `team.html` permanecen. La foto completa se ve centrada, sin
  distorsión ni recorte facial.
- `about.html`, el recurso nuevo y el recurso original respondieron HTTP 200
  desde el servidor local en `127.0.0.1:3100`.
- **Candidatos identificados en el build anterior a la reversión:**
  `about.html` y `brand/wcda-local-005-jessica.png`. Los archivos Next de datos
  estáticos se enumeraron como salidas afectadas en ese build. Esta lista
  histórica quedó cancelada por la reversión descrita abajo y no constituye una
  lista actual para publicación.
- `reference-html/` permanece intacto. No se modificaron fotos de otros
  integrantes, PAGES, Hostinger ni Vercel. No se hizo commit ni push. El
  servidor existente continúa activo en `127.0.0.1:3100` (PID 33784),
  sirviendo `out-hostinger/`.

### Cancelación y reversión (2026-10-27)

- Se eliminó únicamente la regla LOCAL-005 de la primera tarjeta de Jessica en
  `scripts/approved-editorial.mjs` y se regeneró
  `src/generated/pages/AboutOriginalPage.tsx`. La tarjeta volvió a usar
  `/wcda-assets/img/team/a.jpg`; su nombre, cargo, textos, enlace y diseño se
  conservaron.
- Se eliminó el recurso incorporado solo por LOCAL-005:
  `public/brand/wcda-local-005-jessica.png`. El build posterior ya no contiene
  `out-hostinger/brand/wcda-local-005-jessica.png`.
- La imagen anterior en `reference-html/img/team/a.jpg` y su exportación
  `out-hostinger/wcda-assets/img/team/a.jpg` siguen intactas, SHA-256
  `9f53e788725dd2022a5794f6f31c906fd7c9020054396ff34c5ed00affdfd3b9`.
- Se ejecutaron `node scripts/generate-original-pages.mjs`,
  ESLint enfocado, `node scripts/verify-editorial.mjs` y
  `npm run build:hostinger`; todos pasaron. El build generó 228 páginas
  estáticas.
- Revisión visual local de About a 1440×900 y 390×844: aparece de nuevo la
  fotografía original (600×600), dentro del marco cuadrado de la tarjeta.
  Jessica Matute, Office Manager y el enlace `team.html` siguen intactos.
  `about.html` y la imagen anterior respondieron HTTP 200.
- **Candidatos de publicación atribuibles a LOCAL-005: ninguno**, porque el
  cambio se canceló. `about.html` puede incluir cambios editoriales anteriores
  y no se excluye de la lista acumulativa del proyecto por esta reversión.
- Sin commit, push ni despliegue. Hostinger y PAGES no se modificaron. El
  servidor local continúa activo en `127.0.0.1:3100` (PID 33784).

### Reactivación WCDA-LOCAL-005: avatar provisional (2026-10-27)

- Tras la cancelación anterior, se autorizó una nueva variante del mismo ID:
  avatar generado y **provisional**, no una fotografía real de Jessica.
- Archivo de origen: `C:\Users\NeuraTec IT01\Downloads\jess_avatar.png`,
  PNG cuadrado de 1254×1254, SHA-256
  `1ab6760e4b0cc5b843be16b236432cb4a20b41d2dfd532fe50c8cd488591c638`.
- Copia añadida: `public/brand/wcda-local-005-jess-avatar.png`, idéntica al
  origen. Conserva el fondo celeste con hexágonos.
- La única modificación de imagen en la fuente persistente está en
  `scripts/approved-editorial.mjs`: la primera tarjeta de equipo de About
  (`!home && i === 0`) usa `/brand/wcda-local-005-jess-avatar.png`.
  `src/generated/pages/AboutOriginalPage.tsx` fue regenerado. No se añadió
  estilo nuevo: se mantiene el encuadre, dimensiones y bordes de la tarjeta.
  Nombre, cargo, textos, botón de información y enlaces siguen intactos.
- La imagen anterior continúa intacta como respaldo en
  `reference-html/img/team/a.jpg` (SHA-256
  `9f53e788725dd2022a5794f6f31c906fd7c9020054396ff34c5ed00affdfd3b9`).
- Validación: generación de 25 páginas, ESLint enfocado, verificación
  editorial (25 páginas, 0 discrepancias) y `npm run build:hostinger` pasaron;
  Next.js 16.4.2 exportó 228 páginas estáticas.
- Build confirmó la salida `out-hostinger/about.html`,
  `out-hostinger/brand/wcda-local-005-jess-avatar.png`,
  `out-hostinger/about.txt`, `out-hostinger/about/__next._tree.txt`,
  `out-hostinger/about/__next._full.txt` y
  `out-hostinger/about/__next.$d$legacyPage/__PAGE__.txt`.
- En escritorio, el avatar carga dentro del marco original de 298×298 CSS;
  conserva el fondo celeste/hexágonos y se parece visualmente a las tarjetas de
  Caren y Katie. La vista móvil se revisó en el mismo servidor; se conserva el
  marco cuadrado responsive. HTTP 200 para About, el nuevo avatar y la imagen
  original de respaldo.
- Candidatos locales para futura comparación/publicación manual: `about.html`
  y `brand/wcda-local-005-jess-avatar.png`; los datos estáticos Next enumerados
  arriba son condicionales al paquete de publicación. No se comparó un paquete
  publicado ni se confirman destinos remotos.
- Sin commit, push ni despliegue; Hostinger, Vercel y PAGES no se modificaron.
- El servidor sigue activo en `127.0.0.1:3100` (PID 33784).

## WCDA-LOCAL-004C: Sustitución de la fotografía de Matute

- **Fecha:** 2026-10-26
- **Estado:** Pendiente de aprobación visual.
- **Alcance:** Sustitución del contenido del recurso compartido por WCDA-LOCAL-004
  y WCDA-LOCAL-004B. No se modificaron componentes ni referencias.

### Imagen y archivos

- El nombre indicado `WCDA_Dr_Matute_III_luminosa(1).png` no se encontró en
  Descargas ni en la carpeta del proyecto. Se localizó la versión actualizada
  con el mismo nombre base, sin `(1)`, en
  `C:\Users\NeuraTec IT01\Downloads\WCDA_Dr_Matute_III_luminosa.png`.
- Hash SHA-256 anterior disponible: `1b185e8ac0827cd3d64fa2becf999151a974751e3b5ae1902b4d840662153579`.
- Hash SHA-256 nuevo: `be7b6aa0809e6e46e6ed0a52f1ce0f32e120ca73473e0142bcf80595446a9308`.
- Copias de recurso sustituidas:
  - `public/brand/wcda-local-004-matute.png` (recurso fuente del proyecto).
  - `out-hostinger/brand/wcda-local-004-matute.png` (recurso de la exportación
    servida localmente).
- El nuevo archivo tiene 541472 bytes; ambas copias tienen el hash nuevo.
- **Archivos fuente de componentes o lógica modificados:** ninguno.
- Las referencias permanecen en `scripts/approved-editorial.mjs`,
  `src/generated/pages/AboutOriginalPage.tsx` y
  `src/generated/pages/IndexOriginalPage.tsx`. Los HTML exportados
  `out-hostinger/about.html` e `out-hostinger/index.html` conservan las mismas
  rutas de recurso; no se modificó su contenido. `index.html` tiene dos usos
  de la imagen y `about.html` uno.

### Verificación y publicación futura

- El navegador local volvió a cargar la imagen con una URL temporal de
  comprobación para evitar la caché. Se observó el retrato actualizado en la
  primera tarjeta de “OUR EXPERT DOCTORS” en Home, en escritorio y móvil; la
  imagen se decodificó a 639×605 y conservó el marco cuadrado y los textos,
  enlaces y botones.
- En About, la referencia compartida también se decodificó a 639×605 y se
  mostró en su ubicación existente. No cambiaron recorte, estilo ni dimensión
  CSS declarada.
- `GET /index.html`, `GET /about.html` y
  `GET /brand/wcda-local-004-matute.png` respondieron HTTP 200 desde
  `127.0.0.1:3100`; el recurso servido tiene el hash nuevo.
- **Candidato local para futura comparación/publicación manual:** únicamente
  `brand/wcda-local-004-matute.png` si el paquete publicado no contiene ya la
  versión nueva. No se inspeccionó el paquete de Hostinger; no se confirma ruta
  remota. Los HTML mantienen referencias ya existentes.
- `reference-html/`, otras fotografías de Matute, las fotos de Vega y Jennifer,
  PAGES y el resto del sitio no se modificaron. No se hizo build porque solo
  cambió un recurso estático y la copia servida se actualizó directamente.
- El servidor sigue activo en `127.0.0.1:3100` (PID 33784), sirviendo
  `out-hostinger/`. Sin commit, push ni despliegue; Hostinger no modificado.
