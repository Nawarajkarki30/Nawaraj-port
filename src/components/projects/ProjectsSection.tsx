import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from './ProjectCard';
import {
  fadeUpVariants,
  staggerContainerVariants,
} from '../../utils/motion';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const filterOptions = [
    'All',
    'Live & Production',
    'AI Products',
    'B2B & Business',
    'Prototypes & Academic',
  ];

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'Live & Production')
      return project.status === 'Live Product' || project.status === 'Client Work';
    if (filter === 'AI Products') return project.category.includes('AI');
    if (filter === 'B2B & Business')
      return (
        project.category.includes('Business') ||
        project.category.includes('Operations')
      );
    if (filter === 'Prototypes & Academic')
      return (
        project.status.includes('Academic') || project.status.includes('Concept')
      );
    return true;
  });

  return (
    <section id="work" className="py-24 lg:py-32 border-b border-[#30332D]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeading
          eyebrow="01 / SELECTED WORK"
          title={
            <>
              Ideas turned into<br />
              <span className="text-[#C7F36B]">real digital experiences.</span>
            </>
          }
          description="A curated catalog of eight projects exploring full-stack engineering, AI-powered products, business software, and digital experiences."
        />

        {/* Filter Navigation with Refined Precision Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-[#30332D]/40 pb-4">
          <span className="text-xs font-mono text-[#9B9E95] mr-2 uppercase tracking-wider select-none">
            Filter:
          </span>
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              type="button"
              className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider rounded-[2px] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] ${
                filter === opt
                  ? 'bg-[#C7F36B] text-[#0D0E0C] font-semibold shadow-[0_0_14px_rgba(199,243,107,0.22)]'
                  : 'text-[#9B9E95] hover:text-[#F5F5EF] hover:bg-[#171916]/80'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Dynamic Project Grid with Smooth Layout Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="space-y-8"
          >
            {filter === 'All' ? (
              <>
                {/* Featured Project 01: YatraMind (Full Width) */}
                <motion.div
                  variants={fadeUpVariants}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  <ProjectCard project={PROJECTS[0]} layout="featured" />
                </motion.div>

                {/* Two Column Grid: FreedomBajar & CUTROOM */}
                <motion.div
                  variants={fadeUpVariants}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  <ProjectCard project={PROJECTS[1]} layout="standard" />
                  <ProjectCard project={PROJECTS[2]} layout="standard" />
                </motion.div>

                {/* Featured Project 02: MediVault AI (Full Width) */}
                <motion.div
                  variants={fadeUpVariants}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  <ProjectCard project={PROJECTS[7]} layout="featured" />
                </motion.div>

                {/* Two Column Grid: NexGoal & Retail POS */}
                <motion.div
                  variants={fadeUpVariants}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  <ProjectCard project={PROJECTS[3]} layout="standard" />
                  <ProjectCard project={PROJECTS[4]} layout="standard" />
                </motion.div>

                {/* Two Column Grid: Dubai Cleaning Service Website & Astrology App */}
                <motion.div
                  variants={fadeUpVariants}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  <ProjectCard project={PROJECTS[5]} layout="standard" />
                  <ProjectCard project={PROJECTS[6]} layout="standard" />
                </motion.div>
              </>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProjects.map((project) => (
                  <motion.div key={project.id} variants={fadeUpVariants}>
                    <ProjectCard project={project} layout="standard" />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Verification Note Callout */}
        <div className="mt-16 p-4 sm:p-6 bg-[#171916]/60 border border-[#30332D] rounded-[2px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#9B9E95]">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
            <span>
              STATUS TRANSPARENCY: All projects clearly designate whether they are live products, client engagements, academic prototypes, or in-development concepts.
            </span>
          </div>
          <a
            href="https://github.com/Nawarajkarki30"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C7F36B] hover:text-[#d6f888] underline uppercase tracking-wider whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded-[2px] px-1"
          >
            GitHub Profile →
          </a>
        </div>

      </div>
    </section>
  );
};
