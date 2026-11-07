import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { StatusBadge } from '../components/ui/StatusBadge';
import { ProjectArtwork } from '../components/projects/ProjectArtwork';
import { Button } from '../components/ui/Button';

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const projectIndex = PROJECTS.findIndex((p) => p.id === id);
  const project = PROJECTS[projectIndex];

  // Scroll to top on page mount or param change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-display font-medium text-[#F5F5EF]">Project Not Found</h1>
        <p className="mt-4 text-[#9B9E95]">The requested case study could not be located.</p>
        <div className="mt-8">
          <Button variant="primary" size="md" to="/">
            Return to Overview
          </Button>
        </div>
      </div>
    );
  }

  // Next project logic
  const nextIndex = (projectIndex + 1) % PROJECTS.length;
  const nextProject = PROJECTS[nextIndex];

  return (
    <article className="min-h-screen pt-28 pb-24 bg-[#0D0E0C] text-[#F5F5EF] text-left">
      
      {/* Top Navigation & Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9B9E95] hover:text-[#C7F36B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Selected Work</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Block: Title, Category, Status */}
        <header className="space-y-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono text-[#C7F36B] uppercase tracking-widest">
              {project.category}
            </span>
            <span className="text-[#30332D]">·</span>
            <StatusBadge status={project.status} size="md" />
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-medium tracking-tight text-[#F5F5EF] leading-[1.08]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-2xl text-[#9B9E95] font-normal leading-relaxed">
            {project.shortDescription}
          </p>

          {/* External Links */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <Button
                variant="primary"
                size="md"
                arrow="up-right"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Live Website
              </Button>
            )}

            <Button
              variant="secondary"
              size="md"
              arrow="up-right"
              href="https://github.com/Nawarajkarki30"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Profile
            </Button>
          </div>
        </header>

        {/* 1. Large Cinematic Project Cover */}
        <section className="relative w-full rounded-sm border border-[#30332D] bg-[#171916] overflow-hidden shadow-2xl">
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full">
            <ProjectArtwork projectId={project.id} className="h-full min-h-[360px]" />
          </div>
          <div className="p-4 bg-[#141613] border-t border-[#30332D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-[#9B9E95]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C7F36B]" />
              <span>VISUAL DIRECTION: {project.visualDirection}</span>
            </div>
            <span className="text-[10px] text-[#9B9E95]/70 uppercase">
              CONCEPTUAL PRODUCT ARTWORK · PORTFOLIO VISUALIZATION
            </span>
          </div>
        </section>

        {/* 2. Structured Editorial Deep-Dive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Case Study Columns (Left) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* The Problem & The Solution */}
            <section className="space-y-8">
              <div className="p-8 bg-[#171916] border border-[#30332D] space-y-4">
                <div className="text-xs font-mono uppercase tracking-widest text-[#C7F36B]">
                  01 / THE PROBLEM
                </div>
                <h2 className="text-2xl font-display font-medium text-[#F5F5EF]">
                  Challenge & Context
                </h2>
                <p className="text-base sm:text-lg text-[#9B9E95] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-8 bg-[#171916] border border-[#30332D] space-y-4">
                <div className="text-xs font-mono uppercase tracking-widest text-[#C7F36B]">
                  02 / THE SOLUTION
                </div>
                <h2 className="text-2xl font-display font-medium text-[#F5F5EF]">
                  Engineered Approach
                </h2>
                <p className="text-base sm:text-lg text-[#9B9E95] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </section>

            {/* Role and Contribution */}
            <section className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C7F36B]">
                03 / ROLE & CONTRIBUTION
              </div>
              <h2 className="text-2xl font-display font-medium text-[#F5F5EF]">
                What I Architected & Built
              </h2>
              <div className="p-6 bg-[#141613] border border-[#30332D] text-base text-[#9B9E95] leading-relaxed">
                {project.roleAndContribution}
              </div>
            </section>

            {/* Verified Capabilities */}
            <section className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C7F36B]">
                04 / CAPABILITIES & WORKFLOWS
              </div>
              <h2 className="text-2xl font-display font-medium text-[#F5F5EF]">
                Verified Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.verifiedCapabilities.map((cap, i) => (
                  <div key={i} className="p-4 bg-[#171916] border border-[#30332D] flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B] mt-2 shrink-0" />
                    <span className="text-sm text-[#F5F5EF] leading-relaxed">{cap}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Design & Technical Decisions */}
            <section className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C7F36B]">
                05 / ENGINEERING DECISIONS
              </div>
              <h2 className="text-2xl font-display font-medium text-[#F5F5EF]">
                Architectural Rationale
              </h2>
              <ul className="space-y-3">
                {project.designAndTechnicalDecisions.map((decision, i) => (
                  <li key={i} className="p-4 bg-[#171916] border border-[#30332D] text-sm text-[#9B9E95] leading-relaxed">
                    <span className="text-[#C7F36B] font-mono mr-2">0{i + 1}.</span>
                    {decision}
                  </li>
                ))}
              </ul>
            </section>

            {/* Challenges & Lessons */}
            <section className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C7F36B]">
                06 / CHALLENGES & TAKEAWAYS
              </div>
              <h2 className="text-2xl font-display font-medium text-[#F5F5EF]">
                Lessons Learned
              </h2>
              <div className="p-6 bg-[#141613] border border-[#30332D] space-y-3">
                {project.challengesAndLessons.map((lesson, i) => (
                  <div key={i} className="text-sm text-[#9B9E95] leading-relaxed flex items-start gap-2">
                    <span className="text-[#C7F36B] font-bold">›</span>
                    <span>{lesson}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Disclaimer if present */}
            {project.disclaimer && (
              <section className="p-5 bg-[#171916]/80 border-l-2 border-[#C7F36B] border-y border-r border-[#30332D] space-y-2 text-xs font-mono text-[#9B9E95]">
                <div className="text-[#C7F36B] font-semibold flex items-center gap-2 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Content Accuracy & Transparency Notice</span>
                </div>
                <p className="leading-relaxed">{project.disclaimer}</p>
              </section>
            )}

          </div>

          {/* Right Sidebar: Verified Tech Stack & Metadata */}
          <aside className="lg:col-span-4 space-y-6 sticky top-28">
            
            {/* Tech Stack Box */}
            <div className="p-6 bg-[#171916] border border-[#30332D] space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C7F36B]">
                VERIFIED TECH STACK
              </div>
              <div className="space-y-2">
                {project.verifiedTechStack.map((tech) => (
                  <div
                    key={tech}
                    className="p-2.5 bg-[#0D0E0C] border border-[#30332D] text-xs font-mono text-[#F5F5EF] flex items-center justify-between"
                  >
                    <span>{tech}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
                  </div>
                ))}
              </div>
              <div className="text-[11px] font-mono text-[#9B9E95]/70 pt-2 border-t border-[#30332D]">
                Verified against repository and implementation specs.
              </div>
            </div>

            {/* Project Summary Box */}
            <div className="p-6 bg-[#171916] border border-[#30332D] space-y-3 text-xs font-mono text-[#9B9E95]">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C7F36B] mb-2">
                PROJECT SUMMARY
              </div>
              <div className="flex justify-between py-1 border-b border-[#30332D]/40">
                <span>PROJECT ID</span>
                <span className="text-[#F5F5EF]">{project.id}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#30332D]/40">
                <span>STATUS</span>
                <span className="text-[#C7F36B]">{project.status}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#30332D]/40">
                <span>CATEGORY</span>
                <span className="text-[#F5F5EF] text-right max-w-[200px] truncate">{project.category}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>CONTRIBUTOR</span>
                <span className="text-[#F5F5EF]">Nawaraj Karki</span>
              </div>
            </div>

            {/* Direct Connect Box */}
            <div className="p-6 bg-[#141613] border border-[#30332D] space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[#F5F5EF]">
                Interested in similar work?
              </div>
              <p className="text-xs text-[#9B9E95] leading-relaxed">
                Available for engineering custom web applications, mobile platforms, and AI prototypes.
              </p>
              <Button
                variant="primary"
                size="sm"
                arrow="right"
                href="/#contact"
                className="w-full justify-center"
              >
                Discuss Project
              </Button>
            </div>

          </aside>

        </div>

        {/* 13. Navigation to Next Project */}
        <nav className="pt-16 border-t border-[#30332D] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9B9E95] hover:text-[#C7F36B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Selected Work</span>
          </Link>

          <Link
            to={`/work/${nextProject.id}`}
            className="group p-6 bg-[#171916] hover:bg-[#1f221e] border border-[#30332D] hover:border-[#C7F36B]/60 transition-all text-right sm:max-w-md w-full flex items-center justify-between sm:justify-end gap-4"
          >
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#C7F36B]">
                NEXT CASE STUDY ›
              </div>
              <div className="text-lg font-display font-medium text-[#F5F5EF] group-hover:text-[#C7F36B] transition-colors mt-0.5">
                {nextProject.title}
              </div>
              <div className="text-xs font-mono text-[#9B9E95]">
                {nextProject.category}
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#9B9E95] group-hover:text-[#C7F36B] transition-all group-hover:translate-x-1" />
          </Link>
        </nav>

      </div>
    </article>
  );
};
