import Image from "next/image";

const heroShowcaseImage = "/images/hero-showcase.webp";

type ShowcaseFrameProps = {
  chips: readonly string[];
};

export function ShowcaseFrame({ chips }: ShowcaseFrameProps) {
  return (
    <div className="panel relative overflow-hidden p-5 sm:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(36,87,214,0.12),transparent_38%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(36,87,214,0.34),transparent)]" />

      <div className="relative flex items-center justify-between border-b border-[color:var(--line)] pb-4">
        <div className="flex items-center gap-2">
          <span className="showcase-status-dot showcase-status-dot--pink showcase-status-dot--delay-0" />
          <span className="showcase-status-dot showcase-status-dot--amber showcase-status-dot--delay-1" />
          <span className="showcase-status-dot showcase-status-dot--green showcase-status-dot--delay-2" />
        </div>
      </div>

      <div className="relative mt-6 aspect-[3/2] overflow-hidden rounded-[24px] border border-[rgba(148,163,184,0.16)] bg-[linear-gradient(180deg,rgba(8,12,20,0.98),rgba(12,18,31,0.96))]">
        <HeroShowcaseArtwork />
      </div>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip}
            className="technical-pill border-[rgba(137,171,255,0.22)] bg-[linear-gradient(180deg,var(--brand),var(--brand-deep))] text-white shadow-[0_12px_24px_rgba(36,87,214,0.22)]"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

function HeroShowcaseArtwork() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Image
        src={heroShowcaseImage}
        alt="AEZA hero showcase illustration"
        fill
        priority
        className="object-contain"
        sizes="(min-width: 1024px) 42vw, 100vw"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(61,123,255,0.14),transparent_32%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,13,0.08),rgba(4,7,13,0.22))]" />
    </div>
  );
}
