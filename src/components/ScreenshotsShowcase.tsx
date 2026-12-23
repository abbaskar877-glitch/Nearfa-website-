import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { APP_SCREENSHOTS, type Language, type ScreenshotItem } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface ScreenshotsShowcaseProps {
  lang: Language;
  kicker: string;
  heading: string;
  subheading: string;
  hint: string;
  closePreviewLabel: string;
}

export function ScreenshotsShowcase({
  lang,
  kicker,
  heading,
  subheading,
  hint,
  closePreviewLabel,
}: ScreenshotsShowcaseProps) {
  const [selected, setSelected] = useState<ScreenshotItem | null>(null);

  useEffect(() => {
    if (!selected) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="screenshots"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 scroll-mt-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="text-xs font-medium text-[#755846] dark:text-[#C5B29E]">{kicker}</span>
          <h2 className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-bold leading-snug text-[#4A3525] dark:text-[#F3ECE3] [text-wrap:balance]">
            {heading}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#5C4033] dark:text-[#C9BBB0]">
            {subheading}
          </p>
        </div>
        <span className="text-xs text-[#755846] dark:text-[#B9AA9B] shrink-0">{hint}</span>
      </div>

      {/* Horizontal scrollable row on mobile, clean 3-column grid on desktop */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 -mx-5 px-5 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-7 md:overflow-visible">
        {APP_SCREENSHOTS.map((item) => (
          <article
            key={item.id}
            className="snap-center shrink-0 w-[272px] sm:w-[290px] md:w-auto rounded-3xl bg-[#EDE4D7] dark:bg-[#27201C] p-5 sm:p-6 shadow-warm-sm border border-[#DDD1C0]/70 dark:border-[#3D322B] flex flex-col gap-4"
          >
            {/* Minimalist warm mobile phone frame */}
            <button
              type="button"
              onClick={() => setSelected(item)}
              aria-label={`${item.title[lang]} — ${hint}`}
              className="group relative mx-auto w-full max-w-[244px] rounded-[2.1rem] bg-[#4A3525] dark:bg-[#14100E] p-[8px] shadow-warm-md ring-1 ring-[#342519]/15 dark:ring-[#E8DFD5]/10 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer text-start"
            >
              {/* Subtle top speaker / dynamic pill */}
              <div className="relative rounded-[1.65rem] overflow-hidden bg-[#FAF6F0] aspect-[9/17] flex flex-col">
                <div className="h-5 w-full bg-[#FAF6F0] flex items-center justify-center shrink-0">
                  <span className="h-1.5 w-14 rounded-full bg-[#4A3525]/18" aria-hidden="true" />
                </div>

                <div className="relative flex-1 min-h-0 bg-[#FAF6F0] flex items-center justify-center overflow-hidden">
                  <ResilientImage
                    src={item.src}
                    alt={item.alt[lang]}
                    loading="lazy"
                    wrapperClassName="w-full h-full bg-[#FAF6F0]"
                    className={`w-full h-full ${
                      item.fit === 'cover'
                        ? 'object-cover object-top'
                        : 'object-contain object-center px-1'
                    }`}
                  />
                </div>

                <div className="h-4 w-full bg-[#FAF6F0] flex items-center justify-center shrink-0">
                  <span className="h-1 w-16 rounded-full bg-[#4A3525]/22" aria-hidden="true" />
                </div>

                {/* Subtle zoom affordance on hover */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 end-3 h-8 w-8 rounded-full bg-[#4A3525]/85 text-[#FAF6F0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>

            <div className="flex flex-col gap-1 text-center pt-1">
              <h3 className="font-display text-base font-bold text-[#4A3525] dark:text-[#F3ECE3]">
                {item.title[lang]}
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C4033] dark:text-[#B9AA9B]">
                {item.caption[lang]}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Tap-to-enlarge screenshot lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1916]/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="screenshot-lightbox-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelected(null);
            }
          }}
        >
          <div className="relative w-full max-w-md rounded-3xl bg-[#FAF6F0] dark:bg-[#27201C] p-5 sm:p-6 shadow-warm-lg border border-[#DDD1C0] dark:border-[#3D322B] flex flex-col gap-4 max-h-[92vh]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <h3
                  id="screenshot-lightbox-title"
                  className="font-display text-lg font-bold text-[#4A3525] dark:text-[#F3ECE3]"
                >
                  {selected.title[lang]}
                </h3>
                <p className="text-xs text-[#5C4033] dark:text-[#B9AA9B]">
                  {selected.caption[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={closePreviewLabel}
                className="min-h-[44px] min-w-[44px] -mt-1 -me-1 rounded-xl flex items-center justify-center text-[#5C4033] dark:text-[#E8DFD5] hover:bg-[#EDE4D7] dark:hover:bg-[#352C26] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto rounded-2xl bg-[#FAF6F0] border border-[#DDD1C0]/70 dark:border-[#3D322B] flex items-center justify-center p-2">
              <img
                src={selected.src}
                alt={selected.alt[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[68vh] object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
