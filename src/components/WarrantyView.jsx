/**
 * Warranty view — shown when the WARRANTY tab is selected.
 * If `selectedCategory` is null, shows the 4-tile grid.
 * If set, shows the detail content for that category (still no route change).
 */

const categories = [
  {
    key: "timepieces",
    label: "Timepieces",
    icon: "/images/icon-timepieces.svg",
  },
  {
    key: "jewellery",
    label: "Jewellery",
    icon: "/images/icon-jewellery.svg",
  },
  {
    key: "writing-instruments",
    label: (
      <>
        Writing
        <br />
        Instruments
      </>
    ),
    labelText: "Writing Instruments",
    icon: "/images/icon-writing-instruments.svg",
  },
  {
    key: "eyewear",
    label: "Eyewear",
    icon: "/images/icon-eyewear.svg",
  },
];

export default function WarrantyView({ selectedCategory, onSelectCategory, onBack }) {
  if (selectedCategory) {
    const cat = categories.find((c) => c.key === selectedCategory);
    const label = cat?.labelText || cat?.label || "Warranty";
    return (
      <section className="max-w-4xl mx-auto px-4 md:px-8 mt-10 md:mt-16 pb-16">
        <div key={selectedCategory} className="fade-in-up">
          <button
            type="button"
            onClick={onBack}
            className="text-xs md:text-sm font-futura tracking-[0.2em] uppercase text-gray-500 hover:text-black transition-colors duration-300 mb-6 cursor-pointer"
          >
            ← Back to Warranty
          </button>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-futura font-bold tracking-[0.15em] uppercase mb-8 md:mb-10">
            {label} Warranty
          </h1>

          <div className="max-w-none space-y-4 text-sm md:text-base leading-relaxed text-gray-800">
            <p>
              Thank you for choosing AIGNER. Every {String(label).toLowerCase()} piece is crafted
              with the finest materials and undergoes rigorous quality control to meet our
              exacting standards.
            </p>
            <p>
              Your AIGNER {String(label).toLowerCase()} is covered by an international warranty
              for a period of two (2) years from the date of purchase, against any manufacturing
              defect.
            </p>
            <p>
              This warranty does not cover damage caused by improper use, accidents, or normal
              wear and tear. To register your product for warranty coverage, please use the
              Warranty Registration tab.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-8 mt-10 md:mt-16 pb-16 fade-in-up">
      <h1 className="text-center text-2xl md:text-3xl lg:text-4xl font-futura font-bold tracking-[0.15em] uppercase mb-10 md:mb-14">
        Warranty
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {categories.map((category, i) => (
          <button
            key={category.key}
            type="button"
            onClick={() => onSelectCategory(category.key)}
            className="group relative aspect-square border border-gray-200 bg-white
                       hover:bg-gray-100 hover:border-gray-400
                       transition-all duration-300 ease-out
                       flex flex-col items-center justify-center
                       p-4 md:p-6 cursor-pointer
                       hover:shadow-md"
            style={{
              animation: `fadeInUp 0.5s ease-out ${i * 0.08}s backwards`,
            }}
          >
            {/* Icon container — reserves space for the 1500x1500 SVG */}
            <div className="flex-1 w-full flex items-center justify-center mb-2 md:mb-4 transition-transform duration-500 group-hover:scale-105">
              <img
                src={category.icon}
                alt=""
                aria-hidden="true"
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className="w-3/4 h-3/4 max-w-[180px] max-h-[180px] object-contain select-none pointer-events-none"
                onError={(e) => {
                  e.target.style.display = "none";
                  const fallback = e.target.nextSibling;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div
                style={{ display: "none" }}
                className="w-3/4 h-3/4 max-w-[180px] max-h-[180px] items-center justify-center text-gray-300 text-xs uppercase tracking-widest text-center"
              >
                Icon
              </div>
            </div>

            {/* Label */}
            <span className="text-xs sm:text-sm md:text-base font-futura tracking-[0.2em] uppercase text-center text-black leading-tight">
              {category.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
