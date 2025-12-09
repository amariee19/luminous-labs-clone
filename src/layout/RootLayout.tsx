import { Outlet } from "react-router";
import { NavbarDemo } from "../components/MainNavbar";
import Footer from "../components/Footer";
import DiscountBanner from "../components/DiscountBanner";
import { useState, useEffect } from "react";

const RootLayout = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Randomly decide whether to show the banner (50% chance)
    const shouldShow = Math.random() > 0.5;
    setShowBanner(shouldShow);
  }, []);

  const handleCloseBanner = () => {
    setShowBanner(false);
  };

  return (
    <div className="mt-0 bg-[#fcf8f1]">
      {showBanner && (
        <div className="fixed lg:top-0 left-0 right-0 z-50">
          <DiscountBanner onClose={handleCloseBanner} />
        </div>
      )}

      {/* Main container with max-width of 1400px */}
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-10">
        <NavbarDemo />
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};

export default RootLayout;
