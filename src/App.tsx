import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  EXPERIENCE,
  PHOTOS,
  PROJECTS,
  SIDE_QUESTS,
  SOCIAL_LINKS,
} from './data/content';
import {
  CopyEmailButton,
  EASE_EDITORIAL,
  PhotoLightbox,
  SPRING_SNAPPY,
  SPRING_SOFT,
  TileIcon,
  useCravingCycler,
} from './components/SharedBlocks';

const SCRAPBOOK_TILTS = [-2, 1.4, -1.2, 1.6, -1.5];

export function App() {
  const [hoveredExpId, setHoveredExpId] = useState<string | null>(null);
  const [hoveredProjId, setHoveredProjId] = useState<string | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);
  const { craving, nextCraving } = useCravingCycler();

  useEffect(() => {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || navigator.webdriver) return;

    let sent = false;
    const events: Array<keyof WindowEventMap> = [
      'pointermove',
      'scroll',
      'touchstart',
      'keydown',
    ];

    const cleanup = () => {
      events.forEach((evt) => window.removeEventListener(evt, onInteract));
      document.removeEventListener('visibilitychange', onVisibility);
    };

    const sendHumanBeacon = () => {
      if (sent || document.visibilityState !== 'visible') return;
      sent = true;
      cleanup();

      let tz = '';
      try {
        tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      } catch {
        tz = '';
      }

      const payload = JSON.stringify({
        ref: document.referrer || '',
        tz,
      });

      if (navigator.sendBeacon) {
        const ok = navigator.sendBeacon(
          '/_v',
          new Blob([payload], { type: 'application/json' })
        );
        if (ok) return;
      }

      fetch('/_v', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: payload,
      }).catch(() => {});
    };

    const onInteract = () => sendHumanBeacon();
    const onVisibility = () => {
      if (document.visibilityState === 'visible' && sent) cleanup();
    };

    events.forEach((evt) => window.addEventListener(evt, onInteract, { passive: true, once: true }));
    document.addEventListener('visibilitychange', onVisibility);

    return cleanup;
  }, []);

  useEffect(() => {
    if (activePhotoIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhotoIdx(null);
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIdx((prev) => (prev === null ? null : (prev + 1) % PHOTOS.length));
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIdx((prev) =>
          prev === null ? null : (prev - 1 + PHOTOS.length) % PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhotoIdx]);

  const activePhoto = activePhotoIdx !== null ? PHOTOS[activePhotoIdx] : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain" aria-hidden="true" />

      <svg
        className="silk-curves"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="silkTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(244, 198, 215, 0.34)" />
            <stop offset="100%" stopColor="rgba(253, 247, 249, 0)" />
          </linearGradient>
          <linearGradient id="silkBottom" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(238, 184, 206, 0.28)" />
            <stop offset="100%" stopColor="rgba(253, 247, 249, 0)" />
          </linearGradient>
        </defs>
        <path
          d="M520 0 C 760 190, 1080 110, 1440 320 L 1440 0 Z"
          fill="url(#silkTop)"
        />
        <path
          d="M0 640 C 360 520, 720 790, 1180 620 C 1310 572, 1390 590, 1440 620 L 1440 900 L 0 900 Z"
          fill="url(#silkBottom)"
        />
      </svg>

      <div className="page-shell">
        <div className="left-col">
          <motion.header
            className="identity-row"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
          >
            <img
              src="/photos/kinda-tuff.jpg"
              alt="Howard Kao"
              className="identity-avatar"
            />
            <div>
              <h1 className="identity-name">howard kao</h1>
              <p className="identity-sub">waterloo ce + math · exchange at ntu</p>
            </div>
          </motion.header>

          <motion.div
            className="bio-prose"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.08, ease: EASE_EDITORIAL }}
          >
            <p>
              incoming at{' '}
              <a
                href="https://rundoo.ai"
                target="_blank"
                rel="noreferrer noopener"
                className="company-chip"
              >
                <img src="/logos/rundoo.png" alt="" className="company-chip-logo" />
                rundoo
              </a>
              . previously{' '}
              <a
                href="https://www.circle.com"
                target="_blank"
                rel="noreferrer noopener"
                className="company-chip"
              >
                <img src="/logos/circle.svg" alt="" className="company-chip-logo" />
                circle
              </a>
              ,{' '}
              <a
                href="https://www.shopify.com"
                target="_blank"
                rel="noreferrer noopener"
                className="company-chip"
              >
                <img src="/logos/shopify.png" alt="" className="company-chip-logo" />
                shopify
              </a>
              ,{' '}
              <a
                href="https://www.novavacation.com"
                target="_blank"
                rel="noreferrer noopener"
                className="company-chip"
              >
                <img src="/logos/nova.png" alt="" className="company-chip-logo" />
                nova
              </a>
              , and{' '}
              <a
                href="https://eonmedia.ai"
                target="_blank"
                rel="noreferrer noopener"
                className="company-chip"
              >
                <img src="/logos/eon.png" alt="" className="company-chip-logo" />
                eon media
              </a>
              .
            </p>
            <p>
              grew up in taipei, montreal, and the greater toronto area. into responsible ai.
            </p>
            <p>
              reach me at <CopyEmailButton /> or find me on{' '}
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer noopener"
                className="prose-link"
              >
                github
              </a>{' '}
              /{' '}
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="prose-link"
              >
                linkedin
              </a>
              .
            </p>
          </motion.div>

          <section className="section-block">
            <h2 className="section-label">experience</h2>
            <div
              className={`studio-list${hoveredExpId ? ' has-hover' : ''}`}
              onMouseLeave={() => setHoveredExpId(null)}
            >
              {EXPERIENCE.map((item) => {
                const isHovered = hoveredExpId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`studio-row${isHovered ? ' is-hovered' : ''}`}
                    onMouseEnter={() => setHoveredExpId(item.id)}
                    onFocus={() => setHoveredExpId(item.id)}
                    onBlur={() => setHoveredExpId(null)}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="exp-bg"
                        className="row-highlight"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                      />
                    )}
                    <div className="studio-row-inner">
                      <span className="studio-icon-tile">
                        <img src={item.logo} alt="" className="studio-company-logo" />
                      </span>
                      <div className="studio-row-text">
                        <span className="studio-row-title">
                          {item.company}
                          <span className="arrow" aria-hidden="true">
                            ↗
                          </span>
                        </span>
                        <span className="studio-row-note">
                          {item.role}, {item.note}
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>

          <section className="section-block">
            <h2 className="section-label">projects</h2>
            <div
              className={`studio-list${hoveredProjId ? ' has-hover' : ''}`}
              onMouseLeave={() => setHoveredProjId(null)}
            >
              {PROJECTS.map((project) => {
                const isHovered = hoveredProjId === project.id;
                const inner = (
                  <>
                    {isHovered && (
                      <motion.span
                        layoutId="proj-bg"
                        className="row-highlight"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                      />
                    )}
                    <div className="studio-row-inner">
                      <span className="studio-icon-tile">
                        <TileIcon kind={project.icon} />
                      </span>
                      <div className="studio-row-text">
                        <span className="studio-row-title">
                          {project.title}
                          {project.url && (
                            <span className="arrow" aria-hidden="true">
                              ↗
                            </span>
                          )}
                        </span>
                        <span className="studio-row-note">{project.description}</span>
                      </div>
                    </div>
                  </>
                );

                return project.url ? (
                  <a
                    key={project.id}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`studio-row${isHovered ? ' is-hovered' : ''}`}
                    onMouseEnter={() => setHoveredProjId(project.id)}
                    onFocus={() => setHoveredProjId(project.id)}
                    onBlur={() => setHoveredProjId(null)}
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={project.id}
                    className={`studio-row${isHovered ? ' is-hovered' : ''}`}
                    onMouseEnter={() => setHoveredProjId(project.id)}
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="right-col">
          <section className="scrapbook-grid" aria-label="Photos">
            {PHOTOS.map((photo, index) => {
              const isTopRow = index < 3;
              const tilt = SCRAPBOOK_TILTS[index % SCRAPBOOK_TILTS.length];
              return (
                <button
                  key={photo.id}
                  type="button"
                  className={`scrapbook-card${isTopRow ? ' is-row-top' : ''}`}
                  onClick={() => setActivePhotoIdx(index)}
                >
                  <motion.div
                    layoutId={`photo-frame-${photo.id}`}
                    className="scrapbook-frame"
                    initial={{ rotate: tilt, opacity: 0, y: 12 }}
                    animate={{ rotate: tilt, opacity: 1, y: 0 }}
                    whileHover={{ rotate: 0, y: -5, scale: 1.02 }}
                    transition={SPRING_SOFT}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      style={{ objectPosition: photo.objectPosition }}
                      loading={isTopRow ? 'eager' : 'lazy'}
                    />
                  </motion.div>
                  <span className="scrapbook-caption">{photo.caption}</span>
                </button>
              );
            })}
          </section>

          <section className="sidequests-wrap">
            <h2 className="section-label">side quests</h2>
            <ul className="sidequests-list">
              {SIDE_QUESTS.map((quest) => (
                <li key={quest}>{quest}</li>
              ))}
            </ul>
            <p className="beli-quiet tabular">
              beli: top 1% worldwide, 600+ spots across 60+ cities
            </p>

            <div className="daydream-club-box">
              <span>currently craving:</span>
              <span className="daydream-club-dish">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={craving}
                    initial={{ opacity: 0, y: 5, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -5, filter: 'blur(3px)' }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                  >
                    {craving}
                  </motion.span>
                </AnimatePresence>
              </span>
              <button type="button" className="daydream-club-btn" onClick={nextCraving}>
                another ▸
              </button>
            </div>
          </section>
        </aside>
      </div>

      <PhotoLightbox
        activePhoto={activePhoto}
        onClose={() => setActivePhotoIdx(null)}
        onPrev={() =>
          setActivePhotoIdx((prev) =>
            prev === null ? 0 : (prev - 1 + PHOTOS.length) % PHOTOS.length
          )
        }
        onNext={() =>
          setActivePhotoIdx((prev) => (prev === null ? 0 : (prev + 1) % PHOTOS.length))
        }
      />
    </MotionConfig>
  );
}

export default App;
