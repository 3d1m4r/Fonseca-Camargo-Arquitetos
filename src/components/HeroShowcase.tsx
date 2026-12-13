import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, STUDIO_INFO, buildWhatsAppUrl } from '../data/portfolio';
import { ArchitecturalImage } from './ArchitecturalImage';

const SLIDE_DURATION_MS = 5500;

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#050505]"
    >
      {/* Background animated architectural slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.src}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.35, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 6.5, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <ArchitecturalImage
              src={currentSlide.src}
              alt={currentSlide.title}
              fallbackTitle={currentSlide.title}
              priority
              className="w-full h-full object-cover object-center animate-ken-burns"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured directional scrims for >=4.5:1 text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-[#050505]/30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/45 to-transparent pointer-events-none" />
      </div>

      {/* Foreground Essential Editorial Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10 pt-28 pb-10 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            {/* Studio Emblem Lockup using Architects Portrait Logo */}
            <div className="inline-flex items-center gap-4">
              <div className="w-14 h-14 md:w-16 md:h-16 overflow-hidden border border-[#C8A97E]/45 bg-[#0D0D0D] shrink-0">
                <ArchitecturalImage
                  src={STUDIO_INFO.emblemImage}
                  alt="Wiltton Fonseca e Carleane Camargo Fonseca"
                  fallbackTitle="FC"
                  priority
                  className="w-full h-full object-cover object-top grayscale contrast-115"
                />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[#F4F1EA] tracking-wide">
                  {STUDIO_INFO.fullBrandName}
                </p>
                <p className="text-xs text-[#C8A97E] tracking-wide">
                  {STUDIO_INFO.discipline}
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-normal leading-[1.06] tracking-tight text-[#F4F1EA] max-w-3xl text-balance">
              {STUDIO_INFO.tagline}
            </h1>

            <p className="text-sm sm:text-base text-[#F4F1EA]/75 max-w-xl leading-relaxed">
              Por{' '}
              <span className="text-[#F4F1EA]">Wiltton Fonseca</span>
              <span aria-hidden="true" className="mx-2 text-[#C8A97E]">
                +
              </span>
              <span className="text-[#F4F1EA]">Carleane Camargo Fonseca</span>
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#050505] bg-[#C8A97E] hover:bg-[#D8BC95] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                <span>Agendar Reunião</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 py-3 text-sm text-[#F4F1EA]/85 hover:text-[#C8A97E] border-b border-white/25 hover:border-[#C8A97E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
              >
                <span>Explorar Portfólio</span>
              </a>
            </div>
          </div>

          {/* Right Slide Telemetry & Controls */}
          <div className="lg:col-span-4 flex flex-col lg:items-end justify-end gap-4">
            <div className="w-full lg:max-w-xs border-t border-white/15 pt-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-[#C8A97E] truncate">{currentSlide.category}</p>
                <p className="font-display text-lg text-[#F4F1EA] truncate mt-0.5">
                  {currentSlide.title}
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums text-[#F4F1EA]/70 shrink-0">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Projeto anterior"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/15 bg-[#050505]/60 text-[#F4F1EA] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Retomar apresentação' : 'Pausar apresentação'}
                className="w-10 h-10 inline-flex items-center justify-center border border-white/15 bg-[#050505]/60 text-[#F4F1EA] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próximo projeto"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/15 bg-[#050505]/60 text-[#F4F1EA] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
