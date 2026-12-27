/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useMemo } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import {
  IMAGES,
  STUDIO_METRICS,
  PORTFOLIO_PROJECTS,
  STUDIO_SERVICES,
  TESTIMONIALS,
  type ProjectCategory,
  type ProjectItem,
} from './data/studioData';
import { Header } from './components/Header';
import { ArchitecturalImage } from './components/ArchitecturalImage';
import { LightboxModal } from './components/LightboxModal';
import { ConstructionSection } from './components/ConstructionSection';
import { ConsultationSection } from './components/ConsultationSection';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'interiors', label: 'Completed Interiors' },
  { id: 'architecture', label: 'Architecture & Exterior' },
  { id: 'construction', label: 'In Progress' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [prefillType, setPrefillType] = useState<string | null>(null);
  const [prefillNote, setPrefillNote] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookClick = () => scrollToSection('consultation');

  const handleBookSimilar = (consultationType: string, projectTitle: string) => {
    setSelectedProject(null);
    setPrefillType(consultationType);
    setPrefillNote(`Interested in a project similar to "${projectTitle}".`);
    setTimeout(() => scrollToSection('consultation'), 80);
  };

  const handleScheduleSiteVisit = (siteName: string) => {
    setPrefillType('Construction + Interiors Turnkey');
    setPrefillNote(`Requesting a guided site walkthrough for ${siteName}.`);
    scrollToSection('consultation');
  };

  const handleClearPrefill = useCallback(() => {
    setPrefillType(null);
    setPrefillNote(null);
  }, []);

  const handlePrevProject = useCallback(() => {
    if (!selectedProject) return;
    const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const prevIdx = (idx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
    setSelectedProject(PORTFOLIO_PROJECTS[prevIdx]);
  }, [selectedProject]);

  const handleNextProject = useCallback(() => {
    if (!selectedProject) return;
    const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + 1) % PORTFOLIO_PROJECTS.length;
    setSelectedProject(PORTFOLIO_PROJECTS[nextIdx]);
  }, [selectedProject]);

  return (
    <div id="top" className="min-h-screen bg-[#F5F5F2] text-[#141517]">
      <Header onBookClick={handleBookClick} />

      <main>
        {/* Split-Screen Architectural Hero */}
        <section className="mx-auto max-w-[1360px] px-6 md:px-10 pt-10 md:pt-14 pb-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Simple Professional Company Intro & Contact */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-[13px] font-medium tracking-[0.04em] text-[#1F3A34] mb-5">
                  Rajeev Ram Space Design
                </p>

                <h1 className="font-display-editorial text-[clamp(2.5rem,4.5vw,4.1rem)] leading-[1.04] font-medium text-[#141517] text-balance-headline mb-5">
                  Interior Design &amp; Construction Company.
                </h1>

                <p className="text-[15px] md:text-[16px] leading-[1.68] text-[#52565E] max-w-[46ch] mb-8">
                  <strong className="font-semibold text-[#141517]">RR SPACE DESIGN</strong> is a professional interior design and building construction company handling residential and commercial projects from planning and civil work to complete interior finishing.
                </p>

                <div className="flex flex-wrap items-center gap-5 mb-10">
                  <button
                    type="button"
                    onClick={handleBookClick}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-[14px] font-medium text-[#F5F5F2] bg-[#1F3A34] hover:bg-[#172B27] rounded-[4px] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A34]"
                  >
                    Book Consultation
                  </button>
                  <a
                    href="#portfolio"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#141517] border-b border-[#141517]/40 hover:border-[#141517] py-1 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View Our Work</span>
                    <ArrowDown size={14} />
                  </a>
                </div>

                {/* Direct Contact Info right at top */}
                <div className="pt-6 border-t border-[#DCDBD4] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                  <div>
                    <p className="text-[12px] text-[#6C7077] mb-0.5">Mobile</p>
                    <a
                      href="tel:+918235268428"
                      className="tabular-nums-mono font-medium text-[#141517] hover:text-[#1F3A34] transition-colors"
                    >
                      +91 82352 68428
                    </a>
                  </div>
                  <div>
                    <p className="text-[12px] text-[#6C7077] mb-0.5">Email</p>
                    <a
                      href="mailto:rajeev8235eev@gmail.com"
                      className="font-medium text-[#141517] hover:text-[#1F3A34] transition-colors break-all"
                    >
                      rajeev8235eev@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#6C7077]">
                <span>Interior Design</span>
                <span aria-hidden="true">·</span>
                <span>Building Construction</span>
                <span aria-hidden="true">·</span>
                <span>RRSPACEDESIGN.COM</span>
              </div>
            </div>

            {/* Right Column: Dominant Hero Architectural Image */}
            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[540px] rounded-[6px] overflow-hidden bg-[#E5E4DE]">
                <ArchitecturalImage
                  src={IMAGES.heroLiving}
                  alt="Double-height limestone living room interior designed by Rajeev Ram Space Design"
                  fallbackTitle="Kora Courtyard Residence"
                  loading="eager"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 md:p-6 flex items-end justify-between gap-4">
                  <div className="text-[#F5F5F2]">
                    <p className="text-[12px] text-[#E4E6EA]">Featured Monograph · 2026</p>
                    <p className="text-[15px] font-medium">Kora Courtyard Residence</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(PORTFOLIO_PROJECTS[0])}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#F5F5F2] border-b border-[#F5F5F2]/60 hover:border-[#F5F5F2] pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Inspect Project</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Metrics Row Below Hero Split */}
          <div className="mt-12 md:mt-16 pt-8 border-t border-[#DCDBD4] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STUDIO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="tabular-nums-mono text-[28px] md:text-[34px] font-medium text-[#141517] leading-none mb-2">
                  {metric.value}
                </p>
                <p className="text-[14px] font-medium text-[#141517]">{metric.label}</p>
                <p className="text-[12px] text-[#6C7077] mt-0.5">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Portfolio Gallery Section */}
        <section id="portfolio" className="mx-auto max-w-[1360px] px-6 md:px-10 py-16 md:py-24 border-t border-[#DCDBD4]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] tracking-[0.06em] text-[#52565E] mb-3">
                Portfolio Gallery · 2025 – 2026
              </p>
              <h2 className="font-display-editorial text-[34px] md:text-[46px] leading-[1.08] font-medium text-[#141517] text-balance-headline">
                Built architecture, interiors &amp; active sites.
              </h2>
            </div>

            {/* Interactive Segmented Filter Bar */}
            <div
              role="group"
              aria-label="Filter portfolio projects"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#ECECE7] rounded-[4px] self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`min-h-[38px] px-3.5 text-[12px] font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#141517] shadow-xs'
                        : 'text-[#52565E] hover:text-[#141517]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Architectural Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {filteredProjects.map((project) => {
              const spanWide = activeFilter === 'all' && project.aspect === 'wide';
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col ${spanWide ? 'lg:col-span-2' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F3A34] cursor-pointer"
                  >
                    <div
                      className={`relative overflow-hidden rounded-[6px] bg-[#E5E4DE] mb-4 ${
                        spanWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      <ArchitecturalImage
                        src={project.image}
                        alt={project.title}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Clean Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#6C7077] mb-1.5">
                      <span className="tabular-nums-mono text-[#52565E]">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums-mono">{project.areaSqFt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-[19px] font-semibold tracking-tight text-[#141517] group-hover:text-[#1F3A34] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-[14px] leading-[1.6] text-[#52565E] mt-1.5 max-w-[58ch]">
                          {project.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-[#6C7077] group-hover:text-[#141517] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-1"
                      />
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Active Construction & Interior Work Section */}
        <ConstructionSection onScheduleVisit={handleScheduleSiteVisit} />

        {/* Services & Studio Practice */}
        <section id="services" className="mx-auto max-w-[1360px] px-6 md:px-10 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-[#DCDBD4]">
            <div className="lg:col-span-4">
              <p className="text-[12px] tracking-[0.06em] text-[#52565E] mb-3">
                Capabilities
              </p>
              <h2 className="font-display-editorial text-[34px] md:text-[42px] leading-[1.08] font-medium text-[#141517] text-balance-headline mb-4">
                One studio from excavation to soft lighting.
              </h2>
              <p className="text-[14px] leading-[1.65] text-[#52565E]">
                Coordinating separate architects, civil contractors, and interior vendors creates delays and compromised details. Our integrated practice keeps drawings, budgets, and site craft aligned.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DCDBD4]">
              {STUDIO_SERVICES.map((service) => (
                <div
                  key={service.number}
                  className="py-7 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="tabular-nums-mono text-[13px] font-medium text-[#1F3A34] sm:col-span-1">
                    {service.number}.
                  </span>
                  <div className="sm:col-span-8">
                    <h3 className="text-[18px] font-semibold text-[#141517] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[14px] leading-[1.65] text-[#52565E] max-w-[58ch]">
                      {service.summary}
                    </p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    <span className="tabular-nums-mono text-[12px] text-[#6C7077]">
                      Typ. {service.typicalTimeline}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Studio Monograph & Testimonials (Claim-to-Proof Adjacency) */}
          <div id="studio" className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-[12px] tracking-[0.06em] text-[#52565E] mb-3">
                Principal &amp; Practice
              </p>
              <h2 className="font-display-editorial text-[32px] md:text-[38px] leading-[1.12] font-medium text-[#141517] text-balance-headline mb-4">
                Rajeev Ram Space Design
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#52565E] mb-4">
                Founded by principal designer Rajeev Ram, RR SPACE approaches architecture and interior design as a single material discipline. We favor honest stone, timber, exposed concrete, and restrained daylight over fleeting ornamentation.
              </p>
              <p className="text-[14px] leading-[1.65] text-[#52565E]">
                Every commission is limited to six concurrent interior or construction sites so our senior architects remain physically present during concrete pours, stone dry-lays, and final lighting focus.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between bg-[#FFFFFF] border border-[#DCDBD4] rounded-[6px] p-6 md:p-7"
                >
                  <p className="text-[15px] leading-[1.65] text-[#141517] mb-6">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-[#E5E4DE]">
                    <p className="text-[14px] font-semibold text-[#141517]">{item.author}</p>
                    <p className="text-[12px] text-[#6C7077] mt-0.5">
                      {item.role} · {item.project}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Client Consultation Booking Form */}
        <ConsultationSection
          prefillType={prefillType}
          prefillNote={prefillNote}
          onClearPrefill={handleClearPrefill}
        />
      </main>

      {/* Quiet Architectural Footer */}
      <footer className="bg-[#141517] text-[#F5F5F2] py-14 border-t border-[#2C2F34]">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#2C2F34]">
            <div>
              <p className="text-[17px] font-semibold tracking-[0.12em] text-[#F5F5F2] mb-2">
                RR SPACE DESIGN
              </p>
              <p className="text-[14px] text-[#B3B6BC]">
                Rajeev Ram Space Design · Interior Design &amp; Construction Company
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-2 text-[13px] text-[#D1D3D8]">
              <a href="#portfolio" className="hover:text-[#F5F5F2] transition-colors">
                Portfolio
              </a>
              <a href="#construction" className="hover:text-[#F5F5F2] transition-colors">
                Active Sites
              </a>
              <a href="#services" className="hover:text-[#F5F5F2] transition-colors">
                Services
              </a>
              <a href="#studio" className="hover:text-[#F5F5F2] transition-colors">
                Studio
              </a>
              <a href="#consultation" className="hover:text-[#F5F5F2] transition-colors">
                Book Consultation
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#9EA2AA]">
            <p>© 2026 RR SPACE DESIGN (Rajeev Ram Space Design). All rights reserved.</p>
            <p>rajeev8235eev@gmail.com · +91 82352 68428 · RRSPACEDESIGN.COM</p>
          </div>
        </div>
      </footer>

      {/* Portfolio Fullscreen Lightbox */}
      <LightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onBookSimilar={handleBookSimilar}
      />
    </div>
  );
}
