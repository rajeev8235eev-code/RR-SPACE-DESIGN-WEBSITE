import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ONGOING_SITES } from '../data/studioData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ConstructionSectionProps {
  onScheduleVisit: (siteName: string) => void;
}

export function ConstructionSection({ onScheduleVisit }: ConstructionSectionProps) {
  const [activeSiteId, setActiveSiteId] = useState(ONGOING_SITES[0].id);
  const activeSite = ONGOING_SITES.find((s) => s.id === activeSiteId) ?? ONGOING_SITES[0];

  return (
    <section
      id="construction"
      className="bg-[#141517] text-[#F5F5F2] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#2C2F34]">
          <div className="max-w-2xl">
            <p className="text-[12px] tracking-[0.06em] text-[#B3B6BC] mb-3">
              Active Execution · Construction &amp; Interior Work
            </p>
            <h2 className="font-display-editorial text-[34px] md:text-[46px] leading-[1.08] font-medium text-[#F5F5F2] text-balance-headline">
              From raw concrete frame to calibrated interior finish.
            </h2>
          </div>
          <p className="text-[14px] leading-[1.65] text-[#B3B6BC] max-w-md">
            Our studio supervises structural civil works and interior millwork under one roof. Explore current sites actively moving through construction and fit-out stages.
          </p>
        </div>

        {/* Interactive Site Selector Tabs */}
        <div
          role="tablist"
          aria-label="Active construction and interior sites"
          className="flex flex-wrap gap-2 py-8"
        >
          {ONGOING_SITES.map((site) => {
            const isSelected = site.id === activeSite.id;
            return (
              <button
                key={site.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveSiteId(site.id)}
                className={`px-4 py-2.5 text-[13px] font-medium rounded-[4px] border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#F5F5F2] text-[#141517] border-[#F5F5F2]'
                    : 'bg-transparent text-[#D1D3D8] border-[#2C2F34] hover:border-[#6C7077] hover:text-[#F5F5F2]'
                }`}
              >
                <span className="tabular-nums-mono text-[11px] opacity-75 mr-2">{site.code}</span>
                {site.name}
              </button>
            );
          })}
        </div>

        {/* Site Detail Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Site Photograph */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative overflow-hidden rounded-[6px] bg-[#1D1F22] aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[300px]">
              <ArchitecturalImage
                src={activeSite.image}
                alt={activeSite.name}
                fallbackTitle={activeSite.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 md:p-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#E4E6EA] mb-1">
                  <span>{activeSite.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums-mono">{activeSite.areaSqFt}</span>
                  <span aria-hidden="true">·</span>
                  <span>Target: {activeSite.targetHandover}</span>
                </div>
                <p className="text-[14px] text-[#F5F5F2] font-medium">
                  Current focus: {activeSite.currentPhase}
                </p>
              </div>
            </div>
          </div>

          {/* Site Progress & Milestones */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#1D1F22] border border-[#2C2F34] rounded-[6px] p-6 md:p-8">
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#2C2F34]">
                <div>
                  <p className="text-[12px] text-[#A4A8B0] mb-1">{activeSite.type}</p>
                  <h3 className="text-[20px] font-medium text-[#F5F5F2] tracking-tight">
                    {activeSite.name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="tabular-nums-mono text-[26px] font-medium text-[#F5F5F2]">
                    {activeSite.overallProgress}%
                  </span>
                  <p className="text-[11px] text-[#A4A8B0]">Complete</p>
                </div>
              </div>

              {/* Overall Thin Progress Track */}
              <div className="w-full h-1.5 bg-[#2C2F34] rounded-full overflow-hidden my-6">
                <div
                  className="h-full bg-[#E6E5DF] transition-all duration-300"
                  style={{ width: `${activeSite.overallProgress}%` }}
                />
              </div>

              {/* Milestone List */}
              <ul className="space-y-5">
                {activeSite.milestones.map((milestone) => (
                  <li key={milestone.label} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[14px] font-medium text-[#F5F5F2]">
                        {milestone.label}
                      </span>
                      <span className="tabular-nums-mono text-[12px] text-[#B3B6BC] whitespace-nowrap shrink-0">
                        {milestone.stage} · {milestone.percent}%
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.55] text-[#A4A8B0]">
                      {milestone.note}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Principal Architect Site Note */}
              <div className="mt-7 pt-5 border-t border-[#2C2F34]">
                <p className="text-[12px] text-[#A4A8B0] mb-1.5">Site Architect Note</p>
                <p className="text-[13px] leading-[1.6] text-[#D8DAE0]">
                  “{activeSite.architectNote}”
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onScheduleVisit(activeSite.name)}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium text-[#141517] bg-[#F5F5F2] hover:bg-[#E5E4DE] rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request a Guided Site Walkthrough</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
