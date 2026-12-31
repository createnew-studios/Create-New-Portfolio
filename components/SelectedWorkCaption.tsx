// Shared Selected Works caption: category, project name and concise project credits.
// Keep this presentation separate from the media, carousel and modal behavior.
import cardStyles from "./selectedWorkCard.module.css";

type SelectedWorkCaptionProps = {
  title: string;
  category: string;
  client: string;
  contribution: string;
};

export default function SelectedWorkCaption({
  title,
  category,
  client,
  contribution,
}: SelectedWorkCaptionProps) {
  return (
    <span className={`${cardStyles.caption} block`}>
      {/* Category uses the existing studio accent; title remains the visual focus. */}
      <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFD3AE] md:text-xs">
        {category}
      </span>
      <span className="mt-1.5 block text-lg font-semibold leading-snug tracking-tight text-[#F4EFE6] md:text-xl">
        {title}
      </span>

      {/* Two-column metadata with natural wrapping on smaller screens. */}
      <span className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-3">
        <span className="block min-w-0">
          <span className="block text-[10px] font-medium uppercase tracking-wider text-[#A9C0BB] md:text-[11px]">
            Client
          </span>
          <span className="mt-1 block break-words text-sm font-medium leading-snug text-[#F4EFE6]">
            {client}
          </span>
        </span>
        <span className="block min-w-0">
          <span className="block text-[10px] font-medium uppercase tracking-wider text-[#A9C0BB] md:text-[11px]">
            Contribution
          </span>
          <span className="mt-1 block break-words text-sm font-medium leading-snug text-[#F4EFE6]">
            {contribution}
          </span>
        </span>
      </span>
    </span>
  );
}
