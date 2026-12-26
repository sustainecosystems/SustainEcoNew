import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

/* Image with a visible fallback.
   If the file is missing or fails to load, show a branded block carrying the
   alt text instead of a blank gap, so the page never collapses silently. */
const Img = ({ src, alt = '', className = '', fallbackLabel, ...rest }) => {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Image unavailable'}
        className={`ph-block flex flex-col items-center justify-center gap-2 rounded-[14px] p-5 text-center text-[13px] ${className}`}
      >
        <ImageOff size={28} className="text-brand-600" aria-hidden="true" />
        <span className="max-w-[260px] leading-snug">
          {fallbackLabel || alt || 'Image to be added'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};

export default Img;
