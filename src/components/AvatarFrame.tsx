import { useRef } from 'react';
import { usePreferences } from '../hooks/usePreferences';
import { useI18n } from '../hooks/useI18n';
import { assetUrl } from '../lib/assetUrl';

interface AvatarFrameProps {
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

/**
 * Displays Tam's real studio portrait (IMG_4285.JPG) by default.
 * Supports a completely hidden 5-tap secret toggle (as well as the discreet
 * Preferences Drawer) to switch to the GitHub README Elaina avatar without
 * exposing any public switch control on the UI.
 */
export function AvatarFrame({
  width = 320,
  height = 384,
  className = '',
  priority = false,
}: AvatarFrameProps) {
  const { avatarMode, toggleAvatarMode, showToast } = usePreferences();
  const { t } = useI18n();
  const tapCount = useRef(0);
  const tapTimer = useRef<number | null>(null);

  const handleSecretTap = () => {
    tapCount.current += 1;
    if (tapTimer.current) window.clearTimeout(tapTimer.current);

    if (tapCount.current >= 5) {
      tapCount.current = 0;
      const nextIsElaina = avatarMode === 'portrait';
      toggleAvatarMode();
      showToast(
        nextIsElaina
          ? t({ vi: 'Đã bật avatar GitHub (Elaina)', en: 'Switched to GitHub persona (Elaina)' })
          : t({ vi: 'Đã quay về ảnh chân dung mặc định', en: 'Restored default portrait' }),
      );
      return;
    }

    tapTimer.current = window.setTimeout(() => {
      tapCount.current = 0;
    }, 1200);
  };

  const src =
    avatarMode === 'elaina'
      ? assetUrl('assets/avatar-elaina.png')
      : assetUrl('assets/avatar-tam.jpg');
  const alt =
    avatarMode === 'elaina'
      ? 'KokoroRay avatar'
      : t({ vi: 'Ảnh chân dung Nguyễn Minh Tâm', en: 'Portrait of Nguyen Minh Tam' });

  return (
    <div
      className={`avatar-frame ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      onClick={handleSecretTap}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </div>
  );
}
