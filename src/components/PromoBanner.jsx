import { ArrowUpRight, Sparkles } from "lucide-react";

export default function PromoBanner({ activeCategory }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-[linear-gradient(135deg,rgba(255,255,255,1)_0%,rgba(250,250,249,1)_52%,rgba(253,230,138,0.38)_100%)] px-6 py-8 text-zinc-950 shadow-[0_28px_80px_rgba(24,24,27,0.08)] sm:px-8 sm:py-10 lg:px-12 lg:py-12">
      <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.18),transparent_58%)] lg:block" />
      <div className="absolute -right-16 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full border border-zinc-200/80" />
      <div className="absolute right-8 top-8 h-24 w-24 rounded-full bg-amber-200/60 blur-2xl" />

      <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-600">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Kulture Sneakers importados dos EUA
          </div>

          <h2 className="mt-5 max-w-xl text-balance text-3xl font-black tracking-[-0.04em] sm:text-4xl">
            Exclusivos, desejados e com curadoria para quem sabe o que quer.
          </h2>

          <p className="mt-4 max-w-xl text-pretty text-sm leading-7 text-zinc-600 sm:text-base">
            Um espaço visual reservado para a campanha principal da vitrine,
            com destaque para lancamentos, pares raros e o universo premium da
            Kulture BR.
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-[1.75rem] border border-zinc-200 bg-white/80 p-5 backdrop-blur">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
            Categoria em destaque
          </span>
          <strong className="text-2xl font-black tracking-[-0.03em]">
            {activeCategory}
          </strong>
          <p className="text-sm leading-6 text-zinc-600">
            Aqui entra o banner de alto impacto com fotografia dos tenis e CTA
            principal da campanha.
          </p>
          <button
            type="button"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Ver destaque
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
