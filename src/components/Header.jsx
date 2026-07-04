import { MessageCircleMore } from "lucide-react";

export default function Header({ logoSrc, whatsappUrl }) {
  return (
    <header className="px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-[2rem] border border-zinc-200/80 bg-white/90 px-4 py-3 shadow-[0_16px_50px_rgba(24,24,27,0.06)] backdrop-blur sm:px-6">
        <a href="/" className="flex items-center">
          <img
            src={logoSrc}
            alt="Logo da Kulture BR"
            className="h-11 w-auto object-contain sm:h-14"
          />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <MessageCircleMore className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
