import { BadgeCheck, CreditCard, ShieldCheck } from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    label: "100% ORIGINAIS NA CAIXA"
  },
  {
    icon: CreditCard,
    label: "EM ATE 10X NO CARTAO"
  },
  {
    icon: ShieldCheck,
    label: "COMPRA PROTEGIDA"
  }
];

export default function AnnouncementBar() {
  return (
    <section className="border-b border-black/5 bg-amber-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-around gap-2 px-4 py-2 text-center text-[11px] font-bold tracking-[0.08em] text-zinc-950 sm:flex-row sm:text-xs">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2">
            <Icon className="h-3.5 w-3.5" strokeWidth={2.4} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
