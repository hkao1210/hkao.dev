import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CRAVINGS,
  SOCIAL_LINKS,
  type IconKind,
  type PhotoItem,
} from '../data/content';

export const SPRING_SOFT = { type: 'spring' as const, stiffness: 380, damping: 30 };
export const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 430, damping: 32 };
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function useCravingCycler() {
  const [idx, setIdx] = useState<number>(0);
  const [spinCount, setSpinCount] = useState<number>(0);

  const nextCraving = () => {
    setIdx((prev) => {
      if (CRAVINGS.length <= 1) return 0;
      let next = Math.floor(Math.random() * CRAVINGS.length);
      if (next === prev) {
        next = (prev + 1) % CRAVINGS.length;
      }
      return next;
    });
    setSpinCount((prev) => prev + 1);
  };

  return {
    craving: CRAVINGS[idx],
    spinCount,
    nextCraving,
  };
}

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = SOCIAL_LINKS.email;
    }
  };

  return (
    <button type="button" className="copy-email-btn" onClick={handleCopy}>
      <span>{copied ? 'copied email' : SOCIAL_LINKS.emailAddress}</span>
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {copied ? (
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
        ) : (
          <>
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
            <path d="M10.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v6.5" />
          </>
        )}
      </svg>
    </button>
  );
}

export function TileIcon({ kind }: { kind: IconKind }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === 'pos' && (
        <>
          <rect x="3" y="4" width="14" height="10" rx="2" />
          <path d="M7 17h6M10 14v3" />
        </>
      )}
      {kind === 'wallet' && (
        <>
          <rect x="2.5" y="5" width="15" height="10.5" rx="2" />
          <path d="M13 10.25h4.5M14 10.25h.01" />
        </>
      )}
      {kind === 'bag' && (
        <>
          <path d="M4.5 7.5h11l1 9.5h-13l1-9.5Z" />
          <path d="M7.5 7.5V6a2.5 2.5 0 0 1 5 0v1.5" />
        </>
      )}
      {kind === 'chat' && (
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h7A2.5 2.5 0 0 1 16 5.5v5A2.5 2.5 0 0 1 13.5 13H8l-3.5 3v-3.2A2.5 2.5 0 0 1 4 10.5v-5Z" />
      )}
      {kind === 'search' && (
        <>
          <circle cx="9" cy="9" r="5" />
          <path d="m13 13 3.5 3.5" />
        </>
      )}
      {kind === 'shield' && (
        <path d="M10 3 16 5.5v4.4c0 3.7-2.5 6.4-6 7.6-3.5-1.2-6-3.9-6-7.6V5.5L10 3Z" />
      )}
      {kind === 'chart' && (
        <>
          <path d="M3.5 15.5h13" />
          <path d="m4.5 12 3.5-3.5 3 2.5 4.5-5.5" />
        </>
      )}
      {kind === 'mic' && (
        <>
          <rect x="7.5" y="3" width="5" height="8" rx="2.5" />
          <path d="M5 9.5a5 5 0 0 0 10 0M10 14.5V17" />
        </>
      )}
      {kind === 'bowl' && (
        <>
          <path d="M3.5 10h13a6.5 6.5 0 0 1-13 0Z" />
          <path d="M7 6.5c0-1 .8-1.5.8-2.5M10 6.5c0-1 .8-1.5.8-2.5M13 6.5c0-1 .8-1.5.8-2.5" />
        </>
      )}
      {kind === 'branch' && (
        <>
          <circle cx="6" cy="5.5" r="2" />
          <circle cx="6" cy="14.5" r="2" />
          <circle cx="14" cy="8.5" r="2" />
          <path d="M6 7.5v5M14 10.5c0 2-2 2.5-8 2.5" />
        </>
      )}
      {kind === 'chip' && (
        <>
          <rect x="5.5" y="5.5" width="9" height="9" rx="1.5" />
          <path d="M8 2.5v3M12 2.5v3M8 14.5v3M12 14.5v3M2.5 8h3M2.5 12h3M14.5 8h3M14.5 12h3" />
        </>
      )}
    </svg>
  );
}

export function PhotoLightbox({
  activePhoto,
  onClose,
  onPrev,
  onNext,
  layoutPrefix = 'photo-frame',
}: {
  activePhoto: PhotoItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  layoutPrefix?: string;
}) {
  return (
    <AnimatePresence>
      {activePhoto && (
        <motion.div
          key="lightbox-backdrop"
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          onClick={onClose}
        >
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <motion.div
              layoutId={`${layoutPrefix}-${activePhoto.id}`}
              className="lightbox-frame"
              transition={SPRING_SOFT}
            >
              <img src={activePhoto.src} alt={activePhoto.alt} className="lightbox-img" />
            </motion.div>
            <motion.div
              className="lightbox-bar"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, delay: 0.05 }}
            >
              <span className="lightbox-caption">{activePhoto.caption}</span>
              <div className="lightbox-controls">
                <button type="button" className="lightbox-btn" onClick={onPrev}>
                  prev
                </button>
                <button type="button" className="lightbox-btn" onClick={onNext}>
                  next
                </button>
                <button type="button" className="lightbox-btn" onClick={onClose}>
                  close
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
