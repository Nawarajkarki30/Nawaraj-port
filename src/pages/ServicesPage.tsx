import { useEffect } from 'react';
import { ServicesSection } from '../components/services/ServicesSection';
import { Button } from '../components/ui/Button';

export const ServicesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-16 sm:pt-20 lg:pt-20 min-h-screen bg-[#0D0E0C]">
      <ServicesSection />

      {/* Restrained Final CTA */}
      <section className="py-16 sm:py-20 lg:py-24 border-b border-[#30332D]/40 text-left bg-[#0D0E0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 lg:p-14 bg-[#171916] border border-[#30332D] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <div className="text-xs font-mono text-[#C7F36B] uppercase tracking-widest">
                START A CONVERSATION
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-medium text-[#F5F5EF] tracking-tight">
                Have an idea worth building?
              </h2>
              <p className="text-sm sm:text-base text-[#9B9E95] leading-relaxed">
                Let’s explore how technology could turn your idea into a useful digital experience.
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              arrow="up-right"
              to="/contact"
              className="shrink-0"
            >
              Discuss a Project
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};
