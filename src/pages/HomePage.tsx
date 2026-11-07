import { HeroSection } from '../components/hero/HeroSection';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SERVICES } from '../data/projects';
import { Button } from '../components/ui/Button';
import { ContactSection } from '../components/contact/ContactSection';
import { useNavigate } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <main className="w-full">
      {/* 1. Cinematic Homepage Hero with 3D Architectural Portal */}
      <HeroSection onOpenContact={() => navigate('/contact')} />

      {/* 2. Selected Work Section with Rich Artwork, Intentional Rhythm & Filters */}
      <ProjectsSection />

      {/* 3. Core Capabilities / What I Do Preview */}
      <section className="py-24 lg:py-32 border-b border-[#30332D]/40 relative bg-[#0D0E0C] text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="02 / WHAT I DO"
              title={
                <>
                  From a complex idea<br />
                  <span className="text-[#C7F36B]">to a working product.</span>
                </>
              }
              description="Engineering modern web applications, mobile architectures, AI products, and business software."
              className="mb-0"
            />

            <Button
              variant="secondary"
              size="md"
              arrow="right"
              to="/services"
              className="shrink-0 self-start sm:self-end"
            >
              Explore Services & Deliverables
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.number}
                className="p-6 bg-[#171916]/60 border border-[#30332D] space-y-4 hover:border-[#C7F36B]/50 transition-colors"
              >
                <div className="text-2xl font-mono text-[#C7F36B]">{s.number}</div>
                <h3 className="text-lg font-display font-medium text-[#F5F5EF]">{s.title}</h3>
                <p className="text-xs text-[#9B9E95] leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. About & Philosophy Teaser */}
      <section className="py-24 lg:py-32 border-b border-[#30332D]/40 relative bg-[#0D0E0C] text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-14 bg-[#171916] border border-[#30332D] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs font-mono text-[#C7F36B] uppercase tracking-widest">
                03 / ABOUT ME
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-medium text-[#F5F5EF]">
                Engineering ideas. Building what matters.
              </h2>
              <p className="text-base text-[#9B9E95] leading-relaxed max-w-2xl">
                I’m Nawaraj Karki, a developer and product builder interested in turning real-world problems into useful digital experiences. Currently a final-year bachelor’s student at Itahari International College (affiliated with London Metropolitan University).
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
              <Button
                variant="primary"
                size="lg"
                arrow="right"
                to="/about"
                className="w-full justify-center"
              >
                Read Full Story & Toolkit
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Final Call to Action */}
      <ContactSection onOpenModal={() => navigate('/contact')} />
    </main>
  );
};
