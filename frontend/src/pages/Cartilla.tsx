import { cartilla } from "../config/cartilla";

export default function Cartilla() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 md:px-10 py-12 md:py-20">
      <div className="fade-in-up">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--color-ink)] leading-[1.1]">
          {cartilla.title}
        </h1>
        <p className="mt-4 text-[var(--color-ink-muted)] max-w-lg leading-relaxed">
          {cartilla.description}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6">
          <a
            href={cartilla.pdfUrl}
            download={cartilla.downloadName}
            className="inline-block text-center text-xs uppercase tracking-[0.12em] border border-[var(--color-ink)] px-8 py-3 text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-offwhite)] transition-all duration-300"
          >
            Descargar PDF
          </a>
          <a
            href={cartilla.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link self-center"
          >
            Ver en línea
          </a>
        </div>
      </div>
    </section>
  );
}
