import React from 'react';

export type Section = 'about' | 'links' | 'work' | 'contact' | null;

export interface Artwork {
  id: string;
  title: string;
  description: string;
  materials: string;
  imageUrl: string;
  category: 'illustration' | 'traditional';
  orientation?: 'landscape' | 'portrait';
  height?: number;
}

export interface NavItem {
  id: Section;
  label: string;
  icon: React.ReactNode;
}
