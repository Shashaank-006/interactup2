import React, { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Sun, Sunset, Moon, Tag, Map, Compass, EyeOff, Eye, Sparkles, UserCheck, User } from 'lucide-react';
import SpatialWorld from './components/spatial/SpatialWorld';
import CampusMinimap from './components/ui/CampusMinimap';
import CampusDirectory from './components/ui/CampusDirectory';
import LocationDrawer from './components/ui/LocationDrawer';
import SpeakerBoothExperience from './components/features/SpeakerBoothExperience';
import StreakArenaExperience from './components/features/StreakArenaExperience';
import ProjectBuilderExperience from './components/features/ProjectBuilderExperience';
import CertificateVerificationModal from './components/features/CertificateVerificationModal';
import FindYourCircleModal from './components/features/FindYourCircleModal';
import LinkedInBuilderModal from './components/features/LinkedInBuilderModal';
import ArchiveGalleryModal from './components/features/ArchiveGalleryModal';
import OpportunitySquareModal from './components/features/OpportunitySquareModal';
import EventsCalendarModal from './components/features/EventsCalendarModal';
import MentorshipModal from './components/features/MentorshipModal';
import GrowthPassportModal from './components/features/GrowthPassportModal';
import StartupLaunchpadModal from './components/features/StartupLaunchpadModal';
import PartnershipModal from './components/features/PartnershipModal';
import LibraryModal from './components/features/LibraryModal';
import MemberPortalModal from './components/features/MemberPortalModal';
import AdminCmsModal from './components/features/AdminCmsModal';
import SkillExchangeModal from './components/features/SkillExchangeModal';
import ChapterHubModal from './components/features/ChapterHubModal';
import ImpactTrackerModal from './components/features/ImpactTrackerModal';
import CommitteeModal from './components/features/CommitteeModal';
import AnnouncementsModal from './components/features/AnnouncementsModal';
import ImmersionModal from './components/features/ImmersionModal';
import { CAMPUS_LOCATIONS, JOURNEY_STOPS, LOCATION_BY_ID, ACTION_HINTS } from './data/campusData';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="webgl-fallback">
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 38, color: 'var(--forest-deep)' }}>
            InteractUp Campus
          </h1>
          <p style={{ marginTop: 12, lineHeight: 1.6 }}>
            Interactive 3D WebGL rendering is unavailable on this device or browser. You can still browse all campus
            locations and initiatives below:
          </p>
          <ul style={{ marginTop: 24, display: 'grid', gap: 12, listStyle: 'none' }}>
            {CAMPUS_LOCATIONS.map((loc) => (
              <li key={loc.id} style={{ padding: 16, background: '#fff', borderRadius: 10, border: '1px solid #dfd2bc' }}>
                <strong>{loc.name}</strong> — <span style={{ color: '#6b746c' }}>{loc.zone}</span>
                <p style={{ marginTop: 6, fontSize: 14 }}>{loc.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [activeStopId, setActiveStopId] = useState('aerial');
  const [activeView, setActiveView] = useState({
    position: JOURNEY_STOPS[0].position,
    target: JOURNEY_STOPS[0].target,
    stamp: 0,
  });
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [hoveredLocation, setHoveredLocation] = useState(null);
  const [showLabels, setShowLabels] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState('morning');
  const [manualTime, setManualTime] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userOrbited, setUserOrbited] = useState(false);
  const [activeFeature, setActiveFeature] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  const scrollLockRef = useRef(false);

  // Detect OS prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const listener = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', listener);
    return () => mq.removeEventListener?.('change', listener);
  }, []);

  const flyToStop = useCallback(
    (stop) => {
      setActiveStopId(stop.id);
      setSelectedLocation(null);
      setUserOrbited(false);
      if (stop.timeOfDay && !manualTime) setTimeOfDay(stop.timeOfDay);
      setActiveView({
        position: stop.position,
        target: stop.target,
        stamp: Date.now(),
      });
    },
    [manualTime]
  );

  const handleSelectLocation = useCallback((loc) => {
    if (!loc) return;
    setSelectedLocation(loc);
    setUserOrbited(true);
    setActiveStopId('');
    setActiveView({
      position: loc.cameraPos,
      target: loc.cameraTarget,
      stamp: Date.now(),
    });
  }, []);

  const handleEnterCampus = useCallback(() => {
    handleSelectLocation(LOCATION_BY_ID.gateway);
  }, [handleSelectLocation]);

  const handleEnterCourtyard = useCallback(() => {
    handleSelectLocation(LOCATION_BY_ID.courtyard);
  }, [handleSelectLocation]);

  const handleResetOverview = useCallback(() => {
    flyToStop(JOURNEY_STOPS[0]);
  }, [flyToStop]);

  // Subtle scroll-stepped cinematic camera journey from the hero overview
  useEffect(() => {
    const onWheel = (e) => {
      if (directoryOpen || selectedLocation) return;
      if (Math.abs(e.deltaY) < 28 || scrollLockRef.current) return;
      // Only step journey stops when user hasn't taken over manual zoom inside a close view
      if (activeStopId === 'aerial' && e.deltaY > 0) {
        scrollLockRef.current = true;
        flyToStop(JOURNEY_STOPS[1]); // Glide from aerial down to Entrance Gate!
        setTimeout(() => {
          scrollLockRef.current = false;
        }, 1200);
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [activeStopId, directoryOpen, selectedLocation, flyToStop]);

  // Keyboard accessibility: Escape closes panels or exits active room
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (activeFeature) setActiveFeature(null);
        else if (directoryOpen) setDirectoryOpen(false);
        else if (selectedLocation) setSelectedLocation(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeFeature, directoryOpen, selectedLocation]);

  const cycleTime = () => {
    setManualTime(true);
    setTimeOfDay((prev) => (prev === 'morning' ? 'golden' : prev === 'golden' ? 'evening' : 'morning'));
  };

  const activeStopObj = useMemo(
    () => JOURNEY_STOPS.find((s) => s.id === activeStopId) || null,
    [activeStopId]
  );
  const focusedIds = activeStopObj?.focusIds || [];
  const isHeroOverview = activeStopId === 'aerial' && !selectedLocation && !userOrbited;

  const timeIcon = useMemo(() => {
    if (timeOfDay === 'golden') return <Sunset size={15} />;
    if (timeOfDay === 'evening') return <Moon size={15} />;
    return <Sun size={15} />;
  }, [timeOfDay]);

  return (
    <div className="world-root">
      {/* Persistent full-viewport 3D campus */}
      <WebGLErrorBoundary>
        <SpatialWorld
          activeView={activeView}
          selectedLocation={selectedLocation}
          hoveredLocation={hoveredLocation}
          onSelectLocation={handleSelectLocation}
          onHoverLocation={setHoveredLocation}
          onOpenFeature={(featureId) => setActiveFeature(featureId)}
          showLabels={showLabels}
          focusedIds={focusedIds}
          timeOfDay={timeOfDay}
          isHeroOverview={isHeroOverview}
          reducedMotion={reducedMotion}
          onUserInteract={() => setUserOrbited(true)}
          onBackgroundClick={() => setSelectedLocation(null)}
          onSceneReady={() => setTimeout(() => setSceneReady(true), 280)}
        />
      </WebGLErrorBoundary>

      <div className="cinema-vignette" />
      <div className={`hero-scrim ${isHeroOverview ? '' : 'hidden'}`} aria-hidden="true" />

      {/* Loading veil */}
      <div className={`world-loader ${sceneReady ? 'done' : ''}`} aria-hidden={sceneReady}>
        <div className="loader-emblem">
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--forest)' }}>
            I
          </span>
        </div>
        <div className="loader-title">InteractUp</div>
        <div className="loader-sub">Entering the Living Campus</div>
      </div>

      {/* Minimal persistent brand anchor */}
      <button type="button" className="top-brand" onClick={handleResetOverview} aria-label="Return to campus overview">
        <span className="brand-mark">I</span>
        <span className="brand-text">
          <span className="brand-name">InteractUp</span>
          <span className="brand-sub">Living Campus · Wave 3</span>
        </span>
      </button>

      {/* Top-right world controls */}
      <nav className="top-controls" aria-label="World controls">
        <button
          type="button"
          className={`icon-control ${currentUser ? 'active' : ''}`}
          onClick={() => setActiveFeature('member-portal')}
          title="Member Portal, Auth & Appreciation Leaderboard"
        >
          <User size={14} />
          <span className="control-text">{currentUser ? currentUser.handle : 'Portal'}</span>
        </button>

        <button
          type="button"
          className="icon-control"
          onClick={() => setActiveFeature('passport')}
          title="Open Personal Growth Passport"
        >
          <UserCheck size={14} />
          <span className="control-text">Passport</span>
        </button>

        <button
          type="button"
          className="icon-control"
          onClick={() => setActiveFeature('find-circle')}
          title="Take the 3-question Find Your Circle matcher"
        >
          <Sparkles size={14} />
          <span className="control-text">Match</span>
        </button>

        <button
          type="button"
          className="icon-control"
          onClick={cycleTime}
          title="Switch daylight atmosphere"
          aria-label={`Current lighting: ${timeOfDay}. Click to switch.`}
        >
          {timeIcon}
          <span className="control-text" style={{ textTransform: 'capitalize' }}>
            {timeOfDay}
          </span>
        </button>

        <button
          type="button"
          className={`icon-control ${showLabels ? 'active' : ''}`}
          onClick={() => setShowLabels((v) => !v)}
          aria-pressed={showLabels}
          title="Toggle spatial building signs"
        >
          <Tag size={14} />
          <span className="control-text">Signs</span>
        </button>

        <button
          type="button"
          className={`icon-control ${reducedMotion ? 'active' : ''}`}
          onClick={() => setReducedMotion((v) => !v)}
          aria-pressed={reducedMotion}
          title="Toggle reduced motion"
        >
          {reducedMotion ? <EyeOff size={14} /> : <Eye size={14} />}
          <span className="control-text">Motion</span>
        </button>

        <button
          type="button"
          className="icon-control"
          onClick={() => setDirectoryOpen(true)}
          aria-label="Open Campus Atlas directory"
        >
          <Map size={14} />
          <span className="control-text">Atlas</span>
        </button>
      </nav>

      {/* Spatial Hero Headline — editorial, open-air, zero boxed card */}
      <section className={`hero-overlay ${isHeroOverview ? '' : 'hidden'}`} aria-hidden={!isHeroOverview}>
        <div className="hero-editorial">
          <div className="hero-eyebrow">Community · Leadership · Opportunity</div>
          <h1 className="hero-title">
            Your World.
            <br />
            Your <em>Voice.</em>
            <br />
            Your Opportunities.
          </h1>
          <p className="hero-subtitle">
            Connect with people, discover your potential, build meaningful experiences and create opportunities through
            InteractUp.
          </p>
        </div>

        <div className="hero-footer-cue">
          <div className="hero-scroll-hint">
            <span className="scroll-line" />
            Scroll or drag to explore the campus
          </div>
          <div className="hero-gate-note">
            Click any building or{' '}
            <button type="button" className="hero-gate-link" onClick={handleEnterCampus}>
              approach the Entrance Gateway →
            </button>
          </div>
        </div>
      </section>

      {/* Minimal hover nameplate when cursor passes over a building */}
      {hoveredLocation && !selectedLocation && !isHeroOverview && (
        <div className="hover-readout">
          <div className="hover-readout-zone">{hoveredLocation.zone}</div>
          <div className="hover-readout-title">{hoveredLocation.name}</div>
          <div className="hover-readout-hint">Click to approach & inspect</div>
        </div>
      )}

      {/* Contextual location inspection drawer */}
      <LocationDrawer
        location={selectedLocation}
        onClose={() => setSelectedLocation(null)}
        onEnterCourtyard={handleEnterCourtyard}
        onSelectLocation={handleSelectLocation}
        onOpenFeature={(featureId) => setActiveFeature(featureId)}
      />

      {/* Miniature compass orientation map (bottom-left) */}
      <CampusMinimap
        selectedLocation={selectedLocation}
        hoveredLocation={hoveredLocation}
        onSelectLocation={handleSelectLocation}
      />

      {/* Guaranteed 1-click destination buttons for the active stop so users never lose where to click */}
      {!selectedLocation && focusedIds.length > 0 && (
        <div className="stop-quick-dock" role="navigation" aria-label="Buildings at this stop">
          {focusedIds.map((id) => {
            const loc = LOCATION_BY_ID[id];
            if (!loc) return null;
            return (
              <button
                key={id}
                type="button"
                className="stop-quick-btn"
                onClick={() => handleSelectLocation(loc)}
              >
                <span>{loc.shortLabel}</span>
                {ACTION_HINTS[id] && <span className="stop-quick-sub">· {ACTION_HINTS[id]} →</span>}
              </button>
            );
          })}
        </div>
      )}

      {/* Cinematic journey stop rail (bottom-center) */}
      <nav className="journey-rail" aria-label="Cinematic camera stops">
        {JOURNEY_STOPS.map((stop) => (
          <button
            key={stop.id}
            type="button"
            className={`journey-stop ${activeStopId === stop.id ? 'active' : ''}`}
            onClick={() => flyToStop(stop)}
          >
            <span className="journey-dot" />
            {stop.label}
          </button>
        ))}
        <button
          type="button"
          className="journey-stop"
          onClick={() => setDirectoryOpen(true)}
          aria-label="Browse all 24 locations"
        >
          <Compass size={12} /> All 24
        </button>
      </nav>

      {/* Full accessible directory drawer */}
      <CampusDirectory
        isOpen={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        onSelectLocation={handleSelectLocation}
        onOpenFeature={(featureId) => setActiveFeature(featureId)}
        selectedLocation={selectedLocation}
      />

      {/* Wave 2 & 3: Enterable 3D Studios & Platform Expansion Hubs */}
      {activeFeature === 'speaker-booth' && (
        <SpeakerBoothExperience onExit={() => setActiveFeature(null)} />
      )}
      {activeFeature === 'streak-arena' && (
        <StreakArenaExperience
          onExit={() => setActiveFeature(null)}
          onOpenVerify={() => setActiveFeature('verify-cert')}
        />
      )}
      {activeFeature === 'project-builder' && (
        <ProjectBuilderExperience onExit={() => setActiveFeature(null)} />
      )}
      <CertificateVerificationModal
        isOpen={activeFeature === 'verify-cert'}
        onClose={() => setActiveFeature(null)}
      />
      <FindYourCircleModal
        isOpen={activeFeature === 'find-circle'}
        onClose={() => setActiveFeature(null)}
        onVisitLocation={handleSelectLocation}
      />
      <LinkedInBuilderModal
        isOpen={activeFeature === 'linkedin-builder'}
        onClose={() => setActiveFeature(null)}
      />
      <ArchiveGalleryModal
        isOpen={activeFeature === 'archive-gallery'}
        onClose={() => setActiveFeature(null)}
      />
      <OpportunitySquareModal
        isOpen={activeFeature === 'opportunities' || activeFeature === 'opportunities-live'}
        initialCategory={activeFeature === 'opportunities-live' ? 'Live Projects' : 'All'}
        onClose={() => setActiveFeature(null)}
      />
      <EventsCalendarModal
        isOpen={activeFeature === 'events'}
        onClose={() => setActiveFeature(null)}
      />
      <MentorshipModal
        isOpen={activeFeature === 'mentorship'}
        onClose={() => setActiveFeature(null)}
      />
      <GrowthPassportModal
        isOpen={activeFeature === 'passport'}
        onClose={() => setActiveFeature(null)}
        onVisitLocation={handleSelectLocation}
      />
      <StartupLaunchpadModal
        isOpen={activeFeature === 'launchpad'}
        onClose={() => setActiveFeature(null)}
      />
      <PartnershipModal
        isOpen={activeFeature === 'partnerships'}
        onClose={() => setActiveFeature(null)}
      />
      <LibraryModal
        isOpen={activeFeature === 'library'}
        onClose={() => setActiveFeature(null)}
      />
      <MemberPortalModal
        isOpen={activeFeature === 'member-portal'}
        onClose={() => setActiveFeature(null)}
        currentUser={currentUser}
        onUserChange={setCurrentUser}
        onOpenAdmin={() => setActiveFeature('admin-cms')}
      />
      <AdminCmsModal
        isOpen={activeFeature === 'admin-cms'}
        onClose={() => setActiveFeature(null)}
      />
      <SkillExchangeModal
        isOpen={activeFeature === 'skill-exchange'}
        onClose={() => setActiveFeature(null)}
        currentUser={currentUser}
      />
      <ChapterHubModal
        isOpen={activeFeature === 'chapters'}
        onClose={() => setActiveFeature(null)}
        onOpenPartnerships={() => setActiveFeature('partnerships')}
      />
      <ImpactTrackerModal
        isOpen={activeFeature === 'impact'}
        onClose={() => setActiveFeature(null)}
      />
      <CommitteeModal
        isOpen={activeFeature === 'committee'}
        onClose={() => setActiveFeature(null)}
      />
      <AnnouncementsModal
        isOpen={activeFeature === 'announcements'}
        onClose={() => setActiveFeature(null)}
      />
      <ImmersionModal
        isOpen={activeFeature === 'immersion'}
        onClose={() => setActiveFeature(null)}
        onOpenPartnerships={() => setActiveFeature('partnerships')}
      />
    </div>
  );
}
