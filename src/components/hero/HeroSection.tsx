import React from 'react';
import { motion } from 'motion/react';
import { ArchitecturalPortal3D } from './ArchitecturalPortal3D';
import { Button } from '../ui/Button';
import {
  fadeUpVariants,
  staggerContainerVariants,
} from '../../utils/motion';

interface HeroSectionProps {
  onOpenContact?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-16 lg:pt-36 lg:pb-20 flex flex-col justify-between overflow-hidden architectural-grid border-b border-[#30332D]/40"
    >
      {/* Top subtle vignette gradient */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#0D0E0C] to-transparent pointer-events-none z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Messaging */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 xl:col-span-6 z-20 space-y-7 sm:space-y-9 text-left"
          >
            
            {/* Small uppercase descriptor */}
            <motion.div variants={fadeUpVariants} className="inline-flex">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 border border-[#30332D]/80 bg-[#171916]/60 text-xs font-mono tracking-[0.2em] text-[#C7F36B] uppercase rounded-[2px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
                <span>DEVELOPER & PRODUCT BUILDER</span>
              </div>
            </motion.div>

            {/* Large headline with intentional editorial line breaks */}
            <motion.h1
              variants={fadeUpVariants}
              className="text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[5rem] font-display font-medium tracking-[-0.03em] text-[#F5F5EF] leading-[1.04] max-w-2xl"
            >
              I build digital products<br />
              <span className="text-[#9B9E95] font-light">that solve real problems.</span>
            </motion.h1>

            {/* Supporting description */}
            <motion.p
              variants={fadeUpVariants}
              className="text-base sm:text-lg text-[#9B9E95] max-w-lg font-normal leading-relaxed"
            >
              Full-stack development, mobile applications, and AI-powered products — from the first idea to a working experience.
            </motion.p>

            {/* Distinctive Button System CTAs */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Button
                variant="primary"
                size="md"
                arrow="down"
                href="/work"
                aria-label="Explore my work catalog"
              >
                Explore My Work
              </Button>

              <Button
                variant="secondary"
                size="md"
                arrow="up-right"
                to="/contact"
                onClick={(e) => {
                  if (onOpenContact) {
                    e.preventDefault();
                    onOpenContact();
                  }
                }}
                aria-label="Contact Nawaraj Karki"
              >
                Let’s Build Something
              </Button>
            </motion.div>

            {/* Three Meaningful Capability Descriptors */}
            <motion.div
              variants={fadeUpVariants}
              className="pt-8 border-t border-[#30332D]/40 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl text-left"
            >
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-display font-medium text-[#F5F5EF]">
                  Full-Stack Engineering
                </div>
                <div className="text-[11px] font-mono text-[#9B9E95] uppercase tracking-wider">
                  Modern Web & Scalable APIs
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-display font-medium text-[#F5F5EF]">
                  AI-Powered Products
                </div>
                <div className="text-[11px] font-mono text-[#9B9E95] uppercase tracking-wider">
                  Contextual Tools & LLM Systems
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-display font-medium text-[#F5F5EF]">
                  Mobile Experiences
                </div>
                <div className="text-[11px] font-mono text-[#9B9E95] uppercase tracking-wider">
                  Cross-Platform Application UX
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Expansive, Borderless 3D Architectural Sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center lg:justify-end"
          >
            <div className="w-full max-w-[620px] aspect-square relative overflow-visible">
              <ArchitecturalPortal3D />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Signature visual bridge & scroll indicator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8 flex items-center justify-between text-xs font-mono text-[#9B9E95]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
          <span className="tracking-widest uppercase">BASED IN NEPAL · GLOBAL COLLABORATIONS</span>
        </div>

        <a
          href="/work"
          aria-label="Scroll to selected work"
          className="group flex items-center gap-2 hover:text-[#F5F5EF] transition-colors"
        >
          <span className="tracking-widest uppercase text-[11px]">EXPLORE CATALOG</span>
          <div className="w-5 h-8 border border-[#30332D] group-hover:border-[#C7F36B] rounded-full flex items-start justify-center p-1 transition-colors">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="w-1 h-2 bg-[#C7F36B] rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
};
