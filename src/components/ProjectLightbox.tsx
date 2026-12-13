import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ArchitecturalProject, buildWhatsAppUrl } from '../data/portfolio';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ProjectLightboxProps {
  project: ArchitecturalProject | null;
  onClose: () => void;
  onPrevProject: () => void;
  onNextProject: () => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onPrevProject,
  onNextProject,
}: ProjectLightboxProps) {
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    setPhotoIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (project.images.length > 1 && photoIndex < project.images.length - 1) {
          setPhotoIndex((i) => i + 1);
        } else {
          onNextProject();
        }
      } else if (e.key === 'ArrowLeft') {
        if (project.images.length > 1 && photoIndex > 0) {
          setPhotoIndex((i) => i - 1);
        } else {
          onPrevProject();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, photoIndex, onClose, onNextProject, onPrevProject]);

  if (!project) return null;

  const currentImage = project.images[photoIndex] || project.images[0];

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        {/* Top Lightbox Bar */}
        <div className="flex items-center justify-between px-6 lg:px-10 h-16 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3 text-xs text-[#9E9A90] min-w-0">
            <span className="font-mono tabular-nums text-[#C8A97E]">{project.index}</span>
            <span aria-hidden="true">/</span>
            <span className="truncate">{project.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="w-11 h-11 inline-flex items-center justify-center text-[#F4F1EA]/80 hover:text-[#C8A97E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Content Split */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
          {/* Media Stage */}
          <div className="lg:col-span-8 relative bg-[#0A0A0A] flex items-center justify-center p-4 sm:p-8 min-h-[48vh] lg:min-h-0">
            <div className="relative w-full h-full max-h-[72vh] flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage.src}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <ArchitecturalImage
                    src={currentImage.src}
                    alt={`${project.title} — ${currentImage.caption}`}
                    fallbackTitle={project.title}
                    className="max-w-full max-h-[70vh] w-auto h-auto object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {project.images.length > 1 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#050505]/85 border border-white/10 px-3 py-1.5">
                {project.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    aria-label={`Ver imagem ${idx + 1} de ${project.images.length}`}
                    className={`px-2.5 py-1 text-xs font-mono tabular-nums transition-colors ${
                      idx === photoIndex
                        ? 'text-[#050505] bg-[#C8A97E]'
                        : 'text-[#F4F1EA]/70 hover:text-[#F4F1EA]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Monograph Info Column */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 overflow-y-auto">
            <div className="space-y-6">
              <div>
                <p className="text-xs text-[#C8A97E] tracking-wide mb-2">
                  {project.category}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#F4F1EA] leading-tight text-balance">
                  {project.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#F4F1EA]/75 leading-relaxed">
                {project.summary}
              </p>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <p className="text-xs text-[#9E9A90]">Materialidade</p>
                <p className="text-sm text-[#F4F1EA]/90">{project.materials}</p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-1.5">
                <p className="text-xs text-[#9E9A90]">Enquadramento</p>
                <p className="text-sm text-[#F4F1EA]/80">{currentImage.caption}</p>
              </div>
            </div>

            <div className="space-y-5 pt-6 border-t border-white/10">
              <a
                href={buildWhatsAppUrl(
                  `Olá! Vi o projeto "${project.title}" no portfólio da Fonseca Camargo Arquitetos e gostaria de agendar uma reunião.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#050505] bg-[#C8A97E] hover:bg-[#D8BC95] transition-colors"
              >
                <span>Conversar sobre projeto semelhante</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={onPrevProject}
                  className="inline-flex items-center gap-2 text-xs text-[#9E9A90] hover:text-[#F4F1EA] py-2 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Projeto anterior</span>
                </button>
                <button
                  type="button"
                  onClick={onNextProject}
                  className="inline-flex items-center gap-2 text-xs text-[#9E9A90] hover:text-[#F4F1EA] py-2 transition-colors"
                >
                  <span>Próximo projeto</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
