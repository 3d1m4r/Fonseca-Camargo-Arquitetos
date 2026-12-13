import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ArchitecturalProject,
  PORTFOLIO_PROJECTS,
  ProjectCategory,
} from '../data/portfolio';
import { ArchitecturalImage } from './ArchitecturalImage';
import { ProjectLightbox } from './ProjectLightbox';

const CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Residencial',
  'Lazer & Paisagismo',
  'Interiores',
];

function PortfolioCard({
  project,
  staggerDelayMs,
  onSelect,
}: {
  project: ArchitecturalProject;
  staggerDelayMs: number;
  onSelect: (project: ArchitecturalProject) => void;
}) {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    if (project.images.length <= 1) return;

    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setImageIndex((prev) => (prev + 1) % project.images.length);
      }, 5200);
    }, staggerDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [project.images.length, staggerDelayMs]);

  const currentImage = project.images[imageIndex] || project.images[0];

  const spanClasses =
    project.aspect === 'wide'
      ? 'md:col-span-2 aspect-[16/10]'
      : project.aspect === 'tall'
        ? 'md:col-span-1 md:row-span-2 aspect-[4/5] md:aspect-auto md:h-full'
        : 'md:col-span-1 aspect-[4/4]';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden bg-[#0D0D0D] border border-white/10 ${spanClasses}`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full h-full block text-left relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
      >
        <div className="relative w-full h-full min-h-[280px] overflow-hidden">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentImage.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <ArchitecturalImage
                src={currentImage.src}
                alt={`${project.title} — ${currentImage.caption}`}
                fallbackTitle={project.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle measured bottom gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/25 to-transparent transition-opacity duration-300 pointer-events-none" />
        </div>

        {/* Clean Unboxed Architectural Metadata */}
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#C8A97E]">
              <span className="font-mono tabular-nums">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.category}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-[28px] font-normal text-[#F4F1EA] leading-tight truncate">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#F4F1EA]/70 line-clamp-1 max-w-md">
              {project.materials}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center border border-white/20 bg-[#050505]/65 text-[#F4F1EA] group-hover:border-[#C8A97E] group-hover:text-[#C8A97E] transition-colors duration-200"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');
  const [activeProject, setActiveProject] = useState<ArchitecturalProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Todos') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleStepProject = (direction: -1 | 1) => {
    if (!activeProject) return;
    const currentIdx = filteredProjects.findIndex((p) => p.id === activeProject.id);
    if (currentIdx === -1) return;
    const nextIdx =
      (currentIdx + direction + filteredProjects.length) % filteredProjects.length;
    setActiveProject(filteredProjects[nextIdx]);
  };

  return (
    <section id="portfolio" className="bg-[#050505] border-t border-white/10">
      {/* Subtle Animated Editorial Ribbon Divider */}
      <div className="border-b border-white/10 py-4 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-8 px-4 text-xs tracking-[0.18em] text-[#9E9A90]"
            >
              <span>Arquitetura Residencial</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
              <span>Design de Interiores</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
              <span>Paisagismo &amp; Lazer</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
              <span>Projetos Autorais</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
              <span>Obras de Alto Padrão</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-28 space-y-12">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs text-[#C8A97E] tracking-wide">Portfólio Selecionado</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA] leading-tight text-balance">
              Traço contemporâneo, matéria natural e permanência.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0D0D0D] border border-white/10 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E] ${
                    isActive
                      ? 'bg-[#C8A97E] text-[#050505]'
                      : 'text-[#9E9A90] hover:text-[#F4F1EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-First Bento Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {filteredProjects.map((project, idx) => (
            <PortfolioCard
              key={project.id}
              project={project}
              staggerDelayMs={idx * 1400}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      <ProjectLightbox
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrevProject={() => handleStepProject(-1)}
        onNextProject={() => handleStepProject(1)}
      />
    </section>
  );
}
