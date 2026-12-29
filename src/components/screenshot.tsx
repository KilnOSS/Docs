import { ImageZoom } from '@/components/image-zoom';

type ScreenshotProps = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export function Screenshot({ src, alt, caption, width, height }: ScreenshotProps) {
  return (
    <figure className="not-prose my-7">
      <ImageZoom
        src={src}
        alt={alt}
        caption={caption}
        width={width}
        height={height}
        className="h-auto w-full rounded-xl border border-fd-border bg-fd-card shadow-sm"
      />
      <figcaption className="mt-2.5 text-center text-xs leading-relaxed text-fd-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}
