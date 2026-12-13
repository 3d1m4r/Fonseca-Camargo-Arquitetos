import { motion } from 'motion/react';
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/portfolio';
import { ArchitecturalImage } from './ArchitecturalImage';

export function WhatsAppCTA() {
  return (
    <section
      id="contato"
      className="bg-[#050505] border-t border-white/10 py-24 md:py-32"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 flex flex-col items-center"
        >
          {/* Architects Emblem Lockup */}
          <div className="w-20 h-20 overflow-hidden border border-[#C8A97E]/40 bg-[#0D0D0D]">
            <ArchitecturalImage
              src={STUDIO_INFO.emblemImage}
              alt="Fonseca Camargo Arquitetos"
              fallbackTitle="FC"
              className="w-full h-full object-cover object-top grayscale contrast-115"
            />
          </div>

          <div className="space-y-4">
            <p className="text-xs text-[#C8A97E] tracking-wide">
              Atendimento Personalizado
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F1EA] leading-[1.08] max-w-2xl text-balance">
              Agende sua reunião e dê forma ao seu próximo projeto.
            </h2>
            <p className="text-sm sm:text-base text-[#9E9A90] max-w-lg mx-auto leading-relaxed">
              Conversa direta com nossa equipe para alinhar terreno, programa de
              necessidades e cronograma de arquitetura e interiores.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full sm:w-auto">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-medium text-[#050505] bg-[#C8A97E] hover:bg-[#D8BC95] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Agendar reunião pelo WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm text-[#F4F1EA] border border-white/15 hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>
          </div>

          <p className="text-xs text-[#9E9A90] font-mono tabular-nums pt-2">
            WhatsApp · {STUDIO_INFO.whatsappDisplay}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E9A90]">
        <p className="text-[#F4F1EA]/80 font-display text-base">
          {STUDIO_INFO.fullBrandName}
        </p>

        <div className="flex items-center gap-5">
          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C8A97E] transition-colors"
          >
            Instagram
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C8A97E] transition-colors"
          >
            WhatsApp
          </a>
        </div>

        <p>© {new Date().getFullYear()} Fonseca Camargo Arquitetos</p>
      </div>
    </footer>
  );
}
