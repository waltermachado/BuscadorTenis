export default function CategoryFilters({
  activeCategory,
  categories,
  onSelect
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {categories.map((category) => {
        const isActive = category === activeCategory;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={[
              "rounded-full border px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400",
              isActive
                ? "border-white bg-white text-zinc-950 shadow-[0_12px_32px_rgba(24,24,27,0.08)]"
                : "border-zinc-200 bg-zinc-950 text-zinc-100 hover:bg-zinc-800"
            ].join(" ")}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
