import { useMemo, useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar.jsx";
import CategoryFilters from "./components/CategoryFilters.jsx";
import Header from "./components/Header.jsx";
import HeroSection from "./components/HeroSection.jsx";
import PromoBanner from "./components/PromoBanner.jsx";
import logoKulture from "../assets/LogoKultureAmarelaSemFundo.PNG";

const categories = [
  "Todos",
  "Casual",
  "Volei",
  "Basquete",
  "Corrida",
  "Jordan"
];

const shoeSizes = ["38", "39", "40", "41", "42", "43", "44"];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedSize, setSelectedSize] = useState("");
  const [query, setQuery] = useState("");

  const whatsappUrl = useMemo(
    () => "https://wa.me/5516981001175?text=Oi%2C%20quero%20encontrar%20um%20tenis%20importado%20original.",
    []
  );

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-zinc-950">
      <AnnouncementBar />

      <main className="pb-12 sm:pb-16">
        <Header logoSrc={logoKulture} whatsappUrl={whatsappUrl} />

        <section className="px-4 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <HeroSection
              query={query}
              selectedSize={selectedSize}
              setQuery={setQuery}
              setSelectedSize={setSelectedSize}
              shoeSizes={shoeSizes}
            />
          </div>
        </section>

        <section className="px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <CategoryFilters
              activeCategory={activeCategory}
              categories={categories}
              onSelect={setActiveCategory}
            />
          </div>
        </section>

        <section className="px-4 pt-5 sm:px-6 sm:pt-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <PromoBanner activeCategory={activeCategory} />
          </div>
        </section>
      </main>
    </div>
  );
}
