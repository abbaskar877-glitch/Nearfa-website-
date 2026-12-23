interface LearningPathsArtworkProps {
  title: string;
  milestones: readonly [string, string, string, string];
}

export function LearningPathsArtwork({ title, milestones }: LearningPathsArtworkProps) {
  return (
    <div
      className="w-full h-full min-h-[190px] rounded-2xl bg-[#FAF6F0] dark:bg-[#1E1916] p-6 flex flex-col justify-between shadow-warm-sm border border-[#DDD1C0]/60 dark:border-[#3D322B]"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between text-xs text-[#755846] dark:text-[#B9AA9B]">
        <span>{title}</span>
        <span className="tabular-nums">01 — 04</span>
      </div>

      <svg
        viewBox="0 0 360 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto my-2"
      >
        <path
          d="M28 92 C 95 92, 110 56, 178 56 C 242 56, 258 24, 330 24"
          className="stroke-[#DDD1C0] dark:stroke-[#4A3C33]"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />
        <path
          d="M28 92 C 95 92, 110 56, 178 56 C 216 56, 232 42, 254 33"
          className="stroke-[#4A3525] dark:stroke-[#D8B98E]"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <circle cx="28" cy="92" r="9" className="fill-[#4A3525] dark:fill-[#D8B98E]" />
        <circle cx="28" cy="92" r="3.5" className="fill-[#FAF6F0] dark:fill-[#1E1916]" />

        <circle cx="110" cy="70" r="8" className="fill-[#4A3525] dark:fill-[#D8B98E]" />
        <circle cx="110" cy="70" r="3" className="fill-[#FAF6F0] dark:fill-[#1E1916]" />

        <circle cx="178" cy="56" r="10" className="fill-[#5C4033] dark:fill-[#E8DFD5]" />
        <circle cx="178" cy="56" r="4" className="fill-[#FAF6F0] dark:fill-[#1E1916]" />

        <circle
          cx="254"
          cy="33"
          r="9"
          className="fill-[#EDE4D7] dark:fill-[#2B231E] stroke-[#4A3525] dark:stroke-[#D8B98E]"
          strokeWidth="2.5"
        />

        <circle
          cx="330"
          cy="24"
          r="8"
          className="fill-[#EDE4D7] dark:fill-[#2B231E] stroke-[#C7B6A0] dark:stroke-[#5C4B40]"
          strokeWidth="2"
        />
      </svg>

      <div className="flex items-center justify-between text-[13px] font-medium text-[#4A3525] dark:text-[#E8DFD5]">
        {milestones.map((step, index) => (
          <span
            key={step}
            className={index === milestones.length - 1 ? 'text-[#755846] dark:text-[#B9AA9B]' : ''}
          >
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}

interface ProgressRhythmArtworkProps {
  title: string;
  streakLabel: string;
  weekdays: readonly string[];
}

export function ProgressRhythmArtwork({
  title,
  streakLabel,
  weekdays,
}: ProgressRhythmArtworkProps) {
  const heights = [42, 58, 36, 74, 64, 88, 50];

  return (
    <div
      className="w-full rounded-2xl bg-[#FAF6F0] dark:bg-[#1E1916] p-6 flex flex-col justify-between gap-5 shadow-warm-sm border border-[#DDD1C0]/60 dark:border-[#3D322B]"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between text-xs text-[#755846] dark:text-[#B9AA9B]">
        <span>{title}</span>
        <span className="tabular-nums text-[#4A3525] dark:text-[#E8DFD5] font-medium">
          {streakLabel}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-2.5 items-end h-[96px]">
        {weekdays.map((label, index) => {
          const active = index < 6;
          return (
            <div key={`${label}-${index}`} className="flex flex-col items-center gap-2 h-full justify-end">
              <div
                className={`w-full rounded-lg transition-colors ${
                  active ? 'bg-[#4A3525] dark:bg-[#D8B98E]' : 'bg-[#DDD1C0] dark:bg-[#3D322B]'
                }`}
                style={{ height: `${heights[index]}%` }}
              />
              <span className="text-[11px] font-medium text-[#5C4033] dark:text-[#B9AA9B]">
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TelegramMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M21.2 4.4L2.9 11.5c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 10.9-6.9c.5-.3 1-.1.6.2l-8.8 8-0.3 4.8c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.5-1.6z"
        fill="currentColor"
      />
    </svg>
  );
}
