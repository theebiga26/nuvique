import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface ChevronButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'cream' | 'navy' | 'light' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  title?: string;
  disabled?: boolean;
}

export const ChevronButton: React.FC<ChevronButtonProps> = ({
  children,
  onClick,
  href,
  type = 'button',
  variant = 'cream',
  size = 'md',
  className = '',
  title,
  disabled = false,
}) => {
  // Sizing configurations matching the reference button geometry
  const sizeConfig = {
    sm: {
      btn: 'h-9 px-3.5 sm:px-4 text-[10px] sm:text-[11px] gap-2.5',
      badge: 'w-6 h-6 text-[10px]',
      icon: 'w-3.5 h-3.5',
      shadow: 'shadow-[3px_3px_0px_#082052] hover:shadow-[1px_1px_0px_#082052]',
      shadowLight: 'shadow-[3px_3px_0px_#F8F0E5] hover:shadow-[1px_1px_0px_#F8F0E5]',
    },
    md: {
      btn: 'h-11 px-5 sm:px-6 text-xs sm:text-sm gap-3.5',
      badge: 'w-7 h-7 sm:w-8 sm:h-8 text-xs',
      icon: 'w-4 h-4',
      shadow: 'shadow-[4px_4px_0px_#082052] hover:shadow-[2px_2px_0px_#082052]',
      shadowLight: 'shadow-[4px_4px_0px_#F8F0E5] hover:shadow-[2px_2px_0px_#F8F0E5]',
    },
    lg: {
      btn: 'h-13 px-6 sm:px-8 text-sm sm:text-base gap-4',
      badge: 'w-8 h-8 sm:w-9 sm:h-9 text-sm',
      icon: 'w-4 h-4 sm:w-5 sm:h-5',
      shadow: 'shadow-[5px_5px_0px_#082052] hover:shadow-[2px_2px_0px_#082052]',
      shadowLight: 'shadow-[5px_5px_0px_#F8F0E5] hover:shadow-[2px_2px_0px_#F8F0E5]',
    },
  }[size];

  // Color combinations strictly within the duotone palette (#082052 & #F8F0E5)
  // Exact to user reference: Crisp rectangular box + Hard brutalist drop-shadow + Circle arrow badge on right
  const variantConfig = {
    // Primary Light/Cream: Warm cream body, deep navy border & text, deep navy circle arrow badge, deep navy drop-shadow
    cream: {
      container: `bg-[#F8F0E5] text-[#082052] border-2 border-[#082052] ${sizeConfig.shadow} hover:bg-[#F8F0E5]`,
      text: 'text-[#082052]',
      circle: 'bg-[#082052] text-[#F8F0E5] border border-[#082052]',
      arrow: 'text-[#F8F0E5]',
    },
    // Primary Navy (for contrast): Deep navy body, warm cream text, warm cream circle arrow badge, deep navy drop-shadow
    navy: {
      container: `bg-[#082052] text-[#F8F0E5] border-2 border-[#082052] ${sizeConfig.shadow} hover:bg-[#082052]`,
      text: 'text-[#F8F0E5]',
      circle: 'bg-[#F8F0E5] text-[#082052] border border-[#F8F0E5]',
      arrow: 'text-[#082052]',
    },
    // Light version for dark containers: Warm cream body & circle on navy backgrounds, warm cream drop-shadow
    light: {
      container: `bg-[#F8F0E5] text-[#082052] border-2 border-[#F8F0E5] ${sizeConfig.shadowLight}`,
      text: 'text-[#082052]',
      circle: 'bg-[#082052] text-[#F8F0E5] border border-[#082052]',
      arrow: 'text-[#F8F0E5]',
    },
    // Ghost/Outline for dark containers: Transparent with cream border, cream text, cream circle, cream drop-shadow
    outline: {
      container: `bg-transparent text-[#F8F0E5] border-2 border-[#F8F0E5] ${sizeConfig.shadowLight} hover:bg-[#F8F0E5]/10`,
      text: 'text-[#F8F0E5]',
      circle: 'bg-[#F8F0E5] text-[#082052] border border-[#F8F0E5]',
      arrow: 'text-[#082052]',
    },
  }[variant];

  const commonClasses = `
    group relative inline-flex items-center justify-between
    font-mono font-black uppercase tracking-[0.18em] leading-none
    transition-all duration-200 select-none
    hover:translate-x-[2px] hover:translate-y-[2px]
    active:translate-x-[4px] active:translate-y-[4px] active:shadow-none
    ${sizeConfig.btn}
    ${variantConfig.container}
    ${disabled ? 'opacity-50 pointer-events-none cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const content = (
    <>
      {/* Label Text Centered */}
      <span className={`truncate ${variantConfig.text}`}>
        {children}
      </span>

      {/* Protruding Right Circular Arrow Pill Badge matching user reference */}
      <span
        className={`rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${sizeConfig.badge} ${variantConfig.circle}`}
        aria-hidden="true"
      >
        <ChevronRight
          className={`${sizeConfig.icon} ${variantConfig.arrow} stroke-[2.8] transition-transform duration-200 group-hover:translate-x-0.5`}
        />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick as any}
        className={commonClasses}
        title={title}
        aria-disabled={disabled}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={commonClasses}
      title={title}
    >
      {content}
    </button>
  );
};

export default ChevronButton;
