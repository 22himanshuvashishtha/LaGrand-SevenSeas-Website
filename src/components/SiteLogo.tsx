import Image from "next/image";
import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

interface SiteLogoProps {
  variant?: "navbar" | "footer";
}

export default function SiteLogo({ variant = "navbar" }: SiteLogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 transition-opacity hover:opacity-90 ${
        isFooter ? "text-white" : "text-foreground"
      }`}
      aria-label={`${SITE_NAME} home`}
    >
      <Image
        src="/images/icon.png"
        alt=""
        width={36}
        height={36}
        className="h-9 w-9 rounded-lg"
        priority={variant === "navbar"}
      />
      <span
        className={`text-xl font-bold tracking-tight ${
          isFooter ? "text-white" : "text-foreground"
        }`}
      >
        {SITE_NAME}
      </span>
    </Link>
  );
}
