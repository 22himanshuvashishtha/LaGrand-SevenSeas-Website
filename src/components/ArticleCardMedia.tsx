"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ARTICLE_FALLBACK_IMAGE,
  getArticleImageSrc,
  hasValidArticleImage,
} from "@/lib/article-images";

interface ArticleCardMediaProps {
  slug: string;
  src: string;
  alt: string;
  onImageFailed?: () => void;
}

export default function ArticleCardMedia({
  slug,
  src,
  alt,
  onImageFailed,
}: ArticleCardMediaProps) {
  const initialSrc = getArticleImageSrc(src);
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <Link
      href={`/post/${slug}`}
      className="relative block aspect-[16/10] overflow-hidden bg-neutral-100"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgSrc}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (imgSrc !== ARTICLE_FALLBACK_IMAGE) {
            setImgSrc(ARTICLE_FALLBACK_IMAGE);
            return;
          }
          setFailed(true);
          onImageFailed?.();
        }}
      />
      {!loaded && (
        <span className="sr-only">
          {hasValidArticleImage(src) ? "Loading image" : "Loading fallback image"}
        </span>
      )}
    </Link>
  );
}
