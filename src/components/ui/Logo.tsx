import { getDisplayName, siteConfig } from '../../data/siteConfig';
import { navigate } from '../../utils/router';

type Props = {
  className?: string;
  onDark?: boolean;
};

export function Logo({ className = '', onDark = false }: Props) {
  const name = getDisplayName();
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <a
      href="/"
      className={`logo-link ${className}`}
      onClick={handleClick}
      style={onDark ? { color: 'var(--color-text-on-dark)' } : undefined}
    >
      {siteConfig.logoSrc ? (
        <img src={siteConfig.logoSrc} alt={name} height={32} style={{ height: '2rem', width: 'auto' }} />
      ) : (
        <>
          <span className="logo-mark" aria-hidden="true">
            {initials || 'T'}
          </span>
          <span>{name}</span>
        </>
      )}
    </a>
  );
}
