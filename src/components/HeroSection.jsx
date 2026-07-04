import { BadgeCheck, Headset, PackageCheck, ShieldCheck } from "lucide-react";
import SearchBar from "./SearchBar.jsx";

const trustBadges = [
  {
    icon: BadgeCheck,
    label: "Original na caixa"
  },
  {
    icon: ShieldCheck,
    label: "Compra protegida"
  },
  {
    icon: PackageCheck,
    label: "Envio com rastreio"
  },
  {
    icon: Headset,
    label: "Suporte no WhatsApp"
  }
];

export default function HeroSection(props) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-[linear-gradient(135deg,rgba(255,255,255,1)_0%,rgba(250,250,249,1)_48%,rgba(253,230,138,0.32)_100%)] px-5 py-8 text-zinc-950 shadow-[0_30px_80px_rgba(24,24,27,0.1)] sm:px-8 sm:py-10 lg:px-12 lg:py-14">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent" />
      <div className="absolute -left-16 top-10 h-36 w-36 rounded-full bg-amber-300/24 blur-3xl" />
      <div className="absolute -right-12 bottom-8 h-40 w-40 rounded-full bg-lime-300/12 blur-3xl" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <span className="rounded-full border border-zinc-200 bg-white/80 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-600">
          Importados originais com preco fechado
        </span>

        <h1 className="mt-6 max-w-3xl text-balance text-4xl font-black tracking-[-0.04em] text-zinc-950 sm:text-5xl lg:text-6xl">
          Qualquer tenis. Original. Na sua porta.
        </h1>

        <p className="mt-5 max-w-2xl text-pretty text-sm leading-7 text-zinc-600 sm:text-base">
          Jordan, Dunk, Air Force e o que mais voce quiser, importado direto
          dos EUA com preco final fechado. O que voce ve e o que voce paga.
        </p>

        <div className="mt-8 w-full max-w-5xl">
          <SearchBar {...props} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-zinc-600">
          {trustBadges.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-amber-500" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
