import { useEffect, useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  ExternalLink,
  PlusSquare,
  Share,
  X,
} from 'lucide-react';
import { isValidHttpUrl } from '../config/appConfig';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface IosInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  iosPwaUrl: string;
  version: string;
  lang: Language;
}

export function IosInstallModal({
  isOpen,
  onClose,
  iosPwaUrl,
  version,
  lang,
}: IosInstallModalProps) {
  const [copied, setCopied] = useState(false);
  const copy = TRANSLATIONS[lang].iosModal;

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const validUrl = isValidHttpUrl(iosPwaUrl);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(iosPwaUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const icons = [Compass, Share, PlusSquare];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#342519]/45 dark:bg-black/70 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ios-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#FAF6F0] dark:bg-[#27201C] text-[#342519] dark:text-[#E8DFD5] shadow-warm-lg border border-transparent dark:border-[#3D322B] max-h-[90vh] overflow-y-auto">
        <div
          className="sm:hidden w-10 h-1.5 rounded-full bg-[#DDD1C0] dark:bg-[#4A3C33] mx-auto mt-3"
          aria-hidden="true"
        />

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[#755846] dark:text-[#B9AA9B]">
                {copy.kickerPrefix} {version}
              </span>
              <h2
                id="ios-modal-title"
                className="font-display text-2xl font-bold text-[#4A3525] dark:text-[#F3ECE3] leading-snug"
              >
                {copy.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeAria}
              className="min-h-[44px] min-w-[44px] -mt-1 -me-1 flex items-center justify-center rounded-xl text-[#5C4033] dark:text-[#E8DFD5] hover:bg-[#EDE4D7] dark:hover:bg-[#352C26] transition-colors cursor-pointer shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="text-sm leading-relaxed text-[#5C4033] dark:text-[#C9BBB0]">
            {copy.intro}
          </p>

          <ol className="flex flex-col divide-y divide-[#DDD1C0] dark:divide-[#3D322B]">
            {copy.steps.map((step, index) => {
              const Icon = icons[index] ?? Compass;
              return (
                <li key={step.number} className="flex items-start gap-4 py-4 first:pt-1 last:pb-1">
                  <div className="h-11 w-11 rounded-2xl bg-[#EDE4D7] dark:bg-[#332A24] text-[#4A3525] dark:text-[#E8DFD5] flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs text-[#755846] dark:text-[#B9AA9B] tabular-nums">
                        {step.number}
                      </span>
                      <h3 className="text-[15px] font-semibold text-[#4A3525] dark:text-[#F3ECE3]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5C4033] dark:text-[#C9BBB0]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col gap-3 pt-2 border-t border-[#DDD1C0] dark:border-[#3D322B]">
            <div className="flex items-center justify-between gap-2 text-xs text-[#755846] dark:text-[#B9AA9B]">
              <span>{copy.directLinkLabel}</span>
              <span
                className="font-mono text-[#4A3525] dark:text-[#E8DFD5] truncate max-w-[230px]"
                dir="ltr"
              >
                {iosPwaUrl}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {validUrl ? (
                <a
                  href={iosPwaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#4A3525] hover:bg-[#5C4033] dark:bg-[#E8DFD5] dark:hover:bg-[#FAF6F0] text-[#FAF6F0] dark:text-[#1E1916] text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.openLink}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#DDD1C0] dark:bg-[#352C26] text-[#755846] dark:text-[#9C8D7E] text-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-not-allowed"
                >
                  <span>{copy.unconfigured}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#EDE4D7] hover:bg-[#E3D7C6] dark:bg-[#352C26] dark:hover:bg-[#423730] text-[#4A3525] dark:text-[#E8DFD5] text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{copy.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{copy.copyLink}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
