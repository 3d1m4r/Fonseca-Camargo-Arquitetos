import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolio';
import { ArchitecturalImage } from './ArchitecturalImage';

export function ArchitectsSection() {
  return (
    <section
      id="arquitetos"
      className="bg-[#0D0D0D] border-t border-white/10 py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative overflow-hidden border border-white/10 bg-[#050505] min-h-[420px] lg:min-h-[560px]"
          >
            <ArchitecturalImage
              src={STUDIO_INFO.teamPortraitImage}
              alt="Carleane Camargo Fonseca e Wiltton Fonseca — Fonseca Camargo Arquitetos"
              fallbackTitle="Wiltton Fonseca & Carleane Camargo Fonseca"
              className="w-full h-full lg:h-full object-cover object-top grayscale contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Essential Editorial Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2 space-y-10"
          >
            <div className="space-y-6">
              <p className="text-xs text-[#C8A97E] tracking-wide">
                Direção Criativa
              </p>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA] leading-[1.1] text-balance">
                Arquitetura que traduz histórias em espaços permanentes.
              </h2>

              <p className="text-base text-[#F4F1EA]/75 leading-relaxed max-w-2xl">
                À frente do escritório Fonseca Camargo Arquitetos, Wiltton Fonseca e
                Carleane Camargo Fonseca assinam residências de alto padrão e interiores
                autorais guiados pela pureza geométrica, luz natural e nobreza dos
                materiais.
              </p>
            </div>

            {/* Architects Individual Essential Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-white/10">
              {STUDIO_INFO.architects.map((architect) => (
                <div key={architect.handle} className="space-y-1.5">
                  <h3 className="font-display text-2xl text-[#F4F1EA]">
                    {architect.name}
                  </h3>
                  <p className="text-xs text-[#9E9A90]">{architect.role}</p>
                  <a
                    href={architect.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 text-xs text-[#C8A97E] hover:text-[#F4F1EA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
                  >
                    <span>{architect.handle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
