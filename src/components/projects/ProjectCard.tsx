import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { ProjectArtwork } from './ProjectArtwork';
import { Button } from '../ui/Button';

interface ProjectCardProps {
  project: Project;
  layout?: 'featured' | 'standard';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, layout = 'standard' }) => {
  const isFeatured = layout === 'featured';

  return (
    <article
      className={`group relative bg-[#141613]/90 hover:bg-[#181a16] border border-[#30332D] hover:border-[#C7F36B]/45 rounded-[2px] transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-md hover:shadow-[0_16px_40px_rgba(0,0,0,0.65)] hover:-translate-y-[2px] ${
        isFeatured
          ? 'lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-stretch'
          : 'col-span-1'
      }`}
    >
      {/* Project Visual / Artwork Container */}
      <div
        className={`relative overflow-hidden border-b border-[#30332D] ${
          isFeatured
            ? 'lg:col-span-7 xl:col-span-8 lg:border-b-0 lg:border-r border-[#30332D] min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]'
            : 'aspect-[16/10] sm:aspect-[16/9] min-h-[220px] sm:min-h-[260px]'
        }`}
      >
        <Link
          to={`/work/${project.id}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block w-full h-full overflow-hidden"
        >
          <div className="w-full h-full transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]">
            <ProjectArtwork
              projectId={project.id}
              altText={`${project.title} - ${project.category}`}
            />
          </div>
        </Link>

        {/* Floating Category / Status Tag */}
        <div className="absolute top-4 left-4 z-20 pointer-events-none">
          <StatusBadge status={project.status} size="sm" />
        </div>
      </div>

      {/* Card Content & Metadata */}
      <div
        className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
          isFeatured ? 'lg:col-span-5 xl:col-span-4' : 'flex-1'
        }`}
      >
        <div className="space-y-4">
          {/* Eyebrow / Category */}
          <div className="flex items-center justify-between text-xs font-mono text-[#9B9E95]">
            <span className="uppercase tracking-widest text-[#C7F36B]/90 font-medium">
              {project.category}
            </span>
          </div>

          {/* Project Title with smooth interactive translation */}
          <h3
            className={`font-display font-medium text-[#F5F5EF] group-hover:text-[#C7F36B] transition-colors duration-250 tracking-tight ${
              isFeatured ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl sm:text-2xl'
            }`}
          >
            <Link
              to={`/work/${project.id}`}
              className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded-[2px] transition-transform duration-250 group-hover:translate-x-1"
            >
              <span>{project.title}</span>
            </Link>
          </h3>

          {/* Short Project Description */}
          <p className="text-sm sm:text-base text-[#9B9E95] font-normal leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>

          {/* Verified Tech Stack Tags Only */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[11px] font-mono text-[#9B9E95] bg-[#0D0E0C]/90 border border-[#30332D] rounded-[2px] group-hover:border-[#42463e] transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action CTAs using Unified Button System */}
        <div className="pt-6 sm:pt-8 mt-6 border-t border-[#30332D]/60 flex items-center justify-between gap-4">
          <Button
            variant="editorial"
            size="sm"
            arrow="up-right"
            to={`/work/${project.id}`}
            aria-label={`View case study for ${project.title}`}
          >
            View Case Study
          </Button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live website for ${project.title}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#C7F36B] hover:text-[#d6f888] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded-[2px] px-1 py-0.5"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
