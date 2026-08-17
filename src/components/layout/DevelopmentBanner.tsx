import { X } from "lucide-react";
import { useEffect, useState } from "react";

export default function DevelopmentBanner() {
  const [isVisible, setIsVisible] = useState(true);

  // Check if user has dismissed the banner before (using localStorage)
  useEffect(() => {
    const dismissed = localStorage.getItem("dev-banner-dismissed");
    if (dismissed === "true") {
      setIsVisible(false);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem("dev-banner-dismissed", "true");
  };

  if (!isVisible) return null;

  return (
    <div className="w-full bg-primary/10 border-b border-primary/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-3 flex-1">
          <span className="text-base">🚧</span>
          <p className="text-xs md:text-sm font-ibm-plex-mono text-primary/90 flex-1">
            Site under development — Some features may not work as expected
          </p>
        </div>
        <button
          onClick={handleDismiss}
          className="ml-4 p-1 hover:bg-primary/10 rounded-full transition-all duration-200 shrink-0 text-primary/70 hover:text-primary"
          aria-label="Dismiss development banner"
          type="button"
        >
          <X className="w-3.5 h-3.5 md:w-4 md:h-4"/>
        </button>
      </div>
    </div>
  );
}
