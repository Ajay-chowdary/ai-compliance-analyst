import { Emoji } from "@/components/ui/emoji";

type IllustrationProps = {
  className?: string;
};

function DocumentFace({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx - 6} cy={cy - 2} r="2" fill="#2C302E" />
      <circle cx={cx + 6} cy={cy - 2} r="2" fill="#2C302E" />
      <path d={`M${cx - 5} ${cy + 6} Q${cx} ${cy + 10} ${cx + 5} ${cy + 6}`} stroke="#2C302E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function DocumentMagnifier({ className = "h-32 w-32" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="100" cy="20" r="6" fill="#F0D78C" opacity="0.8" />
      <path d="M18 30 L22 26 M102 90 L106 86" stroke="#E8927C" strokeWidth="2" strokeLinecap="round" />
      <rect x="28" y="18" width="52" height="68" rx="8" fill="#F4C9A8" stroke="#5C6B5D" strokeWidth="2" />
      <line x1="38" y1="50" x2="70" y2="50" stroke="#EDE6DA" strokeWidth="2" strokeLinecap="round" />
      <line x1="38" y1="62" x2="66" y2="62" stroke="#EDE6DA" strokeWidth="2" strokeLinecap="round" />
      <line x1="38" y1="74" x2="58" y2="74" stroke="#EDE6DA" strokeWidth="2" strokeLinecap="round" />
      <DocumentFace cx={54} cy={38} />
      <circle cx="72" cy="72" r="18" fill="#F9F8F6" stroke="#F0D78C" strokeWidth="3" />
      <line x1="84" y1="84" x2="98" y2="98" stroke="#D4A373" strokeWidth="4" strokeLinecap="round" />
      <circle cx="72" cy="72" r="6" fill="#9BB59A" opacity="0.5" />
    </svg>
  );
}

export function ReviewAssistant({ className = "h-32 w-32" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="18" cy="24" r="5" fill="#9BB59A" opacity="0.6" />
      <circle cx="104" cy="100" r="7" fill="#F0D78C" opacity="0.7" />
      <rect x="30" y="16" width="60" height="78" rx="8" fill="#EDE6DA" stroke="#5C6B5D" strokeWidth="2" />
      <rect x="42" y="10" width="36" height="12" rx="4" fill="#9BB59A" />
      <rect x="40" y="34" width="10" height="10" rx="2" fill="#5C6B5D" />
      <path d="M56 39 L60 43 L68 35" stroke="#5C6B5D" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1="74" y1="39" x2="82" y2="39" stroke="#C68767" strokeWidth="2" strokeLinecap="round" />
      <rect x="40" y="52" width="10" height="10" rx="2" fill="#5C6B5D" />
      <path d="M56 57 L60 61 L68 53" stroke="#5C6B5D" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="40" y="70" width="10" height="10" rx="2" stroke="#E8927C" strokeWidth="2" fill="none" />
      <circle cx="88" cy="88" r="14" fill="#F4C9A8" opacity="0.5" />
      <path d="M82 88 L86 92 L94 82" stroke="#5C6B5D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <DocumentFace cx={60} cy={28} />
    </svg>
  );
}

export function ComplianceChecklist({ className = "h-36 w-36" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <circle cx="120" cy="28" r="8" fill="#F0D78C" opacity="0.8" />
      <path d="M16 100 L20 96 M124 60 L128 56" stroke="#E8927C" strokeWidth="2" strokeLinecap="round" />
      <rect x="24" y="20" width="56" height="72" rx="8" fill="#F4C9A8" stroke="#5C6B5D" strokeWidth="2" />
      <DocumentFace cx={52} cy={38} />
      <line x1="34" y1="56" x2="66" y2="56" stroke="#EDE6DA" strokeWidth="2" strokeLinecap="round" />
      <line x1="34" y1="68" x2="62" y2="68" stroke="#EDE6DA" strokeWidth="2" strokeLinecap="round" />
      <line x1="34" y1="80" x2="58" y2="80" stroke="#EDE6DA" strokeWidth="2" strokeLinecap="round" />
      <rect x="88" y="44" width="36" height="48" rx="8" fill="#9BB59A" fillOpacity="0.35" stroke="#5C6B5D" strokeWidth="2" />
      <rect x="94" y="52" width="8" height="8" rx="2" fill="#5C6B5D" />
      <path d="M106 56 L110 60 L118 50" stroke="#5C6B5D" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="52" cy="108" r="16" fill="#F0D78C" opacity="0.5" />
      <path d="M46 108 L50 112 L58 102" stroke="#5C6B5D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

type PipelineStep = {
  label: string;
  emoji: string;
  tint: string;
};

function PipelineVisual({ steps, title }: { steps: PipelineStep[]; title: string }) {
  return (
    <div className="cartoon-panel p-5" aria-hidden="true">
      <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-olive">
        <Emoji symbol="✨" size="sm" decorative />
        {title}
      </p>
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 md:gap-3">
        {steps.map((step, index) => (
          <div key={step.label} className="flex items-center gap-2 sm:gap-3">
            <div className="flex flex-col items-center gap-1.5">
              <div className={`flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-card ${step.tint}`}>
                <Emoji symbol={step.emoji} size="md" decorative />
              </div>
              <span className="max-w-[5rem] text-center text-[10px] font-semibold leading-tight text-ink/70 sm:max-w-none sm:text-xs">
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 ? (
              <span className="hidden text-lg text-olive sm:inline" aria-hidden="true">
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function IngestionPipeline({ className = "" }: IllustrationProps) {
  const steps: PipelineStep[] = [
    { label: "Upload", emoji: "📤", tint: "border-peach/50 bg-peach/30" },
    { label: "Chunk", emoji: "🧩", tint: "border-sage/50 bg-sage/25" },
    { label: "Embed", emoji: "✨", tint: "border-sunshine/50 bg-sunshine/30" },
    { label: "Retrieve", emoji: "🔍", tint: "border-coral/40 bg-coral/20" }
  ];

  return (
    <div className={className}>
      <PipelineVisual steps={steps} title="Ingestion pipeline" />
    </div>
  );
}

export function EvalPipeline({ className = "" }: IllustrationProps) {
  const steps: PipelineStep[] = [
    { label: "Test cases", emoji: "🧪", tint: "border-sage/50 bg-sage/25" },
    { label: "Ask API", emoji: "💬", tint: "border-peach/50 bg-peach/30" },
    { label: "Score", emoji: "📊", tint: "border-sunshine/50 bg-sunshine/30" },
    { label: "Report", emoji: "📋", tint: "border-coral/40 bg-coral/20" }
  ];

  return (
    <div className={className}>
      <PipelineVisual steps={steps} title="Evaluation pipeline" />
    </div>
  );
}

export function StampedDocument({ className = "h-10 w-10" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="8" y="6" width="20" height="26" rx="4" fill="#F4C9A8" stroke="#5C6B5D" strokeWidth="1.5" />
      <circle cx="14" cy="14" r="1" fill="#2C302E" />
      <circle cx="22" cy="14" r="1" fill="#2C302E" />
      <path d="M13 18 Q18 20 23 18" stroke="#2C302E" strokeWidth="1" fill="none" />
      <circle cx="28" cy="26" r="8" fill="#E8927C" opacity="0.35" stroke="#A75D4D" strokeWidth="1.5" />
      <text x="28" y="29" textAnchor="middle" fontSize="5" fill="#A75D4D" fontWeight="bold">
        !
      </text>
    </svg>
  );
}

export function DecorativeBlobs({ className = "" }: IllustrationProps) {
  return (
    <svg className={`pointer-events-none fixed inset-0 -z-10 h-full w-full ${className}`} aria-hidden="true">
      <circle cx="10%" cy="15%" r="80" fill="#F4C9A8" fillOpacity="0.15" />
      <circle cx="90%" cy="20%" r="60" fill="#9BB59A" fillOpacity="0.12" />
      <circle cx="85%" cy="85%" r="100" fill="#F0D78C" fillOpacity="0.1" />
      <circle cx="5%" cy="80%" r="70" fill="#E8927C" fillOpacity="0.08" />
    </svg>
  );
}
