import React, { useCallback, useEffect, useRef, useState } from "react";
import Image, { ImageProps } from "next/image";

type SmartImageProps = ImageProps & {
  skeletonClassName?: string;
};

/**
 * next/image with a skeleton placeholder.
 * The skeleton sits under the image, so it is visible only while the
 * image is still loading and can never block it (even without JS).
 */
function SmartImage({ skeletonClassName, onLoad, onError, ...imageProps }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imageNode = useRef<HTMLImageElement | null>(null);

  const checkComplete = useCallback(() => {
    const node = imageNode.current;
    if (node && node.complete && node.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  // If the image finished loading before hydration, onLoad never fires.
  // The ref check and the mount effect catch that case.
  const imageRef = useCallback(
    (node: HTMLImageElement | null) => {
      imageNode.current = node;
      checkComplete();
    },
    [checkComplete]
  );

  useEffect(() => {
    checkComplete();
  }, [checkComplete]);

  const wrapperClass = [
    "smart-image",
    loaded ? "smart-image-loaded" : "",
    skeletonClassName || "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={wrapperClass}>
      <span className="smart-image-skeleton" aria-hidden="true" />
      <Image
        {...imageProps}
        ref={imageRef}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setLoaded(true);
          onError?.(event);
        }}
      />
    </span>
  );
}

export default SmartImage;
