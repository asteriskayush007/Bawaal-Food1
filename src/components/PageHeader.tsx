import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  indexLabel: string;
  eyebrow: string;
  titlePrefix: string;
  titleItalic: string;
  subtitle: string;
  onBackHome?: () => void;
}

export function PageHeader({
  indexLabel,
  eyebrow,
  titlePrefix,
  titleItalic,
  subtitle,
  onBackHome,
}: PageHeaderProps) {
  return (
    <div className="border-b border-white/10 bg-[#050505] pt-28 pb-12 sm:pt-32 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            className="mb-8 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#F3EBDD]/60 transition hover:text-white"
          >
            <ArrowLeft size={13} />
            <span>Back to Home</span>
          </button>
        )}

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3.5">
              <span className="font-mono text-xs text-[#315BFF]">
                {indexLabel}
              </span>
              <span className="h-[1px] w-10 bg-white/25" />
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.26em] text-[#F3EBDD]/70">
                {eyebrow}
              </span>
            </div>

            <h1 className="font-editorial text-5xl font-medium leading-[0.9] text-[#F3EBDD] sm:text-6xl lg:text-7xl">
              {titlePrefix}{' '}
              <span className="italic font-normal text-white">
                {titleItalic}
              </span>
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#F3EBDD]/65 sm:text-[0.95rem]">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
