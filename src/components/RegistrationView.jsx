import { useEffect, useRef } from "react";

const FORM_ID = "242922420785357";
const FORM_URL = `https://form.jotform.com/${FORM_ID}`;
const HANDLER_SRC = "https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js";

/**
 * Warranty Registration page — embedded JotForm iframe.
 * Loads JotForm's embed handler script (only once, even if the page is
 * mounted/unmounted repeatedly) and wires it to this iframe so the form
 * auto-resizes as fields expand.
 */
export default function RegistrationView() {
  const iframeRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const attachHandler = () => {
      if (cancelled) return;
      if (typeof window.jotformEmbedHandler === "function") {
        window.jotformEmbedHandler(
          `iframe[id='JotFormIFrame-${FORM_ID}']`,
          "https://form.jotform.com/"
        );
      }
    };

    // If the script tag is already on the page (from a previous mount), reuse it.
    const existing = document.querySelector(`script[src="${HANDLER_SRC}"]`);
    if (existing) {
      // Already loaded (or in flight) — either way, try to attach immediately
      // and again on its load event in case it's still loading.
      attachHandler();
      existing.addEventListener("load", attachHandler);
      return () => {
        cancelled = true;
        existing.removeEventListener("load", attachHandler);
      };
    }

    // Otherwise inject the script once.
    const script = document.createElement("script");
    script.src = HANDLER_SRC;
    script.async = true;
    script.addEventListener("load", attachHandler);
    document.body.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener("load", attachHandler);
      // Deliberately do NOT remove the script tag — leaving it lets other
      // JotForm iframes on the site continue to work and prevents re-download
      // if the user comes back to this tab.
    };
  }, []);

  const handleIframeLoad = () => {
    // Match the original snippet's onload behaviour: scroll the parent to top.
    window.scrollTo(0, 0);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 md:px-8 mt-10 md:mt-16 pb-16 fade-in-up">
      {/* <h1 className="text-center text-2xl md:text-3xl lg:text-4xl font-futura font-bold tracking-[0.15em] uppercase mb-8 md:mb-12">
        Warranty Registration
      </h1> */}

      <div className="w-full">
        <iframe
          ref={iframeRef}
          id={`JotFormIFrame-${FORM_ID}`}
          title="AIGNER - 5 YEAR WARRANTY"
          src={FORM_URL}
          allow="geolocation; microphone; camera; fullscreen; payment"
          allowTransparency="true"
          frameBorder="0"
          scrolling="no"
          onLoad={handleIframeLoad}
          style={{
            minWidth: "100%",
            maxWidth: "100%",
            height: "539px",
            border: "none",
          }}
        />
      </div>
    </section>
  );
}
