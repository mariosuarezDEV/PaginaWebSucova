import { NOMBRE, LEMA } from "../assets/logo-trazos";

export const wrap = "mx-auto max-w-6xl px-4 sm:px-6";

// Aparece al llegar a la pantalla: main.js le pone la clase "visible" (estilos .aparece en index.css).
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  return (
    <Tag className={`aparece ${className}`.trim()} style={delay ? { "--espera": `${delay.toFixed(2)}s` } : undefined}>
      {children}
    </Tag>
  );
}

// Etiqueta en mono, como el "SOFTWARE Y CONTABILIDAD" del logotipo.
export function Kicker({ children, dark = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-amber" : "text-fadi"} ${className}`}>
      <span className={`h-0.5 w-7 ${dark ? "bg-amber" : "bg-fadi"}`} />{children}
    </span>
  );
}

// El punto decimal ámbar de la marca.
export const Dot = () => <span className="text-amber">.</span>;

export function SectionHead({ kicker, title, text, dark = false }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <Kicker dark={dark}>{kicker}</Kicker>
      <h2 className={`mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.6rem] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/70" : "text-ink-600"}`}>{text}</p>}
    </Reveal>
  );
}

// Logotipo. Los trazos van una sola vez en la página (LogoTrazos) y cada uso toma sus colores de
// --logo-tinta, --logo-fondo y --logo-lema (index.css).
export function LogoTrazos() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <symbol id="logo-sucova" viewBox="0 0 216.1 64">
        <rect width="64" height="64" rx="15" style={{ fill: "var(--logo-tinta)" }} />
        <path d={paths.S} style={{ fill: "var(--logo-fondo)" }} />
        <circle cx="45" cy="45" r="5" fill="#e5b454" />
        <path d={NOMBRE} style={{ fill: "var(--logo-tinta)" }} />
        <path d={LEMA} style={{ fill: "var(--logo-lema)" }} />
      </symbol>
    </svg>
  );
}

export function Logo({ className = "h-9" }) {
  return (
    <svg viewBox="0 0 216.1 64" className={`w-auto ${className}`} role="img" aria-label="Sucova, software y contabilidad">
      <use href="#logo-sucova" />
    </svg>
  );
}

// Isotipos de la familia: misma retícula de segmentos, letra y color propios.
const paths = {
  S: "M15 24A6 6 0 0 1 21 18H37v7H23v4.5h14V42a6 6 0 0 1-6 6H15v-7h14v-4.5H15z",
  F: "M22 48V18h22v7H30v6h11v7H30v10z",
  C: "M15 24a6 6 0 0 1 6-6h16v7H23v16h14v7H21a6 6 0 0 1-6-6z",
};

export function Isotipo({ letter = "S", bg = "#17211d", fg = "#ffffff", dashed = false, className = "h-12 w-12", title }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {dashed
        ? <rect x="1" y="1" width="62" height="62" rx="14" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
        : <rect width="64" height="64" rx="15" fill={bg} />}
      <path d={paths[letter]} fill={dashed ? "currentColor" : fg} />
      <circle cx="45" cy="45" r="5" fill="#e5b454" />
    </svg>
  );
}

// Logo propio de CURH: una C que abraza a dos personas. No usa la letra "C" de Isotipo, que es la de Contim.
export function CurhIcon({ className = "h-12 w-12" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#ffffff" />
      <g transform="translate(8 8)" fill="#0f5e6e">
        <path d="M36.7 11.3A18 18 0 1 0 36.7 36.7" fill="none" stroke="#0f5e6e" strokeWidth="5" strokeLinecap="round" />
        <circle cx="20.5" cy="19.5" r="4.2" />
        <path d="M12.8 33.5c0-4.6 3.4-8.3 7.7-8.3s7.7 3.7 7.7 8.3z" />
        <circle cx="29.5" cy="22" r="3.6" fill="#f06a4e" />
        <path d="M23.4 34c0-4 2.7-7.1 6.1-7.1s6.1 3.1 6.1 7.1z" opacity=".55" />
      </g>
    </svg>
  );
}

export function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M6 3h7v7M13 3 5 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
