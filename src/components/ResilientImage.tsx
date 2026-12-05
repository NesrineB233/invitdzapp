import React, { useState } from 'react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EDE3] via-[#FAF6F0] to-[#EAE0D2] text-[#8C7A6B] p-4 text-center ${className}`}
        role="img"
        aria-label={alt || 'Aperçu invitation'}
      >
        <span className="font-serif-cormorant italic text-lg text-[#9E6E49]">
          {fallbackLabel || alt || 'InvitaDZ'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
