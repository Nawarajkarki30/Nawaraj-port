import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string | React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  className = ''
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'} ${className}`}>
      <div className={`flex items-center gap-3 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-[1px] w-6 bg-[#C7F36B]/60"></span>
        <span className="text-xs font-mono tracking-widest text-[#C7F36B] uppercase">
          {eyebrow}
        </span>
      </div>
      
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium tracking-tight text-[#F5F5EF] leading-[1.15]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#9B9E95] font-normal leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
