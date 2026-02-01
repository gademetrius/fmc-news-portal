import Image from 'next/image';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  aspectRatio: '16/9' | '4/3' | '1/1';
}

// A simple utility to map aspect ratio strings to Tailwind classes
const aspectRatioClasses: Record<ResponsiveImageProps['aspectRatio'], string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
};

export function ResponsiveImage({ src, alt, aspectRatio }: ResponsiveImageProps) {
  return (
    <div className={`relative w-full ${aspectRatioClasses[aspectRatio]} overflow-hidden`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
}
