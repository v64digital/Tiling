export type FAQ = {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'services' | 'process' | 'practical';
};

export const faqs: FAQ[] = [
  {
    id: 'areas',
    question: 'Which areas do you cover?',
    answer:
      'Service areas are confirmed by the business. Please get in touch with your postcode or project location and we will confirm whether we can help.',
    category: 'general',
  },
  {
    id: 'domestic-commercial',
    question: 'Do you work on domestic and commercial projects?',
    answer:
      'Yes. We undertake both domestic and commercial wall and floor tiling. The approach is tailored to the scale, access and practical requirements of each project.',
    category: 'services',
  },
  {
    id: 'quote',
    question: 'Can I request a quotation?',
    answer:
      'Yes. Use the contact form or email to share project details, location, photographs or plans. We will review the information and discuss next steps.',
    category: 'process',
  },
  {
    id: 'own-tiles',
    question: 'Can I supply my own tiles?',
    answer:
      'Yes. Many clients choose and supply their own tiles. We can discuss suitability, quantities, handling and any special requirements once we understand the project.',
    category: 'practical',
  },
  {
    id: 'porcelain',
    question: 'Do you install porcelain and large-format tiles?',
    answer:
      'Yes. Porcelain and large-format tiles require careful substrate preparation and precise setting-out. We assess suitability as part of the project discussion.',
    category: 'services',
  },
  {
    id: 'kitchens-bathrooms',
    question: 'Do you tile kitchens and bathrooms?',
    answer:
      'Yes. Kitchen floors, splashbacks, bathroom walls and floors, and related wet areas are core parts of the work we undertake.',
    category: 'services',
  },
  {
    id: 'wet-rooms',
    question: 'Do you work on wet rooms?',
    answer:
      'Yes. Wet-room tiling involves coordination of falls, drainage interfaces and suitable tile systems. Waterproofing systems and any certification are specialist elements that should be confirmed for each project.',
    category: 'services',
  },
  {
    id: 'preparation',
    question: 'Do you offer floor preparation or levelling?',
    answer:
      'Substrate condition is assessed as part of the project discussion. Any preparation or levelling required is identified so the scope is clear before work proceeds. Specific preparation services should be confirmed with the business.',
    category: 'practical',
  },
  {
    id: 'prepare-room',
    question: 'How should I prepare the room before work starts?',
    answer:
      'Clear access to the areas being tiled, remove or protect furniture and fittings where possible, and ensure other trades have completed any work that must precede tiling. Specific preparation notes will be discussed for your project.',
    category: 'practical',
  },
  {
    id: 'photos-plans',
    question: 'How do I send photographs or plans?',
    answer:
      'You can attach photographs or plans when you email, or include a note in the contact form describing what you can share. Clear images of the existing space and any proposed tile samples are helpful.',
    category: 'process',
  },
  {
    id: 'discussion',
    question: 'How do I arrange a project discussion?',
    answer:
      'Start with the contact form or email. Share as much detail as you can — location, scope, timing and any images. We will review and arrange a suitable next step.',
    category: 'process',
  },
  {
    id: 'choose-tiles',
    question: 'Do I need to choose my tiles before contacting you?',
    answer:
      'No. You can contact us before finalising tile choices. If you already have samples or preferences, sharing them helps the discussion. Suitability and quantities can be reviewed together.',
    category: 'practical',
  },
];

export const faqPage = {
  title: 'Frequently Asked Questions',
  intro:
    'Straightforward answers to common questions about domestic and commercial tiling. If your question is not listed, please get in touch.',
  metaTitle: 'FAQs — Tiling Questions Answered',
  metaDescription:
    'Common questions about domestic and commercial tiling, quotations, tile supply, preparation and project process.',
};
