import { useEffect } from "react";

export default function AdSlot({ adSlot, displayName = "display", size = "banner", className = "" }) {
  useEffect(() => {
    // Push ad after mount
    const timer = setTimeout(() => {
      if (typeof window !== "undefined" && window.adsbygoogle) {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (e) {
          console.warn("AdSense push error:", e);
        }
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [adSlot]);

  const isRectangle = size === "rectangle";
  const sizeClass = isRectangle
    ? "w-full max-w-full min-w-0 min-h-[280px] mx-auto overflow-visible sm:max-w-[336px]"
    : "w-full max-w-full min-w-0 min-h-[90px] sm:min-h-[280px] mx-auto overflow-visible sm:max-w-[728px]";

  const clientId = "ca-pub-2402953735246121";

  return (
    <div className="w-full max-w-full min-w-0 overflow-visible flex flex-col items-center">
      <p className="text-xs text-gray-500 text-center mb-1">Advertisement</p>
      <ins 
        className={`adsbygoogle ${sizeClass} ${className}`}
        style={{ display: 'block', overflow: 'visible', maxWidth: '100%' }}
        data-ad-client={clientId}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      {/* pomanderplace{displayName} */}
    </div>
  );
}
