import { getImageDims, getTileVariant, getWebpSrcSet } from "@/lib/image-dims";

type Props = Omit<React.ComponentProps<"img">, "src"> & {
  src: string;
  /** Above the fold: load at once and first. Everything else is lazy. */
  priority?: boolean;
  /** Small square tile (label covers): serve the 640px copy. */
  tile?: boolean;
};

// Server component. Renders a self-hosted image as WebP, with a smaller copy
// for phones when scripts/optimize-images.mjs has made one, and the original
// JPEG/PNG as the fallback. Anything without a WebP copy is a plain <img>.
// The <picture> is `display: contents`, so layout classes on the image keep
// working as if the wrapper were not there.
export default function Picture({ src, priority, tile, sizes, alt, ...props }: Props) {
  const dims = getImageDims(src);
  const srcSet = tile ? getTileVariant(src) : getWebpSrcSet(src);
  const img = (
    // eslint-disable-next-line @next/next/no-img-element -- self-hosted images with their own pre-built variants
    <img
      src={src}
      alt={alt}
      width={dims?.width}
      height={dims?.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? undefined : "async"}
      {...props}
    />
  );
  if (!srcSet) return img;
  return (
    <picture className="contents">
      <source
        type="image/webp"
        srcSet={srcSet}
        sizes={srcSet.includes(" ") ? (sizes ?? "(max-width: 800px) 100vw, 760px") : undefined}
      />
      {img}
    </picture>
  );
}
