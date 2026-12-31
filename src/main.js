// Único JavaScript que llega al navegador. El contenido ya viene en el HTML (ver vite.config.js).
import { DIGITOS, ENCENDIDO, APAGADO } from "./data/segmentos.js";

const inicio = document.getElementById("inicio");

// ---------- Menú ----------
const cabecera = document.getElementById("cabecera");
const boton = document.getElementById("boton-menu");
const menu = document.getElementById("menu-movil");
let pasoElInicio = false;
let abierto = false;

function pintarMenu() {
  cabecera.toggleAttribute("data-solid", pasoElInicio || abierto);
  cabecera.toggleAttribute("data-open", abierto);
  menu.hidden = !abierto;
  boton.setAttribute("aria-expanded", abierto);
  boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}

boton.addEventListener("click", () => { abierto = !abierto; pintarMenu(); });
cabecera.addEventListener("click", (e) => {
  if (e.target.closest('a[href^="#"]')) { abierto = false; pintarMenu(); }
});

// Claro cuando el inicio oscuro ya quedó detrás del menú (64 px de alto).
new IntersectionObserver(([e]) => {
  pasoElInicio = !e.isIntersecting;
  pintarMenu();
}, { rootMargin: "-64px 0px 0px 0px" }).observe(inicio);

// ---------- Secciones que aparecen al bajar ----------
const aparecer = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    // Lo que ya quedó arriba (al saltar con un enlace) también se muestra.
    if (e.isIntersecting || e.boundingClientRect.top < 0) {
      e.target.classList.add("visible");
      aparecer.unobserve(e.target);
    }
  }
}, { rootMargin: "-60px" });
document.querySelectorAll(".aparece").forEach((el) => aparecer.observe(el));

// ---------- Pantalla de calculadora: solo corre mientras se ve ----------
const pantalla = document.getElementById("pantalla");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const digitos = [...pantalla.querySelectorAll("[data-digito]")].map((g) => [...g.children]);
  let i = 0;
  let reloj = null;
  let enPantalla = false;

  const avanzar = () => {
    i = (i + 1) % 10;
    [i, (i * 3) % 10, (i * 7) % 10].forEach((n, k) => {
      for (const s of digitos[k]) s.setAttribute("opacity", DIGITOS[n].includes(s.dataset.s) ? ENCENDIDO : APAGADO);
    });
  };
  const revisar = () => {
    const correr = enPantalla && !document.hidden;
    pantalla.classList.toggle("en-pausa", !correr);
    clearInterval(reloj);
    reloj = correr ? setInterval(avanzar, 1600) : null;
  };
  new IntersectionObserver(([e]) => { enPantalla = e.isIntersecting; revisar(); }).observe(pantalla);
  document.addEventListener("visibilitychange", revisar);
}
