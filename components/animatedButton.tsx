// Shared animated call-to-action link.
import { ArrowRight } from "lucide-react";
import type { MouseEventHandler } from "react";

type AnimatedButtonProps = {
  text: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  variant?: "chat" | "projects";
};

// Shared rolling-text CTA. Chat retains its original size and destination;
// the Selected Works button uses the same motion with its existing pill shape.
export default function AnimatedButton({
  text,
  href = "https://wa.me/917061665034",
  onClick,
  variant = "chat",
}: AnimatedButtonProps) {
  const external = variant === "chat";
  const projects = variant === "projects";
  return (
    <div className={projects ? "inline-block shrink-0 overflow-hidden rounded-full" : "inline-block overflow-hidden rounded-xl"}>
      <a
        target={external ? "_blank" : undefined}
        href={href}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        aria-label={text}
        className={`group bg-[#FFD3AE] hover:bg-[#F4EFE6] text-[#071E23] font-medium shadow-lg transition-all duration-200 relative inline-block ${projects ? "px-4 py-3 text-sm md:px-5 md:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#071E23]" : "px-4 py-2 text-sm"}`}
      >
        <div className="overflow-hidden text-nowrap" aria-hidden="true">
          <span className="pt-1 flex relative transition-transform duration-600 group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
            {text}
            <span className="pl-1 transform rotate-320">
              <ArrowRight size={22} />
            </span>
          </span>

          <span className="absolute inset-0 flex items-center justify-center transition-transform duration-600 translate-y-full group-hover:translate-y-0 motion-reduce:transition-none motion-reduce:group-hover:translate-y-full">
            {text}
            <span className="pl-1">
              <ArrowRight size={20} />
            </span>
          </span>
        </div>
      </a>
    </div>
  );
}
