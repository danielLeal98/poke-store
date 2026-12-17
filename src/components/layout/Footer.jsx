export function Footer() {
  return (
    <footer className="mt-auto bg-[#dce4ed] border-t border-slate-300/80 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-bold text-sm text-slate-800 tracking-tight">
            PokéStore
          </span>

          <div className="flex items-center gap-2 text-slate-600">
            <span
              className="w-6 h-6 rounded-full bg-slate-300/70 flex items-center justify-center"
              title="Facebook"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.4l.6-3H13v-1.5c0-.28.22-.5.5-.5z" />
              </svg>
            </span>
            <span
              className="w-6 h-6 rounded-full bg-slate-300/70 flex items-center justify-center"
              title="Instagram"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </span>
          </div>

          <span className="hidden sm:inline-block h-4 w-px bg-slate-300" />

          <div className="flex items-center gap-3 text-slate-600 font-medium">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-xs bg-teal-500 rotate-45 inline-block" />
              Pix
            </span>
            <span className="inline-flex items-center gap-1">
              <svg
                className="w-3.5 h-3.5 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M2 10h20" />
              </svg>
              Cartão
            </span>
            <span className="inline-flex items-center gap-1">
              <svg
                className="w-3.5 h-3.5 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 6v12M8 6v12M11 6v12M16 6v12M20 6v12" />
              </svg>
              Boleto
            </span>
          </div>
        </div>

        <p className="text-slate-500 font-medium">
          PokéStore © {new Date().getFullYear()} - Projeto de Estudos
        </p>
      </div>
    </footer>
  );
}
