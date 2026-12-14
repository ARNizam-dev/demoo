"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackClassName?: string;
}

export function SafeImage({
  alt,
  className = "",
  fallbackClassName = "",
  fill,
  width,
  height,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gray-200 ${fill ? "absolute inset-0 h-full w-full" : ""} ${className} ${fallbackClassName}`}
      />
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      fill={fill}
      width={width}
      height={height}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
