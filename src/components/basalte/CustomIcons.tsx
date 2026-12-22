import React from 'react';
import {
  Compass,
  Droplets,
  Feather,
  Flame,
  Gem,
  Leaf,
  Moon,
  Mountain,
  Sparkles,
  Sun,
  Waves,
  Wind,
} from 'lucide-react';
import type {AccordIconKey, VesselShape} from '../../data/niches';

export function BasalteMarkIcon({
  className = 'w-7 h-7',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="18,2 31,9.5 31,26.5 18,34 5,26.5 5,9.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <polygon
        points="18,7 26,11.8 26,24.2 18,29 10,24.2 10,11.8"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      <line
        x1="18"
        y1="2"
        x2="18"
        y2="14"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <circle cx="18" cy="18" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function VesselSilhouetteIcon({
  shape,
  className = 'w-6 h-6',
  active = false,
}: {
  shape: VesselShape;
  className?: string;
  active?: boolean;
}) {
  const strokeW = active ? 1.8 : 1.3;
  switch (shape) {
    case 'fluted':
      return (
        <svg viewBox="0 0 32 40" fill="none" className={className} aria-hidden="true">
          <rect x="10.5" y="4" width="11" height="7" rx="1" stroke="currentColor" strokeWidth={strokeW} />
          <rect x="9" y="12.5" width="14" height="23.5" rx="1.5" stroke="currentColor" strokeWidth={strokeW} />
          <line x1="13" y1="13" x2="13" y2="35.5" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <line x1="19" y1="13" x2="19" y2="35.5" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        </svg>
      );
    case 'orb':
      return (
        <svg viewBox="0 0 32 40" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="9" r="3.8" stroke="currentColor" strokeWidth={strokeW} />
          <circle cx="16" cy="24.5" r="10.5" stroke="currentColor" strokeWidth={strokeW} />
        </svg>
      );
    case 'pebble':
      return (
        <svg viewBox="0 0 32 40" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="10.5" rx="7" ry="4.5" transform="rotate(-8 16 10.5)" stroke="currentColor" strokeWidth={strokeW} />
          <rect x="8.5" y="16.5" width="15" height="19" rx="2" stroke="currentColor" strokeWidth={strokeW} />
          <rect x="11.5" y="19.5" width="9" height="12.5" rx="1" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
        </svg>
      );
    case 'ribbed':
      return (
        <svg viewBox="0 0 32 40" fill="none" className={className} aria-hidden="true">
          <rect x="13" y="4.5" width="6" height="6" rx="0.8" stroke="currentColor" strokeWidth={strokeW} />
          <line x1="10.5" y1="11.5" x2="21.5" y2="11.5" stroke="currentColor" strokeWidth={strokeW} />
          <rect x="10" y="12.5" width="12" height="23.5" rx="1.5" stroke="currentColor" strokeWidth={strokeW} />
          <line x1="10.5" y1="18" x2="21.5" y2="18" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <line x1="10.5" y1="23.5" x2="21.5" y2="23.5" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <line x1="10.5" y1="29" x2="21.5" y2="29" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        </svg>
      );
    case 'faceted':
      return (
        <svg viewBox="0 0 32 40" fill="none" className={className} aria-hidden="true">
          <polygon points="12,4 20,4 21.5,9.5 18.5,12 13.5,12 10.5,9.5" stroke="currentColor" strokeWidth={strokeW} />
          <polygon points="11,14.5 21,14.5 24,18 24,33 21,36 11,36 8,33 8,18" stroke="currentColor" strokeWidth={strokeW} />
          <rect x="11.5" y="18" width="9" height="14" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
        </svg>
      );
  }
}

export function AtomizerIcon({
  className = 'w-5 h-5',
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="10" width="9" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 10V7.5H10.5V10" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15.5" cy="8.5" r="1" fill="currentColor" />
      <circle cx="18.5" cy="6.5" r="1.1" fill="currentColor" opacity="0.8" />
      <circle cx="19" cy="10.5" r="1.1" fill="currentColor" opacity="0.8" />
      <circle cx="21" cy="8.5" r="0.9" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

export function AccordIcon({
  name,
  className = 'w-4 h-4',
}: {
  name: AccordIconKey;
  className?: string;
}) {
  const map: Record<AccordIconKey, React.ComponentType<{className?: string}>> = {
    flame: Flame,
    droplets: Droplets,
    wind: Wind,
    mountain: Mountain,
    leaf: Leaf,
    sun: Sun,
    moon: Moon,
    gem: Gem,
    waves: Waves,
    feather: Feather,
    sparkles: Sparkles,
    compass: Compass,
  };
  const Icon = map[name];
  return <Icon className={className} />;
}
