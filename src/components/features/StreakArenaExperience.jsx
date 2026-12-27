import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { ArrowLeft, RotateCcw, Tag, ShieldCheck } from 'lucide-react';
import { CERTIFICATE_LADDER_LEVELS, OFFICIAL_RANKING_CRITERIA } from '../../data/wave2Data';
import { CAMPUS_PALETTE } from '../../data/campusData';
import { fetchStreakArenaState } from '../../services/api/interactupClient';

function ArenaTerrain({ showLabels, blocks, onSelectSlot }) {
  // Architectural terrain slots shown cleanly in neutral unclaimed limestone when no live ledger exists
  const slots = [];
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 2; z++) {
      if (Math.hypot(x, z) > 2.55) continue;
      const dist = Math.hypot(x, z);
      const liveBlock = blocks.find((b) => b.x === x && b.z === z) || null;
      slots.push({
        key: `${x},${z}`,
        x,
        z,
        height: liveBlock ? 0.8 + (liveBlock.tier || 1) * 0.45 : 0.45 + Math.max(0, 2.5 - dist) * 0.34,
        liveBlock,
      });
    }
  }

  return (
    <group>
      <color attach="background" args={['#1e2925']} />
      <fog attach="fog" args={['#1e2925', 16, 42]} />
      <hemisphereLight args={['#a9c4bd', '#3a342c', 0.85]} />
      <directionalLight position={[14, 18, 12]} intensity={2.2} color="#ffe3b5" castShadow />
      <pointLight position={[-8, 6, -6]} intensity={8} color="#9bc0b8" />

      {/* Stepped island base */}
      <mesh position={[0, -0.35, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[7.2, 8.2, 0.85, 8]} />
        <meshStandardMaterial color="#8f887a" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.14, 0]} receiveShadow>
        <cylinderGeometry args={[5.8, 6.2, 0.36, 8]} />
        <meshStandardMaterial color="#cbc1ae" roughness={0.9} />
      </mesh>

      {slots.map((s) => {
        const isCenter = s.x === 0 && s.z === 0;
        return (
          <group key={s.key} position={[s.x * 1.48, 0.32, s.z * 1.48]}>
            <mesh
              position={[0, s.height * 0.5, 0]}
              castShadow
              receiveShadow
              onClick={(e) => {
                e.stopPropagation();
                onSelectSlot(s);
              }}
            >
              <boxGeometry args={[1.28, s.height, 1.28]} />
              <meshStandardMaterial
                color={
                  s.liveBlock
                    ? '#dca044'
                    : isCenter
                    ? CAMPUS_PALETTE.gold
                    : (s.x + s.z) % 2 === 0
                    ? '#d9cebb'
                    : '#89a082'
                }
                roughness={0.74}
              />
            </mesh>
            {showLabels && (isCenter || s.liveBlock) && (
              <Html position={[0, s.height + 0.45, 0]} center>
                <span className="spatial-pin-pill" style={{ fontSize: 9 }}>
                  {s.liveBlock ? s.liveBlock.ownerHandle : 'Central Origin Plinth'}
                </span>
              </Html>
            )}
          </group>
        );
      })}

      {/* Minimalist brass crest above central plinth */}
      <mesh position={[0, 2.75, 0]} castShadow>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.brass} metalness={0.75} roughness={0.26} />
      </mesh>
    </group>
  );
}

export default function StreakArenaExperience({ onExit, onOpenVerify }) {
  const controlsRef = useRef();
  const [showLabels, setShowLabels] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [ledgerState, setLedgerState] = useState({ loading: true, connected: false, blocks: [], message: '' });

  useEffect(() => {
    let active = true;
    fetchStreakArenaState().then((res) => {
      if (!active) return;
      if (res.connected && res.ok && Array.isArray(res.data?.blocks)) {
        setLedgerState({ loading: false, connected: true, blocks: res.data.blocks, message: '' });
      } else {
        setLedgerState({
          loading: false,
          connected: false,
          blocks: [],
          message: res.message || '',
        });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const resetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.object.position.set(10.5, 8.8, 12.2);
      controlsRef.current.target.set(0, 0.8, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="interior-stage" style={{ background: '#1e2925' }}>
      <div className="interior-canvas">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [10.5, 8.8, 12.2], fov: 40 }}>
          <ArenaTerrain showLabels={showLabels} blocks={ledgerState.blocks} onSelectSlot={setSelectedSlot} />
          <OrbitControls
            ref={controlsRef}
            enableDamping
            minDistance={6.5}
            maxDistance={24}
            maxPolarAngle={Math.PI * 0.46}
            target={[0, 0.8, 0]}
          />
        </Canvas>
      </div>

      <button type="button" className="interior-back" onClick={onExit}>
        <ArrowLeft size={15} /> Back to Campus
      </button>

      <div style={{ position: 'fixed', top: 22, left: 196, zIndex: 50, display: 'flex', gap: 8 }}>
        <button type="button" className="interior-back" style={{ position: 'static' }} onClick={resetCamera}>
          <RotateCcw size={13} /> Reset View
        </button>
        <button
          type="button"
          className="interior-back"
          style={{ position: 'static', borderColor: showLabels ? '#dca044' : undefined }}
          onClick={() => setShowLabels((v) => !v)}
        >
          <Tag size={13} /> Labels
        </button>
      </div>

      <aside className="interior-hud-panel" style={{ background: 'rgba(26, 36, 32, 0.88)' }}>
        <div className="drawer-zone">Progressive Block Conquest</div>
        <h2 className="drawer-title" style={{ color: '#f6f0e5', fontSize: 28 }}>
          Streak Arena
        </h2>

        {!ledgerState.connected && (
          <div className="drawer-notice" style={{ color: '#f6d08e', background: 'rgba(217,155,66,0.14)' }}>
            <strong>Arena Overview:</strong> Explore the official ranking order and Certificate Streak Ladder below.
            Verified challenge blocks appear on the 3D terrain as milestones are recorded.
          </div>
        )}

        {selectedSlot && (
          <div className="booth-topic-box">
            <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#dca044', fontWeight: 700 }}>
              Terrain Coordinate ({selectedSlot.x}, {selectedSlot.z})
            </div>
            {selectedSlot.liveBlock ? (
              <p style={{ fontSize: 13, marginTop: 4 }}>
                Owned by <strong>{selectedSlot.liveBlock.ownerHandle}</strong> · Origin: {selectedSlot.liveBlock.originEvent}
              </p>
            ) : (
              <p style={{ fontSize: 12.5, marginTop: 4, color: 'rgba(246,240,229,0.78)' }}>
                Open arena plinth — reserved for verified challenge milestones.
              </p>
            )}
          </div>
        )}

        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#dca044', fontWeight: 700, marginBottom: 8 }}>
            Official Ranking Order
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {OFFICIAL_RANKING_CRITERIA.map((r) => (
              <div key={r.rank} className="booth-topic-box" style={{ padding: '8px 12px' }}>
                <strong style={{ fontSize: 12.5, color: '#f4cb80' }}>
                  {r.rank} · {r.metric}
                </strong>
                <div style={{ fontSize: 11, color: 'rgba(246,240,229,0.7)', marginTop: 2 }}>{r.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#dca044', fontWeight: 700, marginBottom: 8 }}>
            Certificate Streak Ladder
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {CERTIFICATE_LADDER_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                style={{
                  padding: '8px 10px',
                  borderRadius: 10,
                  background: 'rgba(246,240,229,0.06)',
                  fontSize: 11.5,
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <strong style={{ color: '#f6f0e5' }}>L{lvl.level} · {lvl.tier}</strong>
                <span style={{ color: 'rgba(246,240,229,0.62)', textAlign: 'right' }}>{lvl.requirement}</span>
              </div>
            ))}
          </div>
        </div>

        <button type="button" className="btn-primary" style={{ background: '#dca044', color: '#1f2820', justifyContent: 'center' }} onClick={onOpenVerify}>
          <ShieldCheck size={15} /> Verify Certificate ID
        </button>
      </aside>
    </div>
  );
}
