import { ChevronDown, Search } from "lucide-react";

export default function SearchBar({
  query,
  selectedSize,
  setQuery,
  setSelectedSize,
  shoeSizes
}) {
  return (
    <form
      className="flex w-full flex-col gap-3 rounded-[2rem] border border-white/10 bg-zinc-900/90 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.35)] lg:flex-row lg:items-center lg:gap-0"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="flex min-w-0 flex-1 items-center gap-3 rounded-[1.5rem] border border-white/8 bg-white/[0.02] px-4 py-3 lg:border-0 lg:bg-transparent">
        <Search className="h-5 w-5 shrink-0 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Digite aqui o modelo do tenis"
          className="w-full bg-transparent text-base text-white placeholder:text-zinc-400 focus:outline-none"
          aria-label="Digite aqui o modelo do tenis"
        />
      </label>

      <div className="hidden h-10 w-px bg-white/10 lg:block" />

      <div className="relative rounded-[1.5rem] border border-white/8 bg-white/[0.02] lg:min-w-[180px] lg:border-0 lg:bg-transparent">
        <select
          value={selectedSize}
          onChange={(event) => setSelectedSize(event.target.value)}
          className="h-full w-full appearance-none rounded-[1.5rem] bg-transparent px-4 py-3 pr-10 text-sm font-medium text-zinc-200 focus:outline-none"
          aria-label="Selecione um tamanho"
        >
          <option value="" className="bg-zinc-950 text-white">
            Tamanho
          </option>
          {shoeSizes.map((size) => (
            <option key={size} value={size} className="bg-zinc-950 text-white">
              {size}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
      </div>

      <button
        type="submit"
        className="rounded-[1.5rem] bg-zinc-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 lg:ml-3"
      >
        Buscar
      </button>
    </form>
  );
}
