type Variant =
  | 'hero'
  | 'bathroom'
  | 'kitchen'
  | 'commercial'
  | 'floor'
  | 'wetroom'
  | 'large'
  | 'stone';

type Props = {
  variant?: Variant;
  label?: string;
  ratio?: 'default' | 'square' | 'portrait' | 'wide';
  className?: string;
};

const variantImage: Record<Variant, string> = {
  hero: '/images/tiling-hero.jpg',
  bathroom: '/images/tiling-bathroom.jpg',
  kitchen: '/images/tiling-kitchen.png',
  commercial: '/images/tiling-commercial.png',
  floor: '/images/tiling-floor.jpg',
  wetroom: '/images/tiling-wetroom.jpg',
  large: '/images/tiling-large.jpg',
  stone: '/images/tiling-stone.jpg',
};

const ratioClass = {
  default: '',
  square: 'ratio-square',
  portrait: 'ratio-portrait',
  wide: 'ratio-wide',
};

export function PlaceholderImage({
  variant = 'hero',
  label = 'Tiling project photography',
  ratio = 'default',
  className = '',
}: Props) {
  const image = variantImage[variant];

  return (
    <div className={`placeholder-image ${ratioClass[ratio]} ${className}`}>
      <img src={image} alt={label} loading="lazy" />
    </div>
  );
}
