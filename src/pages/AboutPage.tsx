import { useEffect } from 'react';
import { AboutSection } from '../components/about/AboutSection';
import { ToolkitSection } from '../components/toolkit/ToolkitSection';
import { Button } from '../components/ui/Button';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24 min-h-screen bg-[#0D0E0C]">
      {/* About Section & Education */}
      <AboutSection />

      {/* Verified Toolkit & Capabilities */}
      <ToolkitSection />

      {/* Collaboration Callout */}
      <section className="py-16 border-b border-[#30332D]/40 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 bg-[#171916] border border-[#30332D] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-mono text-[#C7F36B] uppercase tracking-widest">
                LOOKING FORWARD
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-[#F5F5EF]">
                Interested in working together?
              </h3>
              <p className="text-sm text-[#9B9E95] leading-relaxed">
                Available for freelance client work, software engineering roles, and startup partnerships.
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              arrow="up-right"
              to="/contact"
              className="shrink-0"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};
