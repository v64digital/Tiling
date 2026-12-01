export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroIntro: string;
  covers: string[];
  considerations: string[];
  materials?: string[];
  whoFor: string[];
  related: string[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
  placeholderVariant: 'bathroom' | 'kitchen' | 'commercial' | 'floor' | 'wetroom' | 'large' | 'hero' | 'stone';
};

export const services: Service[] = [
  {
    slug: 'domestic',
    title: 'Domestic & Residential Tiling',
    shortTitle: 'Domestic Tiling',
    summary:
      'Careful wall and floor tiling for homes — kitchens, bathrooms, hallways, utility spaces and living areas.',
    heroIntro:
      'Residential tiling that respects the character of your home. We focus on preparation, accurate setting-out, consistent joints and a clean finish that stands up to everyday use.',
    covers: [
      'Residential wall tiling',
      'Residential floor tiling',
      'Kitchens, bathrooms, hallways and utility areas',
      'Feature walls and splashbacks',
      'Ceramic, porcelain and suitable natural stone',
      'Individual room projects and larger home improvements',
    ],
    considerations: [
      'Substrate condition and preparation requirements',
      'Tile choice, size and layout direction',
      'Movement joints and transitions to other finishes',
      'Edge details, trims and waterproofing interfaces where relevant',
      'Access, protection of adjoining areas and tidy working practices',
    ],
    materials: ['Ceramic', 'Porcelain', 'Natural stone (where suitable)', 'Mosaic and feature tiles'],
    whoFor: [
      'Homeowners planning a single room or multi-room refresh',
      'Those coordinating with other trades on a larger refurbishment',
      'Anyone seeking a precise, durable tiled finish',
    ],
    related: ['bathroom', 'kitchen', 'wall-floor', 'porcelain'],
    faqs: [
      {
        q: 'Can I supply my own tiles for a domestic project?',
        a: 'Yes. Many clients prefer to choose and supply their own tiles. We can discuss suitability, quantities and any special handling requirements once we understand the project.',
      },
      {
        q: 'Do you tile both walls and floors in the same room?',
        a: 'Yes. Wall and floor tiling can be planned together so layout, levels and detailing work as a coherent finish.',
      },
    ],
    metaTitle: 'Domestic & Residential Tiling',
    metaDescription:
      'Professional domestic wall and floor tiling for kitchens, bathrooms, hallways and living spaces. Careful preparation and clean detailing.',
    placeholderVariant: 'bathroom',
  },
  {
    slug: 'commercial',
    title: 'Commercial Tiling',
    shortTitle: 'Commercial',
    summary:
      'Practical, durable wall and floor tiling for retail, hospitality, offices and other commercial environments.',
    heroIntro:
      'Commercial tiling demands durability, clear sequencing and finishes that stand up to public use. We approach each project with attention to access, protection, coordination with other trades and the practical demands of the space.',
    covers: [
      'Commercial wall and floor tiling',
      'Retail, hospitality, office and restaurant environments',
      'New-build and refurbishment contexts',
      'Durable finishes suited to higher traffic',
      'Coordination with project programmes where required',
    ],
    considerations: [
      'Durability and maintenance of the chosen tile system',
      'Access, sequencing and business operations during works',
      'Substrate readiness and any levelling or preparation needed',
      'Movement joints, transitions and edge details',
      'Health and safety and site rules on commercial projects',
    ],
    materials: ['Porcelain', 'Ceramic', 'Specialist commercial-grade tiles'],
    whoFor: [
      'Businesses refreshing or fitting out commercial interiors',
      'Contractors needing a reliable tiling trade partner',
      'Property managers coordinating refurbishment work',
    ],
    related: ['porcelain', 'wall-floor', 'new-build'],
    faqs: [
      {
        q: 'Do you work on occupied commercial premises?',
        a: 'Where appropriate, yes. We discuss access, protection, working hours and sequencing so disruption can be managed sensibly.',
      },
      {
        q: 'Can you work to a main contractor programme?',
        a: 'We can discuss programme requirements once the scope, access and substrate readiness are clear.',
      },
    ],
    metaTitle: 'Commercial Tiling',
    metaDescription:
      'Durable commercial wall and floor tiling for retail, hospitality, offices and other business environments.',
    placeholderVariant: 'commercial',
  },
  {
    slug: 'bathroom',
    title: 'Bathroom Tiling',
    shortTitle: 'Bathroom',
    summary:
      'Wall and floor tiling for bathrooms and shower areas, with careful attention to layout, wet zones and clean detailing.',
    heroIntro:
      'Bathroom tiling is about more than appearance. Layout, levels, wet-area suitability and tidy junctions all contribute to a finish that looks considered and performs well in daily use.',
    covers: [
      'Bathroom wall and floor tiling',
      'Shower areas and splash zones',
      'Tile layout and alignment',
      'Wet-area considerations and substrate preparation',
      'Ceramic and porcelain options',
      'Coordination with other bathroom trades where appropriate',
    ],
    considerations: [
      'Falls, drainage interfaces and waterproofing system coordination',
      'Tile size, orientation and visual balance of the space',
      'Edge profiles, trims and junctions with sanitaryware',
      'Protection of other finishes during installation',
    ],
    materials: ['Porcelain', 'Ceramic', 'Mosaic', 'Suitable wet-area tiles'],
    whoFor: [
      'Homeowners updating a bathroom or en-suite',
      'Those working with a bathroom designer or other trades',
      'Anyone seeking a precise, well-finished tiled bathroom',
    ],
    related: ['wet-rooms', 'domestic', 'porcelain'],
    faqs: [
      {
        q: 'Do you provide full bathroom installation?',
        a: 'Our focus is tiling. Plumbing, electrical work, waterproofing certification and complete bathroom installation are separate disciplines and should be confirmed with the appropriate specialists for your project.',
      },
      {
        q: 'Can you tile around an existing bath or shower tray?',
        a: 'Yes, subject to inspection of the existing setup, substrate and waterproofing interfaces. We discuss the practical details before work begins.',
      },
    ],
    metaTitle: 'Bathroom Tiling',
    metaDescription:
      'Bathroom wall and floor tiling with careful layout, wet-zone attention and clean detailing for homes and en-suites.',
    placeholderVariant: 'bathroom',
  },
  {
    slug: 'kitchen',
    title: 'Kitchen Tiling',
    shortTitle: 'Kitchen',
    summary:
      'Kitchen floors, splashbacks and wall tiling with thoughtful layout around cabinets, worktops and fixtures.',
    heroIntro:
      'Kitchen tiling needs to be practical as well as attractive. We plan layout around fixed elements, choose suitable materials for the environment, and aim for clean, maintainable finishes.',
    covers: [
      'Kitchen floor tiling',
      'Splashbacks and wall tiling',
      'Utility areas',
      'Layout around cabinets, worktops and fixtures',
      'Cleaning and maintenance considerations',
    ],
    considerations: [
      'Alignment with cabinets, worktops and appliances',
      'Suitable tile and grout choices for kitchen environments',
      'Edge details and junctions with other surfaces',
      'Protection of existing kitchen elements during works',
    ],
    materials: ['Porcelain', 'Ceramic', 'Suitable splashback tiles'],
    whoFor: [
      'Homeowners refreshing a kitchen floor or splashback',
      'Those fitting a new kitchen and needing coordinated tiling',
      'Anyone seeking a durable, easy-to-clean kitchen finish',
    ],
    related: ['domestic', 'wall-floor', 'porcelain'],
    faqs: [
      {
        q: 'When should tiling be done in a kitchen fit-out?',
        a: 'Timing depends on the overall sequence. We discuss the programme with you or your other trades so floors, splashbacks and walls are completed at the right stage.',
      },
    ],
    metaTitle: 'Kitchen Tiling',
    metaDescription:
      'Kitchen floor, splashback and wall tiling with practical layout around cabinets and fixtures.',
    placeholderVariant: 'kitchen',
  },
  {
    slug: 'wet-rooms',
    title: 'Wet Room Tiling',
    shortTitle: 'Wet Rooms',
    summary:
      'Floor and wall finishes for wet rooms, with attention to falls, drainage interfaces and suitable tile systems.',
    heroIntro:
      'Wet-room tiling requires careful coordination of falls, drainage, waterproofing systems and tile choice. We treat these as technical considerations that must be confirmed for each project.',
    covers: [
      'Wet-room floor and wall finishes',
      'Falls and drainage interfaces',
      'Coordination with waterproofing systems',
      'Tile suitability for wet environments',
    ],
    considerations: [
      'Specialist waterproofing and substrate systems must be confirmed for each project',
      'Falls toward drainage points',
      'Tile and adhesive systems suitable for continuous wet conditions',
      'Junctions with walls, thresholds and other finishes',
    ],
    materials: ['Porcelain', 'Suitable wet-area tiles', 'Mosaic where appropriate'],
    whoFor: [
      'Homeowners or designers specifying a wet-room finish',
      'Projects where tiling forms part of a coordinated wet-area system',
    ],
    related: ['bathroom', 'domestic', 'porcelain'],
    faqs: [
      {
        q: 'Do you provide waterproofing certification?',
        a: 'Waterproofing systems and any related certification are specialist elements. We coordinate with the appropriate systems and specialists as required for the project; certification details should be confirmed with the system provider or designated specialist.',
      },
    ],
    metaTitle: 'Wet Room Tiling',
    metaDescription:
      'Wet-room floor and wall tiling with attention to falls, drainage and suitable tile systems.',
    placeholderVariant: 'wetroom',
  },
  {
    slug: 'wall-floor',
    title: 'Wall & Floor Tiling',
    shortTitle: 'Wall & Floor',
    summary:
      'Dedicated wall and floor tiling across domestic and commercial settings, with consistent alignment and detailing.',
    heroIntro:
      'Whether walls, floors or both, good tiling starts with preparation and setting-out. We focus on levels, alignment, joint consistency and clean edges so the finished surface feels intentional.',
    covers: [
      'Kitchen walls and splashbacks',
      'Bathroom walls',
      'Feature walls',
      'Commercial wall finishes',
      'Domestic and commercial floors',
      'Hallways, kitchens, bathrooms and suitable commercial spaces',
    ],
    considerations: [
      'Substrate checks, levels and any preparation needed',
      'Movement joints and transitions',
      'Tile setting-out, alignment and edge finishing',
      'Grout consistency and clean handover',
    ],
    materials: ['Ceramic', 'Porcelain', 'Natural stone where suitable'],
    whoFor: [
      'Anyone needing wall or floor tiling as a focused package of work',
      'Projects where walls and floors need coordinated layout',
    ],
    related: ['domestic', 'commercial', 'porcelain'],
    faqs: [
      {
        q: 'Do you level floors before tiling?',
        a: 'Substrate condition is assessed as part of the project discussion. Any levelling or preparation required is identified so the scope is clear before work proceeds.',
      },
    ],
    metaTitle: 'Wall & Floor Tiling',
    metaDescription:
      'Professional wall and floor tiling with consistent alignment, preparation and clean detailing.',
    placeholderVariant: 'floor',
  },
  {
    slug: 'porcelain',
    title: 'Porcelain & Large-Format Tiles',
    shortTitle: 'Porcelain & Large-Format',
    summary:
      'Installation of porcelain and large-format tiles with attention to substrate readiness, handling and precise alignment.',
    heroIntro:
      'Large-format and porcelain tiles demand careful substrate preparation, accurate setting-out and controlled handling. The result is a contemporary, low-maintenance surface with minimal visible joints.',
    covers: [
      'Porcelain wall and floor tiles',
      'Large-format installations',
      'Rectified and calibrated tiles',
      'Modern, low-joint visual finishes',
    ],
    considerations: [
      'Substrate flatness and readiness for large formats',
      'Adhesive and system suitability for tile size and environment',
      'Handling, cutting and edge finishing',
      'Movement joints and perimeter details',
    ],
    materials: ['Porcelain', 'Large-format porcelain', 'Rectified tiles'],
    whoFor: [
      'Clients seeking a contemporary large-format finish',
      'Projects where minimal joints and a clean plane are priorities',
    ],
    related: ['domestic', 'commercial', 'wall-floor'],
    faqs: [
      {
        q: 'Are large-format tiles suitable for every floor?',
        a: 'Substrate condition and flatness are critical. We assess suitability as part of the project discussion so any preparation needs are identified early.',
      },
    ],
    metaTitle: 'Porcelain & Large-Format Tiling',
    metaDescription:
      'Porcelain and large-format tile installation with careful substrate preparation and precise alignment.',
    placeholderVariant: 'large',
  },
  {
    slug: 'natural-stone',
    title: 'Natural Stone Tiling',
    shortTitle: 'Natural Stone',
    summary:
      'Installation of suitable natural stone tiles with attention to material characteristics, preparation and finishing.',
    heroIntro:
      'Natural stone brings character and variation. Successful installation depends on understanding the material, preparing the substrate correctly and choosing appropriate fixing and finishing methods.',
    covers: [
      'Natural stone wall and floor finishes where suitable',
      'Material-specific preparation and fixing considerations',
      'Sealing and aftercare guidance where relevant',
    ],
    considerations: [
      'Stone type, thickness and suitability for the location',
      'Substrate and adhesive compatibility',
      'Movement, moisture and environmental conditions',
      'Sealing, maintenance and long-term care',
    ],
    materials: ['Selected natural stone tiles'],
    whoFor: [
      'Clients specifying natural stone as part of a tiling package',
      'Projects where material character is an important part of the design',
    ],
    related: ['domestic', 'wall-floor', 'porcelain'],
    faqs: [
      {
        q: 'Does natural stone need sealing?',
        a: 'Many natural stones benefit from appropriate sealing. Requirements vary by stone type and location; we discuss this as part of the project conversation.',
      },
    ],
    metaTitle: 'Natural Stone Tiling',
    metaDescription:
      'Natural stone wall and floor tiling with attention to material characteristics and suitable fixing methods.',
    placeholderVariant: 'stone',
  },
  {
    slug: 'new-build',
    title: 'New Build & Refurbishment Tiling',
    shortTitle: 'New Build & Refurb',
    summary:
      'Tiling for new-build and refurbishment projects, coordinated with programme, access and other trades where required.',
    heroIntro:
      'New-build and refurbishment work often involves multiple trades and a defined programme. We focus on clear scope, substrate readiness and reliable delivery of the tiled finishes within the wider project context.',
    covers: [
      'New-build residential and commercial tiling',
      'Refurbishment and conversion projects',
      'Coordination with other trades and programmes',
      'Wall and floor finishes across multiple spaces',
    ],
    considerations: [
      'Programme, access and sequencing with other trades',
      'Substrate condition at the point of tiling',
      'Protection of completed and adjoining work',
      'Clear communication of scope and any variations',
    ],
    whoFor: [
      'Main contractors and developers needing a tiling trade partner',
      'Homeowners undertaking a larger refurbishment',
      'Project managers coordinating multi-trade works',
    ],
    related: ['domestic', 'commercial', 'porcelain'],
    faqs: [
      {
        q: 'Can you work to a construction programme?',
        a: 'Yes. Once scope, access and substrate readiness are understood, we can discuss programme expectations and coordination with other trades.',
      },
    ],
    metaTitle: 'New Build & Refurbishment Tiling',
    metaDescription:
      'Tiling for new-build and refurbishment projects with attention to programme, access and coordination.',
    placeholderVariant: 'commercial',
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const serviceOverview = {
  title: 'Tiling Services',
  intro:
    'Professional wall and floor tiling for domestic and commercial projects. From single rooms to coordinated multi-space work, we focus on preparation, accurate setting-out and a clean, durable finish.',
  metaTitle: 'Tiling Services',
  metaDescription:
    'Domestic and commercial wall and floor tiling services including bathrooms, kitchens, wet rooms, porcelain and large-format tiles.',
};
