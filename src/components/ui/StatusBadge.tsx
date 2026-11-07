import type { ProjectStatus } from '../../types';


interface StatusBadgeProps {
  status: ProjectStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getColors = () => {
    switch (status) {
      case 'Live Product':
        return 'bg-[#C7F36B]/10 text-[#C7F36B] border-[#C7F36B]/30';
      case 'Client Work':
        return 'bg-blue-500/10 text-blue-300 border-blue-500/30';
      case 'Personal Project':
        return 'bg-amber-400/10 text-amber-300 border-amber-400/30';
      case 'Academic Project':
      case 'Academic Prototype':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
      case 'In Development':
      case 'Concept / Prototype':
      default:
        return 'bg-neutral-500/10 text-neutral-300 border-neutral-600/40';
    }
  };

  const isLive = status === 'Live Product';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono uppercase tracking-wider rounded-full border backdrop-blur-sm transition-all duration-300 ${
        size === 'sm' ? 'text-[10px] px-2.5 py-0.5' : 'text-xs px-3 py-1'
      } ${getColors()}`}
    >
      {isLive && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7F36B] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C7F36B]"></span>
        </span>
      )}
      <span>{status}</span>
    </span>
  );
};
