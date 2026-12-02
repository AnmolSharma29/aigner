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

// export default function WarrantyView({ selectedCategory, onSelectCategory, onBack }) {
//   if (selectedCategory) {
//     const cat = categories.find((c) => c.key === selectedCategory);
//     const label = cat?.labelText || cat?.label || "Warranty";
//     return (
//       <section className="max-w-4xl mx-auto px-4 md:px-8 mt-10 md:mt-16 pb-16">
//         <div key={selectedCategory} className="fade-in-up">
//           <button
//             type="button"
//             onClick={onBack}
//             className="text-xs md:text-sm font-futura tracking-[0.2em] uppercase text-gray-500 hover:text-black transition-colors duration-300 mb-6 cursor-pointer"
//           >
//             ← Back to Warranty
//           </button>

//           <h1 className="text-2xl md:text-3xl lg:text-4xl font-futura font-bold tracking-[0.15em] uppercase mb-8 md:mb-10">
//             {label} Warranty
//           </h1>

//           <div className="max-w-none space-y-4 text-sm md:text-base leading-relaxed text-gray-800">
//             <p>
//               Thank you for choosing AIGNER. Every {String(label).toLowerCase()} piece is crafted
//               with the finest materials and undergoes rigorous quality control to meet our
//               exacting standards.
//             </p>
//             <p>
//               Your AIGNER {String(label).toLowerCase()} is covered by an international warranty
//               for a period of two (2) years from the date of purchase, against any manufacturing
//               defect.
//             </p>
//             <p>
//               This warranty does not cover damage caused by improper use, accidents, or normal
//               wear and tear. To register your product for warranty coverage, please use the
//               Warranty Registration tab.
//             </p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="max-w-6xl mx-auto px-4 md:px-8 mt-10 md:mt-16 pb-16 fade-in-up">
//       <h1 className="text-center text-2xl md:text-3xl lg:text-4xl font-futura font-bold tracking-[0.15em] uppercase mb-10 md:mb-14">
//         Warranty
//       </h1>

//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
//         {categories.map((category, i) => (
//           <button
//             key={category.key}
//             type="button"
//             onClick={() => onSelectCategory(category.key)}
//             className="group relative aspect-square border border-gray-200 bg-white
//                        hover:bg-gray-100 hover:border-gray-400
//                        transition-all duration-300 ease-out
//                        flex flex-col items-center justify-center
//                        p-4 md:p-6 cursor-pointer
//                        hover:shadow-md"
//             style={{
//               animation: `fadeInUp 0.5s ease-out ${i * 0.08}s backwards`,
//             }}
//           >
//             {/* Icon container — reserves space for the 1500x1500 SVG */}
//             <div className="flex-1 w-full flex items-center justify-center mb-2 md:mb-4 transition-transform duration-500 group-hover:scale-105">
//               <img
//                 src={category.icon}
//                 alt=""
//                 aria-hidden="true"
//                 draggable={false}
//                 onDragStart={(e) => e.preventDefault()}
//                 className="w-3/4 h-3/4 max-w-[180px] max-h-[180px] object-contain select-none pointer-events-none"
//                 onError={(e) => {
//                   e.target.style.display = "none";
//                   const fallback = e.target.nextSibling;
//                   if (fallback) fallback.style.display = "flex";
//                 }}
//               />
//               <div
//                 style={{ display: "none" }}
//                 className="w-3/4 h-3/4 max-w-[180px] max-h-[180px] items-center justify-center text-gray-300 text-xs uppercase tracking-widest text-center"
//               >
//                 Icon
//               </div>
//             </div>

//             {/* Label */}
//             <span className="text-xs sm:text-sm md:text-base font-futura tracking-[0.2em] uppercase text-center text-black leading-tight">
//               {category.label}
//             </span>
//           </button>
//         ))}
//       </div>
//     </section>
//   );
// }


const warrantyContent = {
  timepieces: {
    title: "Timepieces Warranty",
    manualFile: "/manuals/AIG_WATCH-Manual_2026-Web.pdf",
    manualLabel: "Timepieces Manual",
    sections: [
      {
        paragraphs: [
          "Thank you for choosing an AIGNER. Each timepiece is crafted from the finest materials and undergoes rigorous quality control to meet our exacting standards.",
          "Your AIGNER timepiece is covered by an international warranty for a period of two (2) years from the date of purchase, covering any manufacturing defects.",
          "The warranty does not cover damage from improper use, accidents, or normal wear and tear. To extend your timepiece's warranty from two to five years, please complete the Warranty Extension Form within 90-days of the purchase date.",
        ],
      }
    ],
  },

  jewellery: {
    title: "Jewellery Warranty",
    manualFile: "/manuals/AIG_JEWELLERY-PENS-EYEWEAR-Manual_2026_Web.pdf",
    manualLabel: "Jewellery Care Guide",
    sections: [
      {
        paragraphs: [
          "Thank you for choosing AIGNER. Each piece of jewellery is crafted from the finest materials and undergoes rigorous quality control to meet our exacting standards.",
          "Your AIGNER jewellery is covered by an international warranty for a period of one (1) year from the date of purchase, covering manufacturing defects. This warranty does not cover damage resulting from improper use, accidents, or normal wear and tear.",
        ],
      }
    ],
  },

  "writing-instruments": {
    title: "Writing Instruments Warranty",
    manualFile: "/manuals/AIG_JEWELLERY-PENS-EYEWEAR-Manual_2026_Web.pdf",
    manualLabel: "Writing Instruments Manual",
    sections: [
      {
        paragraphs: [
          "Thank you for choosing an AIGNER. Each writing instruments is crafted from the finest materials and undergoes rigorous quality control to meet our exacting standards.",
          "Your AIGNER writing instrument is covered by an international warranty for a period of one (1) year from the date of purchase, covering manufacturing defects. This warranty does not cover damage resulting from improper use, accidents, or normal wear and tear.",
        ],
      }
    ],
  },

  eyewear: {
    title: "Eyewear Warranty",
    manualFile: "/manuals/AIG_EYEWEAR-Manual_2026_Web.pdf",
    manualLabel: "Eyewear Care Guide",
    sections: [
      {
        paragraphs: [
          "Thank you for choosing AIGNER. Every eyewear piece is crafted from the finest materials and undergoes rigorous quality control to meet our exacting standards.",
          "Your AIGNER eyewear is covered by an international warranty for a period of one (1) year from the date of purchase, covering manufacturing defects. This warranty does not cover damage resulting from improper use, accidents, or normal wear and tear.",
        ],
      }
    ],
  },
};

export default function WarrantyView({ selectedCategory, onSelectCategory, onBack }) {
  if (selectedCategory) {
    const cat = categories.find((c) => c.key === selectedCategory);
    const content = warrantyContent[selectedCategory];
    const title = content?.title || `${cat?.labelText || cat?.label || "Warranty"} Warranty`;

    return (
      <section className="max-w-4xl mx-auto px-4 md:px-8 mt-10 md:mt-16 pb-16">
        <div key={selectedCategory} className="fade-in-up">
          <button
            type="button"
            onClick={onBack}
            className="text-xs md:text-sm font-futura tracking-[0.2em] uppercase text-gray-500 hover:text-black transition-colors duration-300 mb-6 cursor-pointer"
          >
            ← Back
          </button>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-futura font-bold tracking-[0.15em] uppercase mb-8 md:mb-10">
            {title}
          </h1>

          <div className="max-w-none space-y-8 text-sm md:text-base leading-relaxed text-gray-800">
            {content?.sections.map((section, idx) => (
              <div key={idx}>
                {section.heading && (
                  <h2 className="text-base md:text-lg font-futura font-semibold tracking-[0.1em] uppercase mb-3 text-black">
                    {section.heading}
                  </h2>
                )}
                <div className="space-y-3">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Download Manual button */}
          {content?.manualFile && (
            <div className="mt-10">
              <a
                href={content.manualFile}
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-aigner-gray)] text-white text-xs md:text-sm font-futura tracking-[0.2em] uppercase
                           hover:bg-[#333] transition-colors duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="M10 3a.75.75 0 0 1 .75.75v7.69l2.22-2.22a.75.75 0 1 1 1.06 1.06l-3.5 3.5a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06l2.22 2.22V3.75A.75.75 0 0 1 10 3Z" />
                  <path d="M3 15.75a.75.75 0 0 1 .75-.75h12.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" />
                </svg>
                Download {content.manualLabel || "Manual"}
              </a>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-8 mt-10 md:mt-16 pb-16 fade-in-up">
      <h1 className="text-center text-2xl md:text-3xl lg:text-4xl font-futura font-bold tracking-[0.15em] uppercase mb-10 md:mb-14">
        Warranty & Manuals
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
            {/* Icon container */}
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