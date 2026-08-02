import Link from "next/link";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
  query?: Record<string, string>;
}

function buildHref(
  basePath: string,
  page: number,
  query?: Record<string, string>
): string {
  const params = new URLSearchParams(query);
  if (page > 1) {
    params.set("page", String(page));
  } else {
    params.delete("page");
  }
  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

function getVisiblePages(currentPage: number, totalPages: number, windowSize = 5) {
  if (totalPages <= windowSize) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  let start = Math.max(1, currentPage - Math.floor(windowSize / 2));
  let end = start + windowSize - 1;

  if (end > totalPages) {
    end = totalPages;
    start = totalPages - windowSize + 1;
  }

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export default function Pagination({
  basePath,
  currentPage,
  totalPages,
  query,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-4 pb-12 sm:px-6 lg:px-8"
    >
      <Link
        href={buildHref(basePath, currentPage - 1, query)}
        aria-disabled={currentPage <= 1}
        className={`rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors ${
          currentPage <= 1
            ? "pointer-events-none opacity-40"
            : "hover:bg-neutral-100"
        }`}
      >
        Previous
      </Link>

      <div className="flex items-center gap-1">
        {pages.map((page) => (
          <Link
            key={page}
            href={buildHref(basePath, page, query)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`min-w-10 rounded-lg px-3 py-2 text-center text-sm font-medium transition-colors ${
              page === currentPage
                ? "bg-accent text-white shadow-sm"
                : "border border-border hover:bg-neutral-100"
            }`}
          >
            {page}
          </Link>
        ))}
      </div>

      <Link
        href={buildHref(basePath, currentPage + 1, query)}
        aria-disabled={currentPage >= totalPages}
        className={`rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors ${
          currentPage >= totalPages
            ? "pointer-events-none opacity-40"
            : "hover:bg-neutral-100"
        }`}
      >
        Next
      </Link>

      <span className="w-full text-center text-xs text-muted sm:w-auto sm:pl-2">
        Page {currentPage} of {totalPages}
      </span>
    </nav>
  );
}
