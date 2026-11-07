import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { SERVICES, PROCESS_STAGES } from '../../data/projects';
import { Button } from '../ui/Button';

export const ServicesSection: React.FC = () => {
  // Allow one expanded service at a time (first one open by default for immediate context)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleService = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (index + 1) % SERVICES.length;
      document.getElementById(`service-header-${SERVICES[next].number}`)?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (index - 1 + SERVICES.length) % SERVICES.length;
      document.getElementById(`service-header-${SERVICES[prev].number}`)?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      document.getElementById(`service-header-${SERVICES[0].number}`)?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      document.getElementById(`service-header-${SERVICES[SERVICES.length - 1].number}`)?.focus();
    }
  };

  return (
    <section
      id="services"
      aria-label="Services and Capabilities"
      className="pt-6 sm:pt-8 lg:pt-10 pb-20 lg:pb-28 border-b border-[#30332D]/40 relative bg-[#0D0E0C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Hero Section */}
        <header className="mb-10 sm:mb-12 lg:mb-14 max-w-3xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[1px] w-6 bg-[#C7F36B]/70" aria-hidden="true" />
            <span className="text-xs font-mono tracking-widest text-[#C7F36B] uppercase">
              02 / WHAT I DO
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium tracking-tight text-[#F5F5EF] leading-[1.14]">
            From a complex idea<br className="hidden sm:inline" />
            <span className="text-[#C7F36B]"> to a working product.</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#9B9E95] font-normal leading-relaxed">
            I design and develop thoughtful digital experiences, combining engineering, product thinking, and practical technology to solve real-world problems.
          </p>
        </header>

        {/* Premium Interactive Editorial Service Rows */}
        <div
          role="region"
          aria-label="Interactive Service Offerings"
          className="border-t border-[#30332D]"
        >
          {SERVICES.map((service, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={service.number}
                data-expanded={isExpanded}
                className={`border-b border-[#30332D] transition-colors duration-250 ${
                  isExpanded ? 'bg-[#171916]/70' : 'hover:bg-[#171916]/30'
                }`}
              >
                {/* Accordion Trigger Row */}
                <button
                  type="button"
                  id={`service-header-${service.number}`}
                  aria-expanded={isExpanded}
                  aria-controls={`service-panel-${service.number}`}
                  onClick={() => toggleService(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-full text-left py-6 sm:py-8 lg:py-8 px-3 sm:px-5 lg:px-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7F36B] relative border-l-2 transition-all duration-200 cursor-pointer select-none"
                  style={{
                    borderLeftColor: isExpanded ? '#C7F36B' : 'transparent',
                  }}
                >
                  {/* Mobile / Tablet Header Bar (Index Number & Indicator) */}
                  <div className="flex items-center justify-between w-full lg:hidden">
                    <span
                      className={`font-mono text-2xl sm:text-3xl font-light transition-colors duration-200 ${
                        isExpanded
                          ? 'text-[#C7F36B]'
                          : 'text-[#30332D] group-hover:text-[#9B9E95]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-[2px] border flex items-center justify-center transition-all duration-200 ${
                        isExpanded
                          ? 'border-[#C7F36B] bg-[#C7F36B]/10 text-[#C7F36B]'
                          : 'border-[#30332D] bg-[#171916] text-[#9B9E95] group-hover:text-[#F5F5EF] group-hover:border-[#9B9E95]/50'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Desktop Left: Large Index Number */}
                  <span
                    className={`hidden lg:block font-mono text-3xl lg:text-4xl font-light transition-colors duration-200 shrink-0 w-12 lg:w-14 ${
                      isExpanded
                        ? 'text-[#C7F36B]'
                        : 'text-[#30332D] group-hover:text-[#9B9E95]'
                    }`}
                  >
                    {service.number}
                  </span>

                  {/* Center: Prominent Service Title */}
                  <div className="w-full lg:w-5/12 shrink-0">
                    <h2
                      className={`text-xl sm:text-2xl lg:text-2xl font-display font-medium transition-colors duration-200 ${
                        isExpanded
                          ? 'text-[#F5F5EF]'
                          : 'text-[#F5F5EF] group-hover:text-[#C7F36B]'
                      }`}
                    >
                      {service.title}
                    </h2>
                    {service.subtitle && (
                      <span className="block text-[11px] font-mono text-[#9B9E95] uppercase tracking-wider mt-1">
                        {service.subtitle}
                      </span>
                    )}
                  </div>

                  {/* Right: Concise Outcome-Focused Description */}
                  <div className="w-full lg:flex-1 text-sm sm:text-base text-[#9B9E95] leading-relaxed font-normal">
                    <p>{service.outcome || service.description}</p>
                  </div>

                  {/* Desktop Far Right: Directional Indicator */}
                  <div className="hidden lg:flex shrink-0 items-center justify-end">
                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-[2px] border flex items-center justify-center transition-all duration-200 ${
                        isExpanded
                          ? 'border-[#C7F36B] bg-[#C7F36B]/10 text-[#C7F36B]'
                          : 'border-[#30332D] bg-[#171916] text-[#9B9E95] group-hover:text-[#F5F5EF] group-hover:border-[#9B9E95]/50'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'
                        }`}
                      />
                    </div>
                  </div>
                </button>

                {/* Expandable Details Container */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`service-panel-${service.number}`}
                      role="region"
                      aria-labelledby={`service-header-${service.number}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                        transition: shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
                      }}
                      className="overflow-hidden border-t border-[#30332D]/60"
                    >
                      <div className="pt-6 pb-8 px-4 sm:px-6 lg:pl-24 lg:pr-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                        {/* Expanded Capabilities */}
                        <div className="md:col-span-7 space-y-3">
                          <div className="text-[11px] font-mono uppercase tracking-widest text-[#C7F36B]">
                            Verified Capabilities & Deliverables
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {service.capabilities.map((cap) => (
                              <div
                                key={cap}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F5EF]/90"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B] mt-1.5 shrink-0" />
                                <span>{cap}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Practical Approach / Workflow */}
                        <div className="md:col-span-5 space-y-3">
                          <div className="text-[11px] font-mono uppercase tracking-widest text-[#9B9E95]">
                            Practical Approach
                          </div>
                          <p className="text-xs sm:text-sm text-[#9B9E95] leading-relaxed">
                            {service.workflow}
                          </p>
                          <div className="pt-2">
                            <Button
                              variant="editorial"
                              arrow="right"
                              to="/contact"
                              className="text-xs"
                            >
                              Discuss {service.title}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Section 7: Product Development Process (How I Approach a Project) */}
        <div className="mt-20 lg:mt-28 pt-14 border-t border-[#30332D]">
          <div className="mb-10 max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-[#C7F36B]/70" aria-hidden="true" />
              <span className="text-xs font-mono tracking-widest text-[#C7F36B] uppercase">
                HOW I APPROACH A PROJECT
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-medium text-[#F5F5EF] tracking-tight">
              A pragmatic path from idea to deployment.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#9B9E95] leading-relaxed font-normal">
              An adaptable approach tailored to individual project scope, focused on clarity, steady progress, and verifiable outcomes.
            </p>
          </div>

          {/* Minimal horizontal timeline on desktop / Vertical layout on mobile */}
          <div className="relative">
            {/* Architectural connecting line on desktop */}
            <div
              className="hidden lg:block absolute top-7 left-0 right-0 h-[1px] bg-[#30332D]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative z-10">
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.number}
                  className="p-6 bg-[#171916]/80 border border-[#30332D] hover:border-[#C7F36B]/40 transition-colors duration-250 flex flex-col justify-between space-y-4 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-medium text-[#C7F36B] tracking-widest">
                        {stage.number}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#30332D] group-hover:bg-[#C7F36B] transition-colors duration-200" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-display font-medium text-[#F5F5EF] group-hover:text-[#C7F36B] transition-colors duration-200">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#9B9E95] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#30332D]/40 text-[10px] font-mono text-[#9B9E95] uppercase tracking-wider">
                    Stage {stage.number}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
