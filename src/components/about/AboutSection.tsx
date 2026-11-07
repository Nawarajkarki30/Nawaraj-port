import { SectionHeading } from '../ui/SectionHeading';
import { GraduationCap, Terminal, Compass } from 'lucide-react';


export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 lg:py-32 border-b border-[#30332D]/40 relative bg-[#0D0E0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeading
          eyebrow="03 / ABOUT ME"
          title={
            <>
              Engineering ideas.<br />
              <span className="text-[#C7F36B]">Building what matters.</span>
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sophisticated Portrait Silhouette Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[4/5] bg-[#171916] border border-[#30332D] overflow-hidden flex flex-col justify-between p-8 group hover:border-[#C7F36B]/40 transition-colors">
              {/* Subtle background grid & radial glow */}
              <div className="absolute inset-0 architectural-grid opacity-30" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#C7F36B]/5 rounded-full blur-3xl pointer-events-none" />

              {/* Top metadata */}
              <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#9B9E95]">
                <span className="tracking-widest uppercase">PORTRAIT_PLACEHOLDER</span>
                <span className="text-[#C7F36B]">NK_STUDIO</span>
              </div>

              {/* Center Monogram / Architectural Silhouette */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-full border border-[#30332D] bg-[#141613] flex items-center justify-center shadow-inner relative group-hover:scale-105 transition-transform duration-300">
                  <div className="absolute inset-1 rounded-full border border-[#C7F36B]/30 border-dashed animate-[spin_24s_linear_infinite]" />
                  <span className="text-3xl font-display font-bold text-[#F5F5EF] tracking-wider">
                    NK
                  </span>
                </div>
                <div className="mt-5 text-base font-display font-medium text-[#F5F5EF]">
                  Nawaraj Karki
                </div>
                <div className="text-xs font-mono text-[#C7F36B] tracking-wider uppercase mt-1">
                  Developer & Product Builder
                </div>
              </div>

              {/* Bottom Architectural Verification Stamp */}
              <div className="relative z-10 pt-4 border-t border-[#30332D]/70 text-[10px] font-mono text-[#9B9E95] space-y-1">
                <div className="flex justify-between">
                  <span>LOCATION</span>
                  <span className="text-[#F5F5EF]">Nepal · Global Remote</span>
                </div>
                <div className="flex justify-between">
                  <span>ACADEMIC STATUS</span>
                  <span className="text-[#C7F36B]">Final-Year Bachelor's</span>
                </div>
              </div>
            </div>

            {/* Direct Asset Replacement Note */}
            <div className="p-3 bg-[#171916]/50 border border-[#30332D]/60 text-[11px] font-mono text-[#9B9E95] flex items-start gap-2">
              <span className="text-[#C7F36B] font-bold">NOTE:</span>
              <span>
                To display a personal photograph, add your portrait image to the workspace assets. No artificial likeness has been fabricated.
              </span>
            </div>
          </div>

          {/* Right Column: Exact Biography & Education */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Biography text blocks as instructed */}
            <div className="space-y-5 text-base sm:text-lg text-[#9B9E95] font-normal leading-relaxed">
              <p className="text-xl sm:text-2xl text-[#F5F5EF] font-display font-normal leading-snug">
                I’m Nawaraj Karki, a developer and product builder interested in turning real-world problems into useful digital experiences.
              </p>

              <p>
                My work spans full-stack web development, mobile applications, AI-assisted products, and practical business software.
              </p>

              <p>
                I enjoy understanding how a product should work, designing its architecture, and bringing the experience to life through development.
              </p>

              <p>
                I’m currently a final-year bachelor’s student at Itahari International College, affiliated with London Metropolitan University.
              </p>

              <p className="text-[#F5F5EF] border-l-2 border-[#C7F36B] pl-4 py-1">
                My focus is on creating software that is both technically thoughtful and genuinely useful.
              </p>
            </div>

            {/* Section 10: Verified Education Section */}
            <div className="pt-8 border-t border-[#30332D]">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-4 h-4 text-[#C7F36B]" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#C7F36B]">
                  ACADEMIC FOUNDATION
                </span>
              </div>

              <div className="p-6 bg-[#171916] border border-[#30332D] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h4 className="text-xl font-display font-medium text-[#F5F5EF]">
                    Itahari International College
                  </h4>
                  <span className="text-xs font-mono text-[#C7F36B] uppercase tracking-wider">
                    Final-Year Bachelor’s Student
                  </span>
                </div>

                <div className="text-sm font-sans text-[#9B9E95]">
                  Affiliated with <span className="text-[#F5F5EF] font-medium">London Metropolitan University</span>
                </div>

                <div className="text-xs font-mono text-[#9B9E95]/80 pt-2 border-t border-[#30332D]/50">
                  Focusing on software development, web systems, database design, and algorithmic problem-solving.
                </div>
              </div>
            </div>

            {/* Core Working Principles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-[#141613] border border-[#30332D]/70 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#C7F36B] uppercase tracking-wider">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Technical Clarity</span>
                </div>
                <p className="text-xs text-[#9B9E95] leading-relaxed">
                  Clear data models, intentional typing, and scalable component hierarchies over fragile quick-fixes.
                </p>
              </div>

              <div className="p-4 bg-[#141613] border border-[#30332D]/70 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#C7F36B] uppercase tracking-wider">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Pragmatic Solutions</span>
                </div>
                <p className="text-xs text-[#9B9E95] leading-relaxed">
                  Building software around real user workflows and operational requirements, not fleeting hype.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
