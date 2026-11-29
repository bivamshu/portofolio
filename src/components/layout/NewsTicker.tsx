
import { TICKER_ITEMS } from "../../data/ticker";

export default function NewsTicker() {
  return (
    <div className="flex items-center overflow-hidden bg-[var(--color-ink)] py-2">

      {/* Burgundy label */}
      <div className="z-10 mr-2 flex-shrink-0 bg-[var(--color-burgundy)] px-4 py-0.5">
        <span className="font-ui text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-paper-light)]">
          Latest
        </span>
      </div>

      {/* Scrolling content window */}
      <div className="flex-1 overflow-hidden">
        <div className="ticker-track flex w-max">

          {/* First copy */}
          <div className="ticker-group flex flex-shrink-0 items-center">
            {TICKER_ITEMS.map((item, index) => (
              <span
                key={`first-${index}`}
                className="flex flex-shrink-0 items-center whitespace-nowrap"
              >
                <span className="font-display text-sm text-[var(--color-paper-light)]">
                  {item}
                </span>

                <span className="mx-8 text-[var(--color-paper-light)]/30">
                  ✦
                </span>
              </span>
            ))}
          </div>

          {/* Duplicate copy for continuous animation */}
          <div
            className="ticker-group flex flex-shrink-0 items-center"
            aria-hidden="true"
          >
            {TICKER_ITEMS.map((item, index) => (
              <span
                key={`second-${index}`}
                className="flex flex-shrink-0 items-center whitespace-nowrap"
              >
                <span className="font-display text-sm text-[var(--color-paper-light)]">
                  {item}
                </span>

                <span className="mx-8 text-[var(--color-paper-light)]/30">
                  ✦
                </span>
              </span>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
