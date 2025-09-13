import React from 'react';

interface NLineBackgroundProps {
  className?: string;
}

export function NLineBackground({ className }: NLineBackgroundProps) {
  return (
    // The height is now fixed to 100px, and overflow is hidden
    <div className={`absolute inset-0 h-[100px] overflow-hidden ${className}`}>
      <svg
        // Adjusted viewBox to fit the 100px height and a reasonable width for the 'N'
        viewBox="0 0 400 100"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full" // Ensure SVG fills its parent div
      >
        <defs>
          <linearGradient id="nGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#212121" /> {/* Dark Charcoal Gray */}
            <stop offset="25%" stopColor="#4E4E4E" /> {/* Medium Gray */}
            <stop offset="50%" stopColor="#6A6A6A" /> {/* Light Gray */}
            <stop offset="75%" stopColor="#FFA71A" /> {/* Bright Yellow-Orange */}
            <stop offset="100%" stopColor="#0E0E0E" /> {/* Almost Black */}
          </linearGradient>
        </defs>
        {/* Path for the more compact 'N' shape with two distinct bends */}
        {/* M: moveto, Q: quadratic Bezier curveto */}
        <path
          d="M 50 90 Q 50 10, 100 10 L 300 90 Q 350 90, 350 10"
          fill="none"
          stroke="url(#nGradient)"
          strokeWidth="15" // 15 units thick in a 100-unit high viewBox means 15px visual thickness
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
