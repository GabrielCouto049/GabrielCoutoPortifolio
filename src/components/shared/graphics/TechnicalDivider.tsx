import { twMerge } from "tailwind-merge";

interface TechnicalDividerProps {
  className?: string;
}

export default function TechnicalDivider({
  className = "",
}: TechnicalDividerProps) {
  return (
    <div aria-hidden="true" className={twMerge("container-page", className)}>
      <div className="text-base-300 dark:text-base-700 flex items-center gap-2">
        <span className="text-[0.7rem] leading-none select-none">+</span>
        <span className="technical-rule" />
        <span className="text-[0.7rem] leading-none select-none">+</span>
      </div>
    </div>
  );
}
