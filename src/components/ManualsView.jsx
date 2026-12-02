/**
 * Manuals page - shown when the MANUALS tab is clicked.
 * Placeholder page ready to be populated with downloadable manuals.
 */
export default function ManualsView() {
  // Example structure - replace with real manuals when available
  const manuals = [
    { name: "Timepieces Manual", file: "/manuals/AIG_WATCH-Manual_2026-Web.pdf" },
    { name: "Jewellery Care Guide", file: "/manuals/AIG_JEWELLERY-PENS-EYEWEAR-Manual_2026_Web.pdf" },
    { name: "Writing Instruments Manual", file: "/manuals/AIG_JEWELLERY-PENS-EYEWEAR-Manual_2026_Web.pdf" },
    { name: "Eyewear Care Guide", file: "/manuals/AIG_EYEWEAR-Manual_2026_Web.pdf" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-8 mt-10 md:mt-16 pb-16 fade-in-up">
      <h1 className="text-center text-2xl md:text-3xl lg:text-4xl font-futura font-bold tracking-[0.15em] uppercase mb-10 md:mb-14">
        Manuals 
      </h1>

      <div className="max-w-2xl mx-auto">
        <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {manuals.map((manual, i) => (
            <li
              key={manual.name}
              style={{
                animation: `fadeInUp 0.4s ease-out ${i * 0.08}s backwards`,
              }}
            >
              <a
                href={manual.file}
                download
                className="flex items-center justify-between py-5 md:py-6 px-2 md:px-4 group transition-colors duration-300 hover:bg-gray-50"
              >
                <span className="text-sm md:text-base font-futura tracking-[0.15em] uppercase">
                  {manual.name}
                </span>
                <span className="text-xs md:text-sm font-futura tracking-[0.2em] uppercase text-gray-500 group-hover:text-black transition-colors duration-300">
                  Download →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
