import { FaBars, FaXmark } from "react-icons/fa6";
import { nav, CURH_URL } from "../data/content";
import { Logo, ExternalIcon } from "./ui";

// Se dibuja sobre el inicio oscuro. main.js pone data-solid al pasarlo (o al abrir el menú) y data-open con el menú abierto.
export default function Navbar() {
  return (
    <header id="cabecera" className="group fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300 data-solid:border-line data-solid:bg-paper/97">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <a href="#inicio" aria-label="Sucova, inicio"><Logo className="h-8 sm:h-9" /></a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-white/75 transition hover:text-white group-data-solid:text-ink-600 group-data-solid:hover:text-ink">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={CURH_URL} target="_blank" rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-amber group-data-solid:bg-curh group-data-solid:text-white group-data-solid:hover:bg-curh-700">
            Conoce CURH <ExternalIcon />
          </a>
          <button id="boton-menu" type="button" aria-expanded="false" aria-controls="menu-movil" aria-label="Abrir menú"
            className="solo-js grid h-10 w-10 place-items-center rounded-full text-white hover:bg-white/10 group-data-solid:text-ink group-data-solid:hover:bg-ink/5 lg:hidden">
            <FaBars className="group-data-open:hidden" />
            <FaXmark className="hidden group-data-open:block" />
          </button>
        </div>
      </div>
      <nav id="menu-movil" aria-label="Menú" hidden className="border-t border-line bg-paper px-4 pb-4 lg:hidden">
        {nav.map((n) => (
          <a key={n.href} href={n.href} className="block border-b border-line py-3 font-medium text-ink last:border-0">{n.label}</a>
        ))}
      </nav>
    </header>
  );
}
