import { useEffect } from 'react';
import { ProjectsSection } from '../components/projects/ProjectsSection';

export const WorkPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24 min-h-screen bg-[#0D0E0C]">
      <ProjectsSection />
    </main>
  );
};
