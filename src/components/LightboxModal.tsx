import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/studioData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface LightboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onBookSimilar: (consultationType: string, projectTitle: string) => void;
}

export function LightboxModal({
  project,
  onClose,
  onPrev,
  onNext,
  onBookSimilar,
}: LightboxModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0E10]/92 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col lg:flex-row w-full max-w-[1280px] max-h-[92vh] bg-[#F5F5F2] text-[#141517] overflow-hidden rounded-[6px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-right Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project viewer"
          className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 bg-[#141517]/85 text-[#F5F5F2] hover:bg-[#141517] rounded-[4px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F2]"
        >
          <X size={18} strokeWidth={1.75} />
        </button>

        {/* Left: High-Resolution Photograph */}
        <div className="relative lg:w-[62%] bg-[#141517] flex items-center justify-center shrink-0 min-h-[260px] lg:min-h-[580px]">
          <ArchitecturalImage
            src={project.image}
            alt={project.title}
            fallbackTitle={project.title}
            loading="eager"
            className="w-full h-[38vh] sm:h-[46vh] lg:h-full max-h-[84vh] object-cover"
          />

          {/* Prev / Next Controls */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 bg-[#141517]/80 hover:bg-[#141517] text-[#F5F5F2] rounded-[4px] transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="tabular-nums-mono text-[12px] tracking-wider text-[#F5F5F2] bg-[#141517]/75 px-3 py-1.5 rounded-[4px]">
              {project.index} / 06
            </span>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 bg-[#141517]/80 hover:bg-[#141517] text-[#F5F5F2] rounded-[4px] transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Right: Architectural Project Monograph */}
        <div className="lg:w-[38%] overflow-y-auto p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#52565E] mb-3 pr-10">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
            </div>

            <h2
              id="lightbox-project-title"
              className="font-display-editorial text-[30px] md:text-[34px] leading-[1.12] font-medium text-[#141517] text-balance-headline mb-4"
            >
              {project.title}
            </h2>

            <p className="text-[14px] leading-[1.65] text-[#52565E] mb-6">
              {project.brief}
            </p>

            {/* Specifications Grid */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-5 border-y border-[#DCDBD4] mb-6 text-[13px]">
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Location</dt>
                <dd className="font-medium text-[#141517]">{project.location}</dd>
              </div>
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Built Area</dt>
                <dd className="tabular-nums-mono font-medium text-[#141517]">{project.areaSqFt}</dd>
              </div>
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Year</dt>
                <dd className="tabular-nums-mono font-medium text-[#141517]">{project.year}</dd>
              </div>
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Scope</dt>
                <dd className="font-medium text-[#141517]">{project.scope}</dd>
              </div>
            </dl>

            {/* Materials */}
            <div className="mb-6">
              <h3 className="text-[12px] font-medium text-[#6C7077] mb-2">Material Palette</h3>
              <p className="text-[13px] leading-[1.6] text-[#141517]">
                {project.materials.join(' · ')}
              </p>
            </div>

            {/* Deliverables */}
            <div className="mb-8">
              <h3 className="text-[12px] font-medium text-[#6C7077] mb-2">Key Deliverables</h3>
              <ul className="space-y-1.5 text-[13px] text-[#52565E]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#1F3A34] mt-0.5" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onBookSimilar(project.consultationType, project.title)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-[#F5F5F2] bg-[#1F3A34] hover:bg-[#172B27] rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Book a Similar Project</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
