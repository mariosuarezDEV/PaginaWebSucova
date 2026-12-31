# Sucova — Landing page

Página de Sucova (software y contabilidad): servicios contables, equipos de cómputo para negocios,
desarrollo y consultoría de software, y sus sistemas **CURH** (recursos humanos y pre-nómina,
el producto principal, en línea en https://curh.sucova.cloud), **Fadi** (facturación, en línea en https://sistemas.sucova.cloud)
y **Contim** (en desarrollo).

React + Vite + Tailwind CSS v4 + react-icons.
Identidad: tinta `#17211D`, petróleo CURH `#0F5E6E`, verde Fadi `#0D5C46`, ámbar `#E5B454`, papel `#F7F6F2`; tipografías Bricolage Grotesque,
Instrument Sans y JetBrains Mono. Los logotipos vienen de la carpeta de diseño (`src/assets/logo-trazos.js`, `public/favicon.svg`).

Todo el texto está en `src/data/content.js` y `src/data/faq.js`. Solo información confirmada: no inventes cifras ni clientes.

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción en dist/
```

## Cómo está armada (rendimiento)

React **no llega al navegador**: `vite.config.js` convierte `src/App.jsx` en HTML al compilar y mete el CSS y el JS dentro
de `index.html`, así la página se dibuja con una sola descarga.

- Los componentes de `src/components` son plantillas: `useState`, `useEffect` y `onClick` ahí no hacen nada.
- Lo interactivo (menú móvil, menú claro u oscuro, secciones que aparecen, calculadora) está en `src/main.js`, sin librerías.
- Las animaciones son CSS y solo usan `opacity` y `transform`. Evita `blur()` y `backdrop-blur`: son lentos en teléfonos.
- Las fuentes (licencia OFL) están en `src/assets/fonts`, recortadas al español. Si usas un peso o símbolo nuevo, hay que regenerarlas.

## Nginx propio

Basta con servir `dist/`. Lo importante es comprimir el HTML, no guardarlo en caché y sí guardar `/assets/`:

```nginx
gzip on;
gzip_vary on;
gzip_comp_level 6;

location = /index.html { expires -1; }
location /assets/ { expires 1y; }
```

## Docker

```bash
docker build -t sucova-landing .
docker run -p 8080:80 sucova-landing   # http://localhost:8080
```

## SEO

Título, meta description, canonical, Open Graph, Twitter Card, JSON-LD (Organization con sus fundadores, WebSite, WebPage, SoftwareApplication de CURH y de Fadi, FAQPage), `robots.txt`, `sitemap.xml` y `site.webmanifest`.
Compila con tu dominio real para que canonical, OG y sitemap apunten bien:

```bash
SITE_URL=https://sucova.cloud npm run build
docker build --build-arg SITE_URL=https://sucova.cloud -t sucova-landing .
```
