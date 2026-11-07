import React from 'react';
import { TOOLKIT_CATEGORIES } from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { ShieldCheck } from 'lucide-react';

export const ToolkitSection: React.FC = () => {
  return (
    <section id="toolkit" className="py-24 lg:py-32 border-b border-[#30332D]/40 relative bg-[#0D0E0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeading
          eyebrow="04 / MY TOOLKIT"
          title={
            <>
              The tools behind<br />
              <span className="text-[#C7F36B]">the experience.</span>
            </>
          }
          description="Curated tools and engineering primitives used across active projects and prototypes — strictly verified without inflated claims."
        />

        {/* Sophisticated Horizontal Typographic Bands */}
        <div className="border-t border-[#30332D] space-y-0">
          {TOOLKIT_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.category}
              className="border-b border-[#30332D] py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start group hover:bg-[#171916]/30 transition-colors"
            >
              {/* Category Eyebrow & Description */}
              <div className="lg:col-span-4 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-[#C7F36B]">0{idx + 1}</span>
                  <h3 className="text-xl sm:text-2xl font-display font-medium text-[#F5F5EF]">
                    {cat.category}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#9B9E95] font-normal leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Monochrome Typographic Skill Grid */}
              <div className="lg:col-span-8 flex flex-wrap gap-2.5 sm:gap-3 items-center">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group/item inline-flex items-center gap-2 px-4 py-2 bg-[#171916] hover:bg-[#1f221e] border border-[#30332D] hover:border-[#C7F36B]/60 rounded-none transition-all duration-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#30332D] group-hover/item:bg-[#C7F36B] transition-colors" />
                    <span className="text-xs sm:text-sm font-mono text-[#F5F5EF] group-hover/item:text-[#C7F36B] transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Verified Tech Standards Callout */}
        <div className="mt-12 p-4 bg-[#141613] border border-[#30332D]/80 flex items-center justify-between gap-4 text-xs font-mono text-[#9B9E95]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#C7F36B]" />
            <span>
              VERIFIED STACK POLICY: Only technologies actively employed in documented projects are presented. No unverified frameworks or speculative expertise.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
