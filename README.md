# NODO · Práctica 3.1: Maquetación responsive con SASS y Vite

> Diseño de Interfaces Web · S2DAW
 
## Trabajo realizado por Victor Kirilov Velev

Sitio web de **NODO**, una marca conceptual de tecnología de audio. Se ha maquetado a partir del diseño de Figma (versiones móvil, tablet y escritorio) usando **SASS** y **Vite**.

## Páginas

| Archivo | Contenido |
| --- | --- |
| `src/index.html` | Inicio: hero con el NODO H1, y tres productos favoritos (Headset, Speaker, Earpods). |
| `src/producto.html` | Ficha del NODO H1: galería, precio, acabado, cantidad, pestañas y tabla de datos. |
| `src/login.html` | Acceso: formulario de correo y contraseña, y enlace para crear cuenta. |

Las tres comparten cabecera y pie, y son responsive (móvil, tablet y escritorio).

## Cómo ejecutarlo

```bash
npm install        # instala Vite y Sass
npm run dev        # servidor local con recarga automática
npm run build      # genera la carpeta docs/ lista para GitHub Pages
npm run preview    # sirve la versión compilada
```

Para publicarlo en GitHub Pages: Settings → Pages → rama `main`, carpeta `/docs`.

## Estructura del proyecto

```
nodo/
├── package.json
├── vite.config.js
├── docs/                    ← salida de npm run build (GitHub Pages)
└── src/
    ├── index.html
    ├── producto.html
    ├── login.html
    ├── main.js
    ├── assets/
    │   ├── headset.jpg · speaker.jpg · earbuds.jpg
    │   └── icons.svg        ← sprite de iconos (se usa con <use href>)
    └── styles/
        ├── _variables.scss
        ├── _mixins.scss
        ├── _globals.scss
        ├── _layout.scss
        ├── _components.scss
        └── main.scss
```

## Configuración de Vite (`vite.config.js`)

- `root: "src"`: las páginas viven en `src/`, como pide la práctica.
- `base: "./"`: rutas relativas, para que funcione en GitHub Pages.
- `build.outDir: "../docs"`: la compilación sale a `docs/`.
- `build.rollupOptions.input`: registra las tres páginas HTML (proyecto multipágina).
- `build.assetsInlineLimit: 0`: evita que el sprite de iconos se convierta en base64, ya que se referencia con `<use href>`.

## SASS

`main.scss` es el punto de entrada e importa los parciales con `@use` (no con `@import`).

### `_variables.scss`
Contiene las variables **exportadas de Figma** sin modificar (colores de la paleta y del tema claro, bordes, dimensiones, espacios, radios, retícula, tamaños y tracking tipográficos, familias y estilos). Al final se añaden a mano, y solo ahí:

- `$font-body` e `$font-mono`: Inter e IBM Plex Mono con fuente de respaldo.
- `$peso-regular`, `$peso-medium`, `$peso-semi-bold`, `$peso-extra-bold`.
- `$ancho-formulario` y `$transicion`.
- `$pantallas`: **mapa** con el ancho y el alto de cada pantalla del diseño (móvil 393 × 852, tablet 768 × 700, escritorio 1200 × 1080).
- `$ancho-maximo-pagina`: 1200 px.
- `$distintivos`: **mapa** con los colores de las etiquetas (Más vendido, Serie 01, Nuevo).

### `_mixins.scss`
- `$breakpoints`: **mapa** con `small` (≤ 767 px), `medium` (768–1199 px) y `large` (≥ 1200 px), calculados desde `$pantallas`.
- `respond-to($breakpoint)`: gestor de media queries basado en ese mapa.
- `button(...)`: botón reutilizable (primario y de contorno).
- `mono-label(...)`: texto monoespaciado en mayúsculas (etiquetas y datos).
- `heading(...)`: titulares con el tamaño y el tracking del sistema de diseño.
- `media(...)`: contenedor de imagen con fondo neutro y recorte.

### `_globals.scss`
Reset, estilos base del `body`, foco visible, clase `.icon` para el sprite, `.eyebrow` y `.visually-hidden`. Respeta `prefers-reduced-motion`.

### `_layout.scss`
Contenedor y retícula: **4 columnas en móvil, 8 en tablet y 12 en escritorio**, con gutter de 20 px. El contenedor mide como máximo 1200 px (contenido de 1120 px y 40 px de margen), lo que a 1200 px da columnas de 75 px, como en el diseño. Genera las clases `.col-l-1 … .col-l-12` y `.col-m-1 … .col-m-8` con `@for`.

### `_components.scss`
Logotipo, botones, cabecera (menú en fila bajo el logo en móvil), hero, cabecera de sección, tarjeta de producto, distintivos (generados con `@each` desde `$distintivos`), botón de guardar, ficha de producto, selector de acabado y cantidad, pestañas, tabla de datos, formulario de acceso y pie de página (con la marca gigante NODO).

## JavaScript (`main.js`)
Importa los estilos y añade la interacción:

- Contador del carrito al pulsar "Añadir al carrito".
- Selector de cantidad (1 a 9).
- Botón de corazón (guardar producto) con `aria-pressed`.
- Pestañas accesibles en la ficha de producto.
- Login: mostrar u ocultar la contraseña y validación nativa con mensaje de confirmación.

## Diseño responsive

| Rango | Retícula | Cambios principales |
| --- | --- | --- |
| Móvil (393 × 852; hasta 767 px) | 4 columnas | Todo apila en una columna; el menú se oculta tras el botón hamburguesa; el botón "Iniciar sesión" se sustituye por el icono de usuario. |
| Tablet (768 × 700; 768–1199 px) | 8 columnas | Misma estructura que móvil con más margen y alturas de imagen mayores. |
| Escritorio (1200 × 1080; desde 1200 px) | 12 columnas | Hero y ficha en dos columnas de 6; tres tarjetas de 4 columnas; menú en línea y centrado en la cabecera. |

## Menú hamburguesa

En móvil y tablet (< 1200 px) las opciones de navegación y los iconos de búsqueda, cuenta y carrito se ocultan y se despliegan con un botón de tres barras (que no cambia de forma al abrirse). En escritorio el menú sigue en línea y centrado, como en el diseño de Figma.

- **HTML:** el `<nav id="menu">` y un `<button class="header__toggle" aria-expanded aria-controls="menu">` con un `<span class="header__bars">` que dibuja las barras.
- **SASS (`_components.scss`):** el nav es un panel `position: absolute` bajo la cabecera, oculto por defecto y visible con `.is-open`. `respond-to("large")` lo devuelve al flujo normal y oculta el botón. Las barras se dibujan con el span y `::before`/`::after`. Los iconos viven en `.header__tools` (solo escritorio) y en `.header__menu-tools` dentro del menú (solo móvil y tablet). La apertura usa `@keyframes menu-in`.
- **JS (`main.js`):** alterna `.is-open` y actualiza `aria-expanded` y `aria-label`; el contador del carrito se sincroniza en las dos copias del icono. Se cierra al pulsar un enlace, con `Escape`, al hacer clic fuera y al pasar a escritorio.

## Accesibilidad
HTML semántico (`header`, `main`, `footer`, `nav`, `figure`, `dl`), `aria-label` en los botones de icono, roles `tablist`/`tab`/`tabpanel`, `role="status"` en mensajes y foco visible.

## Notas
- Los anchos (393, 768, 1200) definen los breakpoints; las alturas (852, 700, 1080) son viewports de referencia para revisar el diseño y no condicionan la maquetación.
- El diseño de tablet no existe en el Figma original; se ha resuelto escalando el diseño móvil con la retícula de 8 columnas.
- Las imágenes proceden de los SVG del diseño.
- Los textos de las pestañas "Información técnica" y "Envíos y garantía" son de relleno.

## Enlace GitHub

- https://github.com/1Yuto1/P3.1-Proyecto-final-responsive-Sass

## GitHub pages enlace

- https://1yuto1.github.io/P3.1-Proyecto-final-responsive-Sass/ 

## Enlace Figma

- https://www.figma.com/design/0QqC0Qy4O8Uha8lcGnX5V4/Sin-t%C3%ADtulo?node-id=10-7419&t=vAsMQSj7Zm37boGj-1
