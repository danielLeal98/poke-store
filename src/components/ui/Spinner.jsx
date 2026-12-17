export function Spinner({ color = '#2c7ec9' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div
        className="w-12 h-12 rounded-full border-4 border-slate-200 animate-spin"
        style={{ borderTopColor: color }}
        role="status"
        aria-label="Carregando"
      />
      <span className="text-sm font-medium text-slate-500">
        Carregando Pokémon...
      </span>
    </div>
  );
}
