import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#141518] to-[#08090B] border border-[#23252A] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="text-[#C6A66B] mb-2"
        >
          <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" />
          <line x1="24" y1="24" x2="24" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <line x1="24" y1="24" x2="31" y2="27" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-editorial text-sm text-[#F0EBDD] tracking-wider">CHRONOS</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
