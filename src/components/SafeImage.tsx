import React, { useState } from "react";
import { Building2 } from "lucide-react";

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  containerClassName?: string;
}

/**
 * Resilient image component with zero-broken-image fallback.
 * Renders a light architectural placeholder if an image fails to load.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = "",
  containerClassName = "",
  fallbackTitle,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-[#EEF2F6] text-[#0F2D4A] p-6 relative overflow-hidden bg-architectural-dots ${containerClassName}`}
      >
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-2.5 border border-[#B8862D]/40 shadow-sm">
          <Building2 className="w-6 h-6 text-[#B8862D]" />
        </div>
        <p className="text-xs font-heading font-semibold text-[#0F2D4A] text-center max-w-[220px] leading-tight">
          {fallbackTitle || alt || "RSPM Infrastructure"}
        </p>
        <span className="text-[10px] text-[#9A6E20] uppercase tracking-wider mt-1 font-medium">
          Architectural Visualization
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      referrerPolicy="no-referrer"
      className={className}
      {...props}
    />
  );
};
