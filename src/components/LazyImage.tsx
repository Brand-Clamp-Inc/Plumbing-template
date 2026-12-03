import { cn } from "@/lib/utils";
import { forwardRef, useCallback, useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/**
 * Drop-in <img> that shows a shimmer in its own box until the image loads.
 * The shimmer is a background on the <img> itself, so existing sizing,
 * positioning and rounding classes keep working without wrapper elements.
 * Defaults to lazy loading; pass loading="eager" for above-the-fold images.
 */
const LazyImage = forwardRef<HTMLImageElement, ImgHTMLAttributes<HTMLImageElement>>(
  ({ className, src, loading = "lazy", decoding = "async", onLoad, onError, ...props }, forwardedRef) => {
    const innerRef = useRef<HTMLImageElement | null>(null);
    // No src means no load event will ever fire, so never show a shimmer for it.
    const [settledSrc, setSettledSrc] = useState<string | undefined>(src ? undefined : src);
    const isLoading = Boolean(src) && settledSrc !== src;

    const setRef = useCallback(
      (node: HTMLImageElement | null) => {
        innerRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef],
    );

    // A cached image can finish before React attaches onLoad.
    useEffect(() => {
      const img = innerRef.current;
      if (img?.complete && src) setSettledSrc(src);
    }, [src]);

    return (
      <img
        ref={setRef}
        src={src}
        loading={loading}
        decoding={decoding}
        className={cn(className, isLoading && "img-shimmer")}
        aria-busy={isLoading || undefined}
        onLoad={(e) => {
          setSettledSrc(src);
          onLoad?.(e);
        }}
        onError={(e) => {
          setSettledSrc(src);
          onError?.(e);
        }}
        {...props}
      />
    );
  },
);
LazyImage.displayName = "LazyImage";

export default LazyImage;
