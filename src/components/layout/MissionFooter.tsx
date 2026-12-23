import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { PLANET_DESTINATIONS, SECONDARY_ROUTES } from '../../data/navigation';
import { PROFILE } from '../../data/profile';
import { useRouter } from '../../lib/router';
import './MissionFooter.css';

export const MissionFooter: React.FC = () => {
  const { navigate } = useRouter();

  const handleNav = (e: React.MouseEvent, route: string, planet?: string) => {
    e.preventDefault();
    navigate(route, { planetLabel: planet });
  };

  return (
    <footer className="mission-footer">
      <div className="container mission-footer__grid">
        <div className="mission-footer__col mission-footer__col--brand">
          <span className="telemetry-label">
            <span className="telemetry-dot" />
            {PROFILE.brand}
          </span>
          <h2 className="display-md mission-footer__title">{PROFILE.appTitle}</h2>
          <p className="mission-footer__copy">
            {PROFILE.tagline}
          </p>
          <p className="font-mono mission-footer__disclaimer">
            SPACE EXPLORATION NARRATIVE · ORIGINAL VISUAL IDENTITY · NO OFFICIAL NASA AFFILIATION
          </p>
        </div>

        <div className="mission-footer__col">
          <h3 className="font-mono mission-footer__heading">PLANETARY SECTORS</h3>
          <ul className="mission-footer__links">
            {PLANET_DESTINATIONS.map((d) => (
              <li key={d.id}>
                <a href={d.route} onClick={(e) => handleNav(e, d.route, d.planet)}>
                  <span className="font-mono mission-footer__planet">{d.planet}</span>
                  <span>{d.sectionTitle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mission-footer__col">
          <h3 className="font-mono mission-footer__heading">SERVICES &amp; REGIONS</h3>
          <ul className="mission-footer__links">
            {SECONDARY_ROUTES.map((item) => (
              <li key={item.route}>
                <a href={item.route} onClick={(e) => handleNav(e, item.route, item.sector)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mission-footer__col">
          <h3 className="font-mono mission-footer__heading">DIRECT UPLINK</h3>
          <ul className="mission-footer__comms">
            <li>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </li>
            <li>
              <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            </li>
            <li className="font-mono">{PROFILE.coordinates} · {PROFILE.shortLocation}</li>
          </ul>
          <div className="mission-footer__socials">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tag-chip"
              >
                {s.label}
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-ghost mission-footer__top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={14} aria-hidden="true" />
            Return to Orbit Top
          </button>
        </div>
      </div>

      <div className="container mission-footer__bottom">
        <span className="font-mono">© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.missionCode}</span>
        <span className="font-mono">{PROFILE.availability}</span>
      </div>
    </footer>
  );
};
