

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  location?: string; 
  placeholderVariant: 'bathroom' | 'kitchen' | 'commercial' | 'floor' | 'wetroom' | 'large' | 'hero' | 'stone';
  featured?: boolean;
};


export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Bathroom wall and floor finish',
    category: 'Bathroom',
    description:
      'A considered bathroom tiling scheme focusing on layout, wet-zone detailing and consistent joints.',
    placeholderVariant: 'bathroom',
    featured: true,
  },
  {
    id: 'project-2',
    title: 'Kitchen floor and splashback',
    category: 'Kitchen',
    description:
      'Practical kitchen tiling with layout coordinated around cabinets and worktops.',
    placeholderVariant: 'kitchen',
    featured: true,
  },
  {
    id: 'project-3',
    title: 'Commercial floor finish',
    category: 'Commercial',
    description:
      'Durable commercial flooring with attention to levels, movement joints and clean transitions.',
    placeholderVariant: 'commercial',
  },
  {
    id: 'project-4',
    title: 'Large-format porcelain',
    category: 'Porcelain',
    description:
      'Large-format porcelain installation emphasising substrate readiness and precise alignment.',
    placeholderVariant: 'large',
  },
  {
    id: 'project-5',
    title: 'Wet-room floor and walls',
    category: 'Wet Room',
    description:
      'Wet-room tiling coordinated with falls and drainage interfaces.',
    placeholderVariant: 'wetroom',
  },
  {
    id: 'project-6',
    title: 'Hallway and floor tiling',
    category: 'Floor',
    description:
      'Floor tiling with careful attention to levels, transitions and edge details.',
    placeholderVariant: 'floor',
  },
];

export const projectsPage = {
  title: 'Our Work',
  intro:
    'A selection of wall and floor tiling imagery across domestic and commercial settings.',
  metaTitle: 'Our Work — Tiling Projects',
  metaDescription:
    'Examples of wall and floor tiling work across bathrooms, kitchens, wet rooms and commercial spaces.',
};
