export default function Header({
  activeTab,
  onLogoClick,
  onWarrantyClick,
  onManualsClick,
  onRegistrationClick,
}) {
  const isWarranty = activeTab === "warranty";
  const isManuals = activeTab === "manuals";
  const isRegistration = activeTab === "registration";

  const tabBase =
    "w-full py-4 md:py-5 text-center text-xs sm:text-sm md:text-[15px] tracking-[0.22em] uppercase transition-all duration-300 cursor-pointer font-futura select-none flex items-center justify-center";

  return (
    <header className="w-full">
      {/* Logo */}
      <div
        className="flex justify-center pt-8 md:pt-12 pb-6 md:pb-10 cursor-pointer"
        onClick={onLogoClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onLogoClick();
          }
        }}
        aria-label="AIGNER — go to home"
      >
        <img
          src="/images/AIG_LOGO_BLACK.svg"
          alt="AIGNER"
          className="h-14 sm:h-16 md:h-20 w-auto transition-transform duration-500 hover:scale-105"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "block";
          }}
        />
        <div
          style={{ display: "none" }}
          className="text-3xl md:text-4xl font-futura tracking-[0.3em] font-light"
        >
          AIGNER
        </div>
      </div>

      {/* Tabs */}
      <nav className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          <button
            type="button"
            onClick={onWarrantyClick}
            className={`${tabBase} ${
              isWarranty
                ? "bg-[var(--color-aigner-gray)] text-white"
                : "bg-[var(--color-aigner-light)] text-black hover:bg-[#e5e5e5]"
            }`}
            aria-pressed={isWarranty}
          >
            Warranty & Manuals
          </button>

          {/* <button
            type="button"
            onClick={onManualsClick}
            className={`${tabBase} ${
              isManuals
                ? "bg-[var(--color-aigner-gray)] text-white"
                : "bg-[var(--color-aigner-light)] text-black hover:bg-[#e5e5e5]"
            }`}
            aria-pressed={isManuals}
          >
            Manuals
          </button> */}

          <button
            type="button"
            onClick={onRegistrationClick}
            className={`${tabBase} ${
              isRegistration
                ? "bg-[var(--color-aigner-gray)] text-white"
                : "bg-[var(--color-aigner-light)] text-black hover:bg-[#e5e5e5]"
            }`}
            aria-pressed={isRegistration}
          >
            Warranty Extension
          </button>
        </div>
      </nav>
    </header>
  );
}
