import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'eager',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDE4D7] via-[#F5EFE6] to-[#E3D7C6] dark:from-[#2C231D] dark:via-[#241D19] dark:to-[#1E1916] text-[#4A3525] dark:text-[#E8DFD5] p-6 text-center ${wrapperClassName}`}
      >
        <BookOpen className="h-9 w-9 stroke-[1.5] opacity-75" aria-hidden="true" />
        <span className="text-xs font-medium text-[#5C4033] dark:text-[#B9AA9B] max-w-[20ch] leading-relaxed">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EDE4D7] dark:bg-[#2B231E] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
