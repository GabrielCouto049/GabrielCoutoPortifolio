import { twMerge } from "tailwind-merge";

interface CornerMarksProps {
  className?: string;
}

const corner =
  "pointer-events-none absolute size-3 border-accent-600/40 dark:border-accent-400/40";

export default function CornerMarks({ className = "" }: CornerMarksProps) {
  return (
    <div
      aria-hidden="true"
      className={twMerge("pointer-events-none absolute", className)}
    >
      <span className={twMerge(corner, "top-0 left-0 border-t border-l")} />
      <span className={twMerge(corner, "top-0 right-0 border-t border-r")} />
      <span className={twMerge(corner, "right-0 bottom-0 border-r border-b")} />
      <span className={twMerge(corner, "bottom-0 left-0 border-b border-l")} />
    </div>
  );
}
