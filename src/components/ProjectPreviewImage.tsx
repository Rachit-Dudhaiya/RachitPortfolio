import React, { useEffect, useRef, useState } from 'react';

interface ProjectPreviewImageProps {
  src: string;
  alt: string;
  className?: string;
  draggable?: boolean;
  loading?: 'lazy' | 'eager';
}

/** Renders landscape project previews edge-to-edge (object-cover) and keeps portrait mobile screens uncropped. */
export const ProjectPreviewImage: React.FC<ProjectPreviewImageProps> = ({
  src,
  alt,
  className = '',
  draggable,
  loading,
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsPortrait(img.naturalHeight > img.naturalWidth);
    } else {
      setIsPortrait(false);
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      draggable={draggable}
      onLoad={(e) => {
        const { naturalWidth, naturalHeight } = e.currentTarget;
        setIsPortrait(naturalHeight > naturalWidth);
      }}
      className={`w-full h-full ${
        isPortrait ? 'object-contain bg-[#f7efe8]' : 'object-cover object-center'
      } ${className}`.trim()}
    />
  );
};

export default ProjectPreviewImage;
