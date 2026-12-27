import React from 'react';
import {
  X,
  Compass,
  ArrowRight,
  Mic,
  Layers,
  ShieldCheck,
  Sparkles,
  Film,
  Share2,
  Briefcase,
  Calendar,
  Users,
  BookOpen,
  Rocket,
  GraduationCap,
  Hammer,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import { LOCATION_BY_ID } from '../../data/campusData';
import { OFFICIAL_FORMS_BY_LOCATION } from '../../data/publicArchive';

/**
 * Contextual architectural inspection panel shown when a user clicks a building
 * or interactive host character. Launches the corresponding enterable 3D studio
 * or functional platform hub directly from its physical campus location.
 */
export default function LocationDrawer({
  location,
  onClose,
  onEnterCourtyard,
  onSelectLocation,
  onOpenFeature,
}) {
  if (!location) return null;

  const isGateway = location.id === 'gateway';
  const isCourtyard = location.id === 'courtyard';

  const primaryFeature = {
    'fluency-studio': { id: 'speaker-booth', label: 'Enter 30s Speaker Booth', icon: Mic },
    'streak-arena': { id: 'streak-arena', label: 'Enter Streak Arena 3D', icon: Layers },
    'collaboration-workshop': { id: 'project-builder', label: 'Open 3D Assembly Workshop', icon: Hammer },
    'governance-hall': { id: 'verify-cert', label: 'Verify Certificate ID', icon: ShieldCheck },
    'personal-branding': { id: 'linkedin-builder', label: 'Open LinkedIn Builder', icon: Share2 },
    'exhibition-gallery': { id: 'archive-gallery', label: 'Open Experience Archive', icon: Film },
    'opportunity-square': { id: 'opportunities', label: 'Open Opportunity Square', icon: Briefcase },
    'live-projects': { id: 'opportunities-live', label: 'View Live Project Tracks', icon: Briefcase },
    inspiretalk: { id: 'events', label: 'Open Events Calendar', icon: Calendar },
    'theatre-studio': { id: 'events', label: 'Upcoming Stage Events', icon: Calendar },
    'mentorship-lounge': { id: 'mentorship', label: 'Open Mentorship Lounge', icon: Users },
    professionals: { id: 'mentorship', label: 'Explore Mentorship & Network', icon: Users },
    'campus-library': { id: 'library', label: 'Open Resource Library', icon: BookOpen },
    'mind-nutrients': { id: 'skill-exchange', label: 'Open Skill Exchange', icon: Users },
    'startup-district': { id: 'launchpad', label: 'Open Startup Launchpad', icon: Rocket },
    'blueprint-syndicate': { id: 'launchpad', label: 'Open Idea Validation', icon: Rocket },
    'campus-partnerships': { id: 'chapters', label: 'Chapters & Partnerships', icon: GraduationCap },
    'international-pavilion': { id: 'events', label: 'International Meetings', icon: Calendar },
    'social-centre': { id: 'impact', label: 'Open Impact Tracker', icon: UserCheck },
    'impact-landscape': { id: 'impact', label: 'Open Impact Tracker', icon: UserCheck },
    courtyard: { id: 'find-circle', label: 'Find Your Circle (3Q)', icon: Sparkles },
    'student-community': { id: 'find-circle', label: 'Find Your Circle (3Q)', icon: Sparkles },
    'connect-circle': { id: 'find-circle', label: 'Match With Your Circle', icon: Sparkles },
  }[location.id];

  const FeatureIcon = primaryFeature?.icon;
  const officialLink = OFFICIAL_FORMS_BY_LOCATION[location.id];

  return (
    <aside className="location-drawer" aria-label={location.name}>
      <div className="drawer-header">
        <div>
          <div className="drawer-zone">
            {location.zone} · {location.phaseTag}
          </div>
          <h2 className="drawer-title">{location.name}</h2>
        </div>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Close location details">
          <X size={15} />
        </button>
      </div>

      <p className="drawer-desc">{location.summary}</p>

      <ul className="drawer-highlights">
        {location.highlights.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      {officialLink ? (
        <div className="drawer-notice" style={{ borderLeftColor: '#2c4c38', background: 'rgba(44,76,56,0.08)' }}>
          <strong>Official Link Verified:</strong> Connected directly to the live form/community on{' '}
          <code style={{ fontSize: 10.5 }}>interactup.in</code>.
        </div>
      ) : (
        <div className="drawer-notice">
          <strong>Integration status:</strong> {location.integrationStatus}
        </div>
      )}

      <div className="drawer-actions">
        {primaryFeature && FeatureIcon && (
          <button
            type="button"
            className="btn-primary"
            style={{ background: '#b3623a' }}
            onClick={() => onOpenFeature(primaryFeature.id)}
          >
            <FeatureIcon size={14} /> {primaryFeature.label}
          </button>
        )}
        {officialLink && (
          <a
            href={officialLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textDecoration: 'none' }}
          >
            <ExternalLink size={13} /> {officialLink.label}
          </a>
        )}
        {isGateway && (
          <button type="button" className="btn-primary" onClick={onEnterCourtyard}>
            Walk into Courtyard <ArrowRight size={14} />
          </button>
        )}
        {!isCourtyard && !isGateway && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onSelectLocation(LOCATION_BY_ID.courtyard)}
          >
            <Compass size={14} /> Courtyard
          </button>
        )}
        <button type="button" className="btn-secondary" onClick={onClose}>
          Close
        </button>
      </div>
    </aside>
  );
}
