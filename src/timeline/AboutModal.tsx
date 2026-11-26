import { useEffect } from 'react';
import { useMuseum } from '../store';
import { RESTRICTED_LICENSE } from '../types';
import { COPYRIGHT_START_YEAR, COPYRIGHT_HOLDER, SITE_NAME } from '../../site.config';

const PRIVACY_HASH = '#privacy';

/** Scrolls the open About panel to its privacy section once it has rendered. */
function scrollToPrivacy() {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      document.getElementById('privacy')?.scrollIntoView({ block: 'start' });
    });
  });
}

/** About and credits, in the same placard language as the artist cards. */
export default function AboutModal() {
  const data = useMuseum((s) => s.data)!;
  const aboutOpen = useMuseum((s) => s.aboutOpen);
  const setAbout = useMuseum((s) => s.setAbout);

  useEffect(() => {
    if (!aboutOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbout(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [aboutOpen, setAbout]);

  // `#privacy` (the cookie bar's Privacy link, or a link from elsewhere) opens this panel at the
  // privacy section. The hash is cleared on close so the same link can be used again.
  useEffect(() => {
    const open = () => {
      if (window.location.hash !== PRIVACY_HASH) return;
      setAbout(true);
      scrollToPrivacy();
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest(`a[href="${PRIVACY_HASH}"]`)) return;
      e.preventDefault();
      setAbout(true);
      scrollToPrivacy();
    };
    open();
    window.addEventListener('hashchange', open);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', open);
      document.removeEventListener('click', onClick);
    };
  }, [setAbout]);

  useEffect(() => {
    if (aboutOpen || window.location.hash !== PRIVACY_HASH) return;
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, [aboutOpen]);

  if (!aboutOpen) return null;

  const restricted = data.paintings.filter((p) => p.license === RESTRICTED_LICENSE).length;

  const thisYear = new Date().getFullYear();
  const copyrightYears =
    thisYear > COPYRIGHT_START_YEAR
      ? `${COPYRIGHT_START_YEAR}-${thisYear}`
      : `${COPYRIGHT_START_YEAR}`;

  return (
    <div
      className="card-scrim about-scrim"
      onClick={(e) => {
        // Only a click on the backdrop closes the panel. Clicks inside it are left to bubble, so
        // the document-level handler for the "Cookie settings" links still sees them.
        if (e.target === e.currentTarget) setAbout(false);
      }}
    >
      <article className="placard about-placard">
        <button className="placard-close" onClick={() => setAbout(false)} aria-label="Close">
          ×
        </button>

        <div className="placard-period" style={{ color: 'var(--gold-2)' }}>
          About this museum
        </div>
        <h2 className="placard-name about-title">{SITE_NAME}</h2>
        <div className="placard-rule" />

        <div className="about-body">
          <p>
            An interactive museum of Western painting: a zoomable timeline running from{' '}
            {data.periods[0].name} to {data.periods[data.periods.length - 1].name}, covering{' '}
            {data.periods.length} periods, {data.artists.length} artists and {data.paintings.length}{' '}
            works, each hung in a walkable 3D gallery. The whole museum runs as a static web app
            from local files.
          </p>
          <p>
            Every biography, painting story, date, and image comes from{' '}
            <a href="https://en.wikipedia.org" target="_blank" rel="noreferrer">
              Wikipedia
            </a>{' '}
            and{' '}
            <a href="https://commons.wikimedia.org" target="_blank" rel="noreferrer">
              Wikimedia Commons
            </a>
            , fetched from their public APIs. Nearly all works shown are in the public domain.
          </p>
          <p>
            A small number of modern works ({restricted} of {data.paintings.length}) remain under
            copyright. Those are shown at the low resolution Wikipedia publishes under fair use, and
            they carry a red <span className="about-badge">© In copyright</span> badge wherever they
            appear.
          </p>
        </div>

        <section id="privacy" className="about-privacy">
          <h3 className="about-subhead">Privacy</h3>
          <p>
            {SITE_NAME} has no server and no accounts. The museum runs from local files in your
            browser, and the only thing it keeps on your device is your answer in the cookie bar.
          </p>
          <h4 className="about-subhead about-subhead-small">Analytics</h4>
          <p>
            If you accept analytics in the cookie bar, Google Analytics counts visits to this site:
            the page, which part of the world you visit from and your browser type. It never
            receives anything you type or upload here, and if you decline it is not loaded at all.
            One answer covers every project on kiarashfa.github.io. You can change it at any time:{' '}
            <button type="button" className="about-link" data-consent-open>
              Cookie settings
            </button>
            .
          </p>
          <p>
            Questions about privacy? Open an issue on{' '}
            <a href="https://github.com/kiarashfa/Galerium/issues" target="_blank" rel="noreferrer">
              GitHub
            </a>{' '}
            or write to kiarashfa@gmail.com.
          </p>
        </section>

        <div className="placard-meta about-meta">
          <a
            href="https://en.wikipedia.org/wiki/Wikipedia:Text_of_the_Creative_Commons_Attribution-ShareAlike_4.0_International_License"
            target="_blank"
            rel="noreferrer"
          >
            Wikipedia text: CC BY-SA ↗
          </a>
          <a
            href="https://commons.wikimedia.org/wiki/Commons:Licensing"
            target="_blank"
            rel="noreferrer"
          >
            Commons licensing ↗
          </a>
          <button type="button" className="about-link" data-consent-open>
            Cookie settings
          </button>
        </div>

        <div className="about-copyright">
          © {copyrightYears} {COPYRIGHT_HOLDER}
        </div>
      </article>
    </div>
  );
}
