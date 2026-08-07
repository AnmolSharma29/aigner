// import { useEffect, useRef, useState } from "react";

// /**
//  * Slideshow shown on the default (home) view.
//  * - 5 images, autoplay 3 seconds each with fade transition
//  * - Left/right arrow buttons
//  * - Mouse drag AND finger swipe navigation (unified via Pointer Events)
//  * - Autoplay pauses briefly after any manual interaction
//  * - Each slide is a real <a target="_blank"> so browsers don't block navigation
//  */
// const slides = [
//   {
//     src: "/images/Aigner_lifestyle_banner.jpg",
//     alt: "AIGNER lifestyle",
//     link: "https://www.aignermunich.com/",
//   },
//   {
//     src: "/images/Aigner_product-only_banner-1.jpg",
//     alt: "AIGNER product 1",
//     link: "https://www.aignermunich.com/",
//   },
//   {
//     src: "/images/Aigner_product-only_banner-2.jpg",
//     alt: "AIGNER product 2",
//     link: "https://www.aignermunich.com/",
//   },
//   {
//     src: "/images/AIG_ALTO_AGP.jpg",
//     alt: "AIGNER ALTO writing instrument",
//     link: "https://www.aignermunich.com/",
//   },
//   {
//     src: "/images/AG102_C02.jpg",
//     alt: "AIGNER AG102 timepiece",
//     link: "https://www.aignermunich.com/",
//   },
// ];

// const SLIDE_INTERVAL = 3000; // autoplay speed
// const SWIPE_THRESHOLD = 50; // pixels the pointer must move to count as a swipe
// const AUTOPLAY_PAUSE = 6000; // pause autoplay for this long after manual nav

// export default function Slideshow() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [pausedUntil, setPausedUntil] = useState(0);

//   // Pointer/drag tracking
//   const dragStartX = useRef(null);
//   const dragDeltaX = useRef(0);
//   const isDragging = useRef(false);
//   const suppressClick = useRef(false);

//   const go = (dir) => {
//     setActiveIndex((prev) => (prev + dir + slides.length) % slides.length);
//   };

//   const goTo = (i) => setActiveIndex(i);

//   const pauseAutoplay = () => setPausedUntil(Date.now() + AUTOPLAY_PAUSE);

//   // Autoplay
//   useEffect(() => {
//     const timer = setInterval(() => {
//       if (Date.now() >= pausedUntil) {
//         setActiveIndex((prev) => (prev + 1) % slides.length);
//       }
//     }, SLIDE_INTERVAL);
//     return () => clearInterval(timer);
//   }, [pausedUntil]);

//   // --- Pointer (mouse + touch) drag/swipe handlers ---
//   const onPointerDown = (e) => {
//     // Only left mouse button, or touch/pen
//     if (e.pointerType === "mouse" && e.button !== 0) return;
//     dragStartX.current = e.clientX;
//     dragDeltaX.current = 0;
//     isDragging.current = true;
//     suppressClick.current = false;
//     // Capture pointer so we still get move/up even if it leaves the element
//     try {
//       e.currentTarget.setPointerCapture(e.pointerId);
//     } catch {
//       /* older browsers */
//     }
//   };

//   const onPointerMove = (e) => {
//     if (!isDragging.current || dragStartX.current == null) return;
//     dragDeltaX.current = e.clientX - dragStartX.current;
//     // If they've moved more than a few px, treat this as a drag not a click
//     if (Math.abs(dragDeltaX.current) > 8) {
//       suppressClick.current = true;
//     }
//   };

//   const onPointerUp = (e) => {
//     if (!isDragging.current) return;
//     isDragging.current = false;
//     const delta = dragDeltaX.current;
//     dragStartX.current = null;
//     dragDeltaX.current = 0;

//     if (Math.abs(delta) > SWIPE_THRESHOLD) {
//       go(delta < 0 ? 1 : -1); // swipe left → next, swipe right → prev
//       pauseAutoplay();
//     }
//     try {
//       e.currentTarget.releasePointerCapture(e.pointerId);
//     } catch {
//       /* older browsers */
//     }
//     // Clear the click-suppression flag on the next tick so a genuine tap still opens the link
//     setTimeout(() => {
//       suppressClick.current = false;
//     }, 0);
//   };

//   const onPointerCancel = () => {
//     isDragging.current = false;
//     dragStartX.current = null;
//     dragDeltaX.current = 0;
//   };

//   // Cancel the anchor click if this was actually a drag/swipe
//   const handleSlideClick = (e) => {
//     if (suppressClick.current) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
//   };

//   const prev = () => {
//     go(-1);
//     pauseAutoplay();
//   };
//   const next = () => {
//     go(1);
//     pauseAutoplay();
//   };

//   return (
//     <div className="max-w-6xl mx-auto px-4 md:px-8 mt-8 md:mt-10">
//       <div
//         className="relative w-full aspect-[3/2] overflow-hidden fade-in-scale touch-pan-y select-none"
//         onPointerDown={onPointerDown}
//         onPointerMove={onPointerMove}
//         onPointerUp={onPointerUp}
//         onPointerCancel={onPointerCancel}
//         // Prevent the browser image-drag ghost on the container
//         onDragStart={(e) => e.preventDefault()}
//       >
//         {slides.map((slide, index) => {
//           const isActive = index === activeIndex;
//           return (
//             <a
//               key={slide.src}
//               href={slide.link}
//               target="_blank"
//               rel="noopener noreferrer"
//               onClick={handleSlideClick}
//               className={`slide ${isActive ? "active" : ""} block`}
//               aria-label={slide.alt}
//               aria-hidden={!isActive}
//               tabIndex={isActive ? 0 : -1}
//               draggable={false}
//               style={{ pointerEvents: isActive ? "auto" : "none" }}
//             >
//               <img
//                 src={slide.src}
//                 alt={slide.alt}
//                 className="w-full h-full object-cover select-none pointer-events-none"
//                 draggable={false}
//                 onDragStart={(e) => e.preventDefault()}
//                 onError={(e) => {
//                   e.target.style.background = "#f2f2f2";
//                   e.target.alt = `${slide.alt} (image not yet available)`;
//                 }}
//               />
//             </a>
//           );
//         })}

//         {/* Left arrow */}
//         <button
//           type="button"
//           onClick={prev}
//           onPointerDown={(e) => e.stopPropagation()}
//           aria-label="Previous slide"
//           className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10
//                      w-9 h-9 md:w-11 md:h-11
//                      flex items-center justify-center
//                      bg-white/70 hover:bg-white text-black
//                      backdrop-blur-sm
//                      rounded-full shadow-sm
//                      transition-all duration-300 hover:scale-110
//                      cursor-pointer"
//         >
//           <svg
//             width="16"
//             height="16"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             aria-hidden="true"
//           >
//             <polyline points="15 18 9 12 15 6" />
//           </svg>
//         </button>

//         {/* Right arrow */}
//         <button
//           type="button"
//           onClick={next}
//           onPointerDown={(e) => e.stopPropagation()}
//           aria-label="Next slide"
//           className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10
//                      w-9 h-9 md:w-11 md:h-11
//                      flex items-center justify-center
//                      bg-white/70 hover:bg-white text-black
//                      backdrop-blur-sm
//                      rounded-full shadow-sm
//                      transition-all duration-300 hover:scale-110
//                      cursor-pointer"
//         >
//           <svg
//             width="16"
//             height="16"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             aria-hidden="true"
//           >
//             <polyline points="9 18 15 12 9 6" />
//           </svg>
//         </button>
//       </div>

//       {/* Slide indicators */}
//       <div className="flex justify-center gap-2 mt-4 md:mt-6">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             type="button"
//             onClick={() => {
//               goTo(index);
//               pauseAutoplay();
//             }}
//             aria-label={`Go to slide ${index + 1}`}
//             className={`h-[2px] transition-all duration-500 cursor-pointer ${
//               index === activeIndex
//                 ? "w-8 bg-black"
//                 : "w-4 bg-black/30 hover:bg-black/60"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }







import { useEffect, useRef, useState } from "react";

const slides = [
  {
    src: "/images/Aigner_lifestyle_banner.jpg",
    alt: "AIGNER lifestyle",
    link: "https://www.aignermunich.com/",
    isAI: false,
  },
  {
    src: "/images/Aigner_product-only_banner-1.jpg",
    alt: "AIGNER product 1",
    link: "https://www.aignermunich.com/",
    isAI: true,
  },
  {
    src: "/images/Aigner_product-only_banner-2.jpg",
    alt: "AIGNER product 2",
    link: "https://www.aignermunich.com/",
    isAI: true,
  },
  {
    src: "/images/AIG_ALTO_AGP.jpg",
    alt: "AIGNER ALTO writing instrument",
    link: "https://www.aignermunich.com/",
    isAI: true,
  },
  {
    src: "/images/AG102_C02.jpg",
    alt: "AIGNER AG102 timepiece",
    link: "https://www.aignermunich.com/",
    isAI: true,
  },
];

const SLIDE_INTERVAL = 3000;
const DRAG_THRESHOLD = 8;   // px of movement before we consider it a drag
const SWIPE_THRESHOLD = 50; // px of net movement to actually change slide
const AUTOPLAY_PAUSE = 6000;

export default function Slideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);

  const dragStartX = useRef(null);
  const dragDeltaX = useRef(0);
  const isDragging = useRef(false);
  const pointerActive = useRef(false);
  const suppressClick = useRef(false);

  const go = (dir) => {
    setActiveIndex((prev) => (prev + dir + slides.length) % slides.length);
  };

  const goTo = (i) => setActiveIndex(i);

  const pauseAutoplay = () => setPausedUntil(Date.now() + AUTOPLAY_PAUSE);

  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() >= pausedUntil) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [pausedUntil]);

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragStartX.current = e.clientX;
    dragDeltaX.current = 0;
    pointerActive.current = true;
    isDragging.current = false;
    suppressClick.current = false;
  };

  const onPointerMove = (e) => {
    if (!pointerActive.current || dragStartX.current == null) return;
    dragDeltaX.current = e.clientX - dragStartX.current;

    if (!isDragging.current && Math.abs(dragDeltaX.current) > DRAG_THRESHOLD) {
      isDragging.current = true;
      suppressClick.current = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* older browsers */
      }
    }
  };

  const onPointerUp = (e) => {
    if (!pointerActive.current) return;
    pointerActive.current = false;

    const wasDrag = isDragging.current;
    const delta = dragDeltaX.current;
    isDragging.current = false;
    dragStartX.current = null;
    dragDeltaX.current = 0;

    if (wasDrag) {
      if (Math.abs(delta) > SWIPE_THRESHOLD) {
        go(delta < 0 ? 1 : -1);
        pauseAutoplay();
      }
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }
  };

  const onPointerCancel = () => {
    pointerActive.current = false;
    isDragging.current = false;
    dragStartX.current = null;
    dragDeltaX.current = 0;
  };

  const handleSlideClick = (e) => {
    if (suppressClick.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const prev = () => {
    go(-1);
    pauseAutoplay();
  };
  const next = () => {
    go(1);
    pauseAutoplay();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 mt-8 md:mt-10">
      <div
        className="relative w-full aspect-[3/2] overflow-hidden fade-in-scale touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onDragStart={(e) => e.preventDefault()}
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <a
              key={slide.src}
              // href={slide.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSlideClick}
              className={`slide ${isActive ? "active" : ""} block`}
              aria-label={slide.alt}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              draggable={false}
              style={{ pointerEvents: isActive ? "auto" : "none" }}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                onError={(e) => {
                  e.target.style.background = "#f2f2f2";
                  e.target.alt = `${slide.alt} (image not yet available)`;
                }}
              />

              {slide.isAI && (
              <div
                className="absolute bottom-3 md:bottom-4 right-0 -translate-x-1/2 z-[5]
                          flex items-center gap-1.5
                          px-2.5 py-1 md:px-3 md:py-1.5
                          bg-black/20 backdrop-blur-sm
                          text-white text-[9px] md:text-[10px]
                          font-futura tracking-[0.2em] uppercase
                          rounded-full
                          pointer-events-none
                          select-none"
                aria-hidden="true"
              >
                AI Generated
              </div>)}


            </a>
          );
        })}

        {/* Left arrow */}
        <button
          type="button"
          onClick={prev}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Previous slide"
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10
                     w-9 h-9 md:w-11 md:h-11
                     flex items-center justify-center
                     bg-white/70 hover:bg-white text-black
                     backdrop-blur-sm
                     rounded-full shadow-sm
                     transition-all duration-300 hover:scale-110
                     cursor-pointer"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Right arrow */}
        <button
          type="button"
          onClick={next}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Next slide"
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10
                     w-9 h-9 md:w-11 md:h-11
                     flex items-center justify-center
                     bg-white/70 hover:bg-white text-black
                     backdrop-blur-sm
                     rounded-full shadow-sm
                     transition-all duration-300 hover:scale-110
                     cursor-pointer"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Slide indicators */}
      <div className="flex justify-center gap-2 mt-4 md:mt-6">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => {
              goTo(index);
              pauseAutoplay();
            }}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-[2px] transition-all duration-500 cursor-pointer ${
              index === activeIndex
                ? "w-8 bg-black"
                : "w-4 bg-black/30 hover:bg-black/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}