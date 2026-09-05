import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Slideshow from "./components/Slideshow.jsx";
import WarrantyView from "./components/WarrantyView.jsx";
import ManualsView from "./components/ManualsView.jsx";
import RegistrationView from "./components/RegistrationView.jsx";

/**
 * Tab values:
 *   "home"         → default view (slideshow)
 *   "warranty"     → warranty category grid
 *   "manuals"      → manuals list
 *   "registration" → embedded JotForm
 *
 * All tabs are state-based — no reloads, no URL changes.
 * Clicking an already-active tab returns you to the slideshow.
 */
export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [warrantyCategory, setWarrantyCategory] = useState(null);

  const goHome = () => {
    setActiveTab("home");
    setWarrantyCategory(null);
  };

  const toggleTab = (tab) => {
    setActiveTab((prev) => (prev === tab ? "home" : tab));
    setWarrantyCategory(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        activeTab={activeTab}
        onLogoClick={goHome}
        onWarrantyClick={() => toggleTab("warranty")}
        onManualsClick={() => toggleTab("manuals")}
        onRegistrationClick={() => toggleTab("registration")}
      />

      <main className="flex-1 w-full">
        <div key={activeTab} className="fade-in-scale">
          {activeTab === "home" && <Slideshow />}
          {activeTab === "warranty" && (
            <WarrantyView
              selectedCategory={warrantyCategory}
              onSelectCategory={setWarrantyCategory}
              onBack={() => setWarrantyCategory(null)}
            />
          )}
          {/* {activeTab === "manuals" && <ManualsView />} */}
          {activeTab === "registration" && <RegistrationView />}
        </div>
      </main>

      <Footer />
    </div>
  );
}
