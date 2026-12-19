import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CREATIVE_PORTFOLIO } from "@/data/profile";
import { cn } from "@/lib/utils";

export type CreativeStudioBannerProps =
  | {
      variant: "compact";
      className?: string;
    }
  | {
      variant: "projects";
      className?: string;
    }
  | {
      variant: "services";
      onInquire?: (serviceId: "multimedia-design" | "digital-marketing") => void;
      className?: string;
    };

const PILL_BUTTON_CLASS =
  "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 font-creative text-xs font-semibold tracking-tight text-[#09142b] shadow-[4px_4px_0_#09142b] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:text-sm";

/**
 * Branded cobalt blueprint callout mirroring creative.markyisulat.dev
 * so creative & marketing redirects pop cleanly against the monochrome dev site.
 */
export function CreativeStudioBanner(props: CreativeStudioBannerProps) {
  if (props.variant === "compact") {
    return (
      <div
        className={cn(
          "creative-cobalt-surface font-creative flex flex-col justify-between gap-4 border-t border-[#09142b]/20 p-5 text-white sm:flex-row sm:items-center sm:px-7 sm:py-6",
          props.className,
        )}
      >
        <div className="space-y-2">
          <span className="inline-block rounded-full border border-white/30 bg-white/10 px-3 py-1 font-creative text-[10px] font-semibold uppercase tracking-widest text-white">
            Marked Media · Creative Studio
          </span>
          <p className="font-sans text-base font-bold tracking-tight text-white sm:text-lg">
            Explore my multimedia &amp; digital marketing work.
          </p>
        </div>

        <a
          href={CREATIVE_PORTFOLIO.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(PILL_BUTTON_CLASS, "self-start sm:self-center")}
        >
          <span>Visit {CREATIVE_PORTFOLIO.displayHost}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (props.variant === "projects") {
    return (
      <div
        className={cn(
          "creative-cobalt-surface font-creative border border-[#09142b]/20 p-7 text-white sm:p-10 lg:p-12",
          props.className,
        )}
      >
        <span className="inline-block rounded-full border border-white/30 bg-white/10 px-3 py-1 font-creative text-[10px] font-semibold uppercase tracking-widest text-white">
          Marked Media · Creative Studio
        </span>

        <h2 className="mt-4 font-sans text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          Multimedia, Brand Design &amp; Marketing
        </h2>

        <p className="mt-2.5 max-w-[46ch] font-creative text-sm leading-relaxed text-white/85 sm:text-base">
          Brand identity, packaging, apparel, posters, and campaigns — built to
          sell.
        </p>

        <div className="mt-6">
          <a
            href={CREATIVE_PORTFOLIO.workUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={PILL_BUTTON_CLASS}
          >
            <span>Open {CREATIVE_PORTFOLIO.displayHost}/work</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "creative-cobalt-surface font-creative border border-[#09142b]/20 p-6 text-white sm:p-8 lg:p-10",
        props.className,
      )}
    >
      <span className="inline-block rounded-full border border-white/30 bg-white/10 px-3 py-1 font-creative text-[10px] font-semibold uppercase tracking-widest text-white">
        Marked Media · Creative &amp; Marketing Studio
      </span>

      <h3 className="mt-4 font-sans text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
        Multimedia Design &amp; Digital Marketing
      </h3>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div
          id="multimedia-design"
          className="scroll-mt-24 rounded-xl border border-white/20 bg-[#09142b]/25 p-5 backdrop-blur-[2px]"
        >
          <p className="font-creative text-[10px] font-semibold uppercase tracking-widest text-white/75">
            01 / Design
          </p>
          <h4 className="mt-1.5 font-sans text-lg font-bold tracking-tight text-white">
            Multimedia Design
          </h4>
          <p className="mt-1.5 font-creative text-sm leading-relaxed text-white/85">
            Brand identities, product packaging, retail apparel, pubmats &amp;
            short-form motion.
          </p>
        </div>

        <div
          id="digital-marketing"
          className="scroll-mt-24 rounded-xl border border-white/20 bg-[#09142b]/25 p-5 backdrop-blur-[2px]"
        >
          <p className="font-creative text-[10px] font-semibold uppercase tracking-widest text-white/75">
            02 / Growth
          </p>
          <h4 className="mt-1.5 font-sans text-lg font-bold tracking-tight text-white">
            Digital Marketing
          </h4>
          <p className="mt-1.5 font-creative text-sm leading-relaxed text-white/85">
            Social media management, campaign creative, Klaviyo email ads &amp;
            conversion funnels.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={CREATIVE_PORTFOLIO.servicesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={PILL_BUTTON_CLASS}
        >
          <span>Visit Creative Studio</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>

        {props.onInquire && (
          <button
            type="button"
            onClick={() => props.onInquire?.("multimedia-design")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-2.5 font-creative text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:text-sm"
          >
            <span>Inquire here</span>
            <ArrowDown size={14} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
