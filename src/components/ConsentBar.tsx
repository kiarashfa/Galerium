import { useEffect, useRef } from 'react';
import { GA_MEASUREMENT_ID } from '../config/measurement-id';
import { initConsent } from '../lib/consent';
import './ConsentBar.css';

// Cookie bar for Google Analytics. Nothing from Google loads until the visitor accepts.
export default function ConsentBar() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    initConsent(GA_MEASUREMENT_ID, bar.current);
  }, []);
  return (
    <div
      ref={bar}
      className="consent consent--edge consent--bd-topAccent consent--lead-caps"
      data-consent
      role="region"
      aria-label="Cookie consent"
      hidden
    >
      <div className="consent-in">
        <span className="consent-ic">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </span>
        <p className="consent-text">
          <strong className="consent-lead">
            This website uses Google Analytics to measure traffic.
          </strong>{' '}
          The cookie is set only with your consent, and you can change your choice at any time.{' '}
          <a className="consent-link" href="#privacy">
            Privacy
          </a>
        </p>
        <div className="consent-btns">
          <button type="button" className="consent-b" data-consent-choice="denied">
            Reject
          </button>
          <button type="button" className="consent-b" data-consent-choice="granted">
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
