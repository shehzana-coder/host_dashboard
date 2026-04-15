import React from 'react';

export default function AnimatedWavyRings({ className }) {
  return (
    <div className={className} aria-hidden="true">
      <svg className="awr-svg" viewBox="0 0 800 800" role="presentation">
        <defs>
          <linearGradient id="awr-metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a0a0a" />
            <stop offset="50%" stopColor="#9ea4ad" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </linearGradient>
        </defs>

        <ellipse className="awr-ring" cx="400" cy="400" rx="350" ry="250" />
        <ellipse className="awr-ring" cx="400" cy="400" rx="310" ry="220" />
        <ellipse className="awr-ring" cx="400" cy="400" rx="270" ry="190" />
        <ellipse className="awr-ring" cx="400" cy="400" rx="230" ry="160" />
        <ellipse className="awr-ring" cx="400" cy="400" rx="190" ry="130" />
        <ellipse className="awr-ring" cx="400" cy="400" rx="150" ry="100" />
      </svg>

      <style>{`
        .awr-svg{
          width: 100%;
          height: 100%;
          display: block;
        }

        .awr-ring{
          fill: none;
          stroke: url(#awr-metal);
          stroke-width: 3;
          stroke-linecap: round;
          opacity: .9;
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          animation: awr-flow 8s linear infinite;
        }

        .awr-ring:nth-of-type(2){ animation-duration: 10s; }
        .awr-ring:nth-of-type(3){ animation-duration: 12s; }
        .awr-ring:nth-of-type(4){ animation-duration: 14s; }
        .awr-ring:nth-of-type(5){ animation-duration: 16s; }
        .awr-ring:nth-of-type(6){ animation-duration: 18s; }

        @keyframes awr-flow{
          from{
            stroke-dashoffset: 1200;
            transform: rotate(0deg);
            transform-origin: center;
          }
          to{
            stroke-dashoffset: 0;
            transform: rotate(360deg);
            transform-origin: center;
          }
        }

        @media (prefers-reduced-motion: reduce){
          .awr-ring{ animation: none; stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}



