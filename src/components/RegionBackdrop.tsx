import { getSanzoPlate } from '../data/sanzoWada';
import { useTheme } from '../hooks/useTheme';

/**
 * Ambient blurred scenic landscape layer anchored behind the entire site.
 * Automatically crossfades between Mediterranean Coast and Alpine Snow Peak,
 * and withdraws completely in Bad Apple!! monochrome or pure-print modes.
 */
export function RegionBackdrop() {
  const { theme, plate } = useTheme();
  const activePlate = getSanzoPlate(plate);
  const showPhoto = theme === 'sanzo-wada' && Boolean(activePlate.backdropSrc);

  return (
    <div className="region-backdrop" aria-hidden="true" data-active={showPhoto ? 'true' : 'false'}>
      {showPhoto && activePlate.backdropSrc && (
        <img
          key={activePlate.id}
          src={activePlate.backdropSrc}
          alt=""
          className="region-backdrop-img"
        />
      )}
      <div className="region-backdrop-veil" />
    </div>
  );
}
