
// Fix: Added React import to resolve the 'Cannot find namespace React' error for React.ReactNode
import React from 'react';

export interface SocialLink {
  label: string;
  url: string;
  icon: React.ReactNode;
}

export interface Genre {
  name: string;
  icon: string;
}

export interface Inspiration {
  name: string;
  description: string;
}