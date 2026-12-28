export type CategoryId =
  | 'javascript'
  | 'typescript'
  | 'angular'
  | 'react'
  | 'css'
  | 'arquitectura'
  | 'humanas';

export type Level = 'junior' | 'semisenior' | 'senior';

export type QuestionKind = 'tecnica' | 'capciosa' | 'razonamiento' | 'humana';

export interface ConceptGuide {
  title: string;
  explanation: string;
  example: string;
}

export interface Question {
  id: string;
  category: CategoryId;
  level: Level;
  kind: QuestionKind;
  prompt: string;
  recommendedSeconds: number;
  concepts: ConceptGuide[];
  sampleAnswer: string;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  blurb: string;
  accent: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'javascript',
    label: 'JavaScript',
    blurb: 'Lenguaje, asincronía y trampas clásicas.',
    accent: '#c9842a',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    blurb: 'Tipos, narrowing y diseño de APIs.',
    accent: '#2f6fed',
  },
  {
    id: 'angular',
    label: 'Angular',
    blurb: 'Signals, DI, change detection y arquitectura.',
    accent: '#c44536',
  },
  {
    id: 'react',
    label: 'React',
    blurb: 'Estado, efectos y modelo de render.',
    accent: '#1f8a9a',
  },
  {
    id: 'css',
    label: 'CSS',
    blurb: 'Layout, cascada y detalles visuales.',
    accent: '#6b4ea0',
  },
  {
    id: 'arquitectura',
    label: 'Arquitectura',
    blurb: 'Decisiones de diseño y trade-offs.',
    accent: '#2f6f5e',
  },
  {
    id: 'humanas',
    label: 'Humanas',
    blurb: 'Conflictos, errores, equipo y liderazgo.',
    accent: '#b85c38',
  },
];

export const LEVELS: { id: Level; label: string }[] = [
  { id: 'junior', label: 'Junior' },
  { id: 'semisenior', label: 'Semi Senior' },
  { id: 'senior', label: 'Senior' },
];

export const KINDS: { id: QuestionKind; label: string }[] = [
  { id: 'tecnica', label: 'Técnica' },
  { id: 'capciosa', label: 'Capciosa' },
  { id: 'razonamiento', label: 'Razonamiento' },
  { id: 'humana', label: 'Humana' },
];

export function categoryLabel(id: CategoryId): string {
  return CATEGORIES.find((item) => item.id === id)?.label ?? id;
}

export function levelLabel(id: Level): string {
  return LEVELS.find((item) => item.id === id)?.label ?? id;
}

export function kindLabel(id: QuestionKind): string {
  return KINDS.find((item) => item.id === id)?.label ?? id;
}
