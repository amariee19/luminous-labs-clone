import { X } from "lucide-react";

interface DiscountBannerProps {
  onClose: () => void;
}

const DiscountBanner = ({ onClose }: DiscountBannerProps) => {
  return (
    <div className="lg:mt-0 relative">
      <img
        src="https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/686653b6258546b44cfc6931_banner-bg-4.webp"
        alt="discount-banner"
        className="w-screen h-14 object-cover"
      />
      <div className="flex w-full justify-between items-center px-4 absolute lg:top-2 top-2">
        <div className="flex items-center gap-2 flex-1">
          <p className="text-xs sm:text-sm font-semibold text-white">
            Live longer, feel stronger. Kini helps support healthy aging.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-3xl border border-pink-50 text-pink-50 text-xs sm:text-sm transition duration-100 hover:text-black hover:bg-white">
            Meet Kini
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition duration-200 text-pink-50 hover:text-white"
            aria-label="Close banner"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default DiscountBanner
