import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showBadge?: boolean;
  badgeText?: string;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showBadge = false,
  badgeText,
  className = ''
}) => {
  // Height sizing
  const heightClass = size === 'sm' ? 'h-5' : size === 'lg' ? 'h-6 sm:h-8' : 'h-6 sm:h-7';

  return (
    <div className={`fixpoint-logo flex items-center gap-2 select-none text-white ${className}`}>
      <svg
        viewBox="0 0 112 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClass} w-auto overflow-visible shrink-0 transition-opacity duration-200 group-hover:opacity-95`}
        aria-label="FixPoint"
      >
        <defs>
          <filter id="fixpoint-cyan-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Muted Slate Mechanical Gear (from the user mockup photo) */}
        <g className="transition-transform duration-500 ease-out group-hover:rotate-45 origin-[16px_16px]">
          {/* 8-tooth mechanical spur gear */}
          <path
            d="M 27.078 14.344 L 27.078 17.656 L 23.824 18.098 L 23.016 20.051 L 25.004 22.660 L 22.660 25.004 L 20.051 23.016 L 18.098 23.824 L 17.656 27.078 L 14.344 27.078 L 13.902 23.824 L 11.949 23.016 L 9.340 25.004 L 6.996 22.660 L 8.984 20.051 L 8.176 18.098 L 4.922 17.656 L 4.922 14.344 L 8.176 13.902 L 8.984 11.949 L 6.996 9.340 L 9.340 6.996 L 11.949 8.984 L 13.902 8.176 L 14.344 4.922 L 17.656 4.922 L 18.098 8.176 L 20.051 8.984 L 22.660 6.996 L 25.004 9.340 L 23.016 11.949 L 23.824 13.902 Z"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Inner dynamic loop with gap at top-left */}
          <path
            d="M 12.055 17.438 C 10.480 13.117 15.992 9.773 19.098 13.164 C 22.203 16.551 18.391 21.750 14.227 19.805"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </g>

        {/* 2. Vector Typography 'FixPoint' (Adapts to Dark & Light theme via currentColor) */}
        {/* 'F' */}
        <path
          d="M 38.297 22.5 L 35.625 22.5 L 35.625 9.641 L 42.984 9.641 L 42.984 11.875 L 38.297 11.875 L 38.297 15.188 L 42.656 15.188 L 42.656 17.422 L 38.297 17.422 Z"
          fill="currentColor"
        />
        {/* 'i' in Fix */}
        <path
          d="M 46.632 8.812 C 47.027 8.812 47.370 8.906 47.663 9.094 C 47.952 9.281 48.101 9.633 48.101 10.141 C 48.101 10.633 47.952 10.977 47.663 11.172 C 47.370 11.359 47.027 11.453 46.632 11.453 C 46.226 11.453 45.882 11.359 45.601 11.172 C 45.319 10.977 45.179 10.633 45.179 10.141 C 45.179 9.633 45.319 9.281 45.601 9.094 C 45.882 8.906 46.226 8.812 46.632 8.812 Z M 47.976 12.672 L 47.976 22.5 L 45.288 22.5 L 45.288 12.672 Z"
          fill="currentColor"
        />
        {/* 'x' */}
        <path
          d="M 52.794 17.484 L 49.622 12.672 L 52.669 12.672 L 54.575 15.797 L 56.497 12.672 L 59.544 12.672 L 56.341 17.484 L 59.684 22.5 L 56.638 22.5 L 54.575 19.141 L 52.497 22.5 L 49.466 22.5 Z"
          fill="currentColor"
        />
        {/* 'P' */}
        <path
          d="M 65.495 9.641 C 67.151 9.641 68.358 10.000 69.120 10.719 C 69.889 11.438 70.276 12.418 70.276 13.656 C 70.276 14.406 70.120 15.109 69.807 15.766 C 69.495 16.414 68.971 16.934 68.245 17.328 C 67.514 17.727 66.530 17.922 65.292 17.922 L 64.120 17.922 L 64.120 22.5 L 61.401 22.5 L 61.401 9.641 Z M 65.354 11.875 L 64.120 11.875 L 64.120 15.703 L 65.010 15.703 C 65.780 15.703 66.390 15.555 66.839 15.250 C 67.284 14.938 67.510 14.438 67.510 13.750 C 67.510 12.500 66.792 11.875 65.354 11.875 Z"
          fill="currentColor"
        />
        {/* 'o' */}
        <path
          d="M 81.408 17.562 C 81.408 19.199 80.978 20.465 80.127 21.359 C 79.271 22.246 78.104 22.688 76.627 22.688 C 75.709 22.688 74.892 22.492 74.174 22.094 C 73.463 21.688 72.908 21.105 72.502 20.344 C 72.096 19.586 71.892 18.656 71.892 17.562 C 71.892 15.938 72.314 14.688 73.158 13.812 C 74.010 12.930 75.182 12.484 76.674 12.484 C 77.600 12.484 78.416 12.688 79.127 13.094 C 79.834 13.492 80.392 14.062 80.799 14.812 C 81.205 15.562 81.408 16.480 81.408 17.562 Z M 74.627 17.562 C 74.627 18.543 74.783 19.281 75.096 19.781 C 75.416 20.273 75.939 20.516 76.658 20.516 C 77.365 20.516 77.877 20.273 78.189 19.781 C 78.510 19.281 78.674 18.543 78.674 17.562 C 78.674 16.594 78.510 15.871 78.189 15.391 C 77.877 14.902 77.361 14.656 76.643 14.656 C 75.932 14.656 75.416 14.902 75.096 15.391 C 74.783 15.871 74.627 16.594 74.627 17.562 Z"
          fill="currentColor"
        />

        {/* 'i' in Point: stem */}
        <rect x="83.629" y="12.672" width="2.680" height="9.828" fill="currentColor" rx="0.3" />

        {/* 'i' in Point: Electric Cyan Dot with Glow (Centered EXACTLY above stem) */}
        {/* Soft glow halo */}
        <circle cx="84.969" cy="10.141" r="3.2" fill="#0EA5E9" opacity="0.35" />
        {/* Core precision focal dot */}
        <circle cx="84.969" cy="10.141" r="1.65" fill="#0EA5E9" filter="url(#fixpoint-cyan-glow)" />

        {/* 'n' */}
        <path
          d="M 94.695 12.484 C 95.746 12.484 96.590 12.773 97.227 13.344 C 97.859 13.918 98.180 14.836 98.180 16.094 L 98.180 22.5 L 95.508 22.5 L 95.508 16.766 C 95.508 16.059 95.375 15.527 95.117 15.172 C 94.867 14.820 94.465 14.641 93.914 14.641 C 93.102 14.641 92.543 14.922 92.242 15.484 C 91.949 16.039 91.805 16.836 91.805 17.875 L 91.805 22.5 L 89.117 22.5 L 89.117 12.672 L 91.164 12.672 L 91.523 13.938 L 91.664 13.938 C 91.977 13.430 92.402 13.059 92.945 12.828 C 93.496 12.602 94.078 12.484 94.695 12.484 Z"
          fill="currentColor"
        />
        {/* 't' */}
        <path
          d="M 105.084 20.531 C 105.385 20.531 105.670 20.508 105.943 20.453 C 106.225 20.391 106.498 20.320 106.771 20.234 L 106.771 22.234 C 106.479 22.352 106.119 22.453 105.693 22.547 C 105.275 22.641 104.811 22.688 104.303 22.688 C 103.717 22.688 103.193 22.594 102.725 22.406 C 102.264 22.211 101.900 21.875 101.631 21.406 C 101.357 20.930 101.225 20.266 101.225 19.422 L 101.225 14.688 L 99.943 14.688 L 99.943 13.547 L 101.428 12.656 L 102.193 10.578 L 103.912 10.578 L 103.912 12.672 L 106.662 12.672 L 106.662 14.688 L 103.912 14.688 L 103.912 19.422 C 103.912 19.797 104.014 20.078 104.225 20.266 C 104.443 20.445 104.729 20.531 105.084 20.531 Z"
          fill="currentColor"
        />
      </svg>

      {showBadge && badgeText && (
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/80 font-mono font-medium leading-normal shrink-0">
          {badgeText}
        </span>
      )}
    </div>
  );
};

export default Logo;
