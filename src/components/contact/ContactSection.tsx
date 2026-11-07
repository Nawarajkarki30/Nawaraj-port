import { Button } from '../ui/Button';


interface ContactSectionProps {
  onOpenModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenModal }) => {
  const githubUrl = 'https://github.com/Nawarajkarki30';

  return (
    <section id="contact" className="py-28 lg:py-36 relative overflow-hidden architectural-grid border-b border-[#30332D]">
      {/* Background radial glow */}
      <div className="absolute inset-0 architectural-radial pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C7F36B]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        <div className="max-w-3xl space-y-6 sm:space-y-8">
          
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#C7F36B]"></span>
            <span className="text-xs font-mono tracking-widest text-[#C7F36B] uppercase">
              HAVE SOMETHING IN MIND?
            </span>
          </div>

          {/* Large headline */}
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-medium tracking-tight text-[#F5F5EF] leading-[1.08]">
            Let’s build something<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C7F36B] via-[#C7F36B] to-[#F5F5EF]">
              worth using.
            </span>
          </h2>

          {/* Supporting paragraph */}
          <p className="text-lg sm:text-xl text-[#9B9E95] font-normal leading-relaxed max-w-2xl">
            Have a product idea, business challenge, or opportunity to collaborate? I’m always interested in discussing meaningful digital projects.
          </p>

          {/* Action CTAs using Unified Button System */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              size="lg"
              arrow="up-right"
              onClick={onOpenModal}
              aria-label="Start a conversation with Nawaraj Karki"
            >
              Start a Conversation
            </Button>

            <Button
              variant="secondary"
              size="lg"
              arrow="up-right"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Nawaraj Karki's GitHub profile"
            >
              GitHub / Nawarajkarki30
            </Button>
          </div>

          {/* Direct availability status */}
          <div className="pt-8 flex items-center gap-3 text-xs font-mono text-[#9B9E95]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7F36B] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C7F36B]"></span>
            </span>
            <span>AVAILABLE FOR FREELANCE PROJECTS & SELECT ENGINEERING OPPORTUNITIES</span>
          </div>

        </div>

      </div>
    </section>
  );
};
