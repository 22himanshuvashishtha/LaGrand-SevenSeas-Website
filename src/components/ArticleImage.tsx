"use client";

import { useState } from "react";
import {
  ARTICLE_FALLBACK_IMAGE,
  getArticleImageSrc,
} from "@/lib/article-images";

interface ArticleImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Hide the image area entirely if both primary and fallback fail */
  hideOnFailure?: boolean;
}

export default function ArticleImage({
  src,
  alt,
  className = "",
  priority = false,
  hideOnFailure = false,
}: ArticleImageProps) {
  const [imgSrc, setImgSrc] = useState(() => getArticleImageSrc(src));
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (hideOnFailure && failed) {
    return null;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={alt}
      className={`${className} ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (imgSrc !== ARTICLE_FALLBACK_IMAGE) {
          setImgSrc(ARTICLE_FALLBACK_IMAGE);
          return;
        }
        setFailed(true);
      }}
    />
  );
}
