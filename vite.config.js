import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { faq } from "./src/data/faq.js";

// URL pública del sitio (canonical, Open Graph, sitemap). Defínela al compilar: SITE_URL=https://tudominio.com
const SITE_URL = (process.env.SITE_URL || "https://sucova.cloud").replace(/\/$/, "");

const jsonld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Sucova", slogan: "Software y contabilidad", url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`, image: `${SITE_URL}/og-image.png`, email: "soporte@servicios.sucova.cloud",
      description: "Servicios contables, equipos de cómputo para negocios, desarrollo y consultoría de software.",
      founder: [
        { "@type": "Person", name: "Angel Cova", jobTitle: "Director de Finanzas y Contabilidad" },
        { "@type": "Person", name: "Luis Suarez", jobTitle: "Director de TI" },
      ],
      knowsAbout: ["Servicios contables", "Equipos de cómputo para negocios", "Desarrollo de software", "Consultoría de software", "Recursos humanos y pre-nómina", "Facturación electrónica CFDI 4.0"] },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Sucova", inLanguage: "es-MX", publisher: { "@id": `${SITE_URL}/#organization` } },
    { "@type": "WebPage", "@id": `${SITE_URL}/#webpage`, url: `${SITE_URL}/`, name: "Sucova | Software y contabilidad para negocios", isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#organization` }, inLanguage: "es-MX" },
    { "@type": "SoftwareApplication", "@id": `${SITE_URL}/#curh`, name: "CURH", url: "https://curh.sucova.cloud/", applicationCategory: "BusinessApplication", operatingSystem: "Web",
      description: "Sistema en línea de recursos humanos para empresas en México: personal, horarios, asistencia, incidencias y pre-nómina.",
      publisher: { "@id": `${SITE_URL}/#organization` } },
    { "@type": "SoftwareApplication", "@id": `${SITE_URL}/#fadi`, name: "Fadi", url: "https://sistemas.sucova.cloud/", applicationCategory: "BusinessApplication", operatingSystem: "Web",
      description: "Sistema en línea de facturación electrónica CFDI 4.0, tesorería y nóminas para empresas en México.",
      publisher: { "@id": `${SITE_URL}/#organization` } },
    { "@type": "FAQPage", "@id": `${SITE_URL}/#faq`, mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const seo = () => ({
  name: "sucova-seo",
  transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", SITE_URL).replace("__JSONLD__", () => JSON.stringify(jsonld)),
  generateBundle() {
    const today = new Date().toISOString().slice(0, 10);
    this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n` });
    this.emitFile({
      type: "asset", fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
    });
  },
});

// Convierte <App /> en HTML. React solo se usa aquí, al compilar: no llega al navegador.
async function dibujar(server) {
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  return renderToStaticMarkup(createElement(App));
}

const prerender = () => {
  let dev;
  return {
    name: "sucova-prerender",
    configureServer(server) { dev = server; },
    transformIndexHtml: {
      order: "pre",
      async handler(html) {
        const server = dev ?? await createServer({
          configFile: false, plugins: [react()], appType: "custom", logLevel: "error",
          server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true },
        });
        try {
          const app = await dibujar(server);
          return html.replace("<!--APP-->", () => app);
        } finally {
          if (!dev) await server.close();
        }
      },
    },
    // En desarrollo, un cambio en los componentes o en los textos recarga la página.
    handleHotUpdate({ file, server }) {
      if (/\/src\/.*\.(jsx|js)$/.test(file)) server.ws.send({ type: "full-reload" });
    },
  };
};

// Mete el CSS y el JS en index.html: la página se dibuja con una sola descarga.
const enUnSoloArchivo = () => ({
  name: "sucova-un-solo-archivo",
  apply: "build",
  enforce: "post",
  generateBundle(_, bundle) {
    const pagina = bundle["index.html"];
    pagina.source = String(pagina.source)
      .replace(/<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/g, (_, f) => {
        const css = bundle[f].source;
        delete bundle[f];
        return `<style>${String(css).trim()}</style>`;
      })
      .replace(/\s*<script type="module"[^>]*src="\/([^"]+)"[^>]*><\/script>/g, (_, f) => {
        const { code } = bundle[f];
        delete bundle[f];
        // Un script "module" en línea corre cuando el HTML ya está completo.
        return `\n    <script type="module">${code.trim().replaceAll("</script", "<\\/script")}</script>`;
      });
    if (/<link rel="stylesheet"|<script[^>]+src=/.test(pagina.source)) this.error("Quedó CSS o JS fuera de index.html");
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), prerender(), seo(), enUnSoloArchivo()],
  build: { modulePreload: { polyfill: false }, assetsInlineLimit: 0 },
});
