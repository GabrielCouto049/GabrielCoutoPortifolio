import { ChevronLeft, ChevronRight } from "lucide-react";
import { twMerge } from "tailwind-merge";
import Button from "../shared/Button";

export default function Stepper({
  currPage,
  numOfProjects,
  setCurrPage,
  className = "",
  isMobile,
}: {
  numOfProjects: number;
  currPage: number;
  setCurrPage: React.Dispatch<React.SetStateAction<number>>;
  className?: string;
  isMobile: boolean;
}) {
  const numOfPages = Math.ceil(numOfProjects / (isMobile ? 3 : 6));

  if (numOfPages <= 1) return null;

  return (
    <nav
      aria-label="Paginação dos projetos"
      className={twMerge(
        "border-line bg-card gap-icon-text mx-auto flex w-fit max-w-full flex-wrap items-center justify-center rounded-full border p-1.5 shadow-sm shadow-shade",
        className,
      )}
    >
      <Button
        Icon={ChevronLeft}
        variant="secondary"
        onClick={() => setCurrPage(currPage <= 1 ? numOfPages : currPage - 1)}
      />

      <div className="gap-icon-text flex flex-wrap items-center justify-center">
        {Array.from({ length: numOfPages }, (_, index) => {
          const page = index + 1;
          const isActive = currPage === page;

          return (
            <button
              key={page}
              type="button"
              aria-label={`Página ${page}`}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setCurrPage(page)}
              className={`focus-visible:outline-brand-icon flex size-10 items-center justify-center rounded-full border text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 lg:size-11 ${
                isActive
                  ? "border-brand-icon bg-linear-to-b from-accent-600 to-accent-700 text-accent-50 shadow-md shadow-shade"
                  : "border-line-strong bg-card text-muted hover:border-brand-focus hover:bg-panel hover:text-brand"
              } `}
            >
              {page}
            </button>
          );
        })}
      </div>

      <Button
        Icon={ChevronRight}
        variant="secondary"
        onClick={() => setCurrPage(currPage >= numOfPages ? 1 : currPage + 1)}
      />
    </nav>
  );
}
