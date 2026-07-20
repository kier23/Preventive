interface ImagePlaceholderProps {
  label: string;
  className?: string;
  rounded?: string;
}

/**
 * Drop-in placeholder for real photography.
 * Replace usages of this component with <img src="..." /> once
 * final assets are ready — the `label` prop documents what should go there.
 */
export default function ImagePlaceholder({
  label,
  className = "",
  rounded = "rounded-2xl",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center border-2 border-dashed border-forest-600/30 bg-sage-50 text-forest-700/60 ${rounded} ${className}`}
    >
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <span className="text-xs font-medium leading-tight">{label}</span>
      </div>
    </div>
  );
}
