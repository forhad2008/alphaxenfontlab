export type TypefaceFilterGroup =
  | 'All'
  | 'Sans & Variable'
  | 'Display & Experimental'
  | 'Blackletter & Gothic'
  | 'Editorial Serif';

export interface TypefaceEntry {
  rank: number;
  name: string;
  handle: string;
  url: string;
  previewImage: string;
  classification: string;
  filterGroup: Exclude<TypefaceFilterGroup, 'All'>;
  styleLabel: string;
}

export interface PhilosophyPillar {
  number: string;
  title: string;
  description: string;
}

export interface ApplicationCategory {
  index: string;
  title: string;
  specimen: string;
  context: string;
}
