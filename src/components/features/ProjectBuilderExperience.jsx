import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ArrowLeft, CheckSquare, Square, Plus, Trash2 } from 'lucide-react';
import { DEFAULT_LOCAL_PROJECT } from '../../data/wave3Data';
import { CAMPUS_PALETTE } from '../../data/campusData';

const STORAGE_KEY = 'interactup_local_project_v1';

function AnimatedPiece({ visible, targetY, children }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    const goalScale = visible ? 1 : 0.001;
    const goalY = visible ? targetY : targetY + 2.0;
    ref.current.scale.y += (goalScale - ref.current.scale.y) * Math.min(1, delta * 5.5);
    ref.current.scale.x += (goalScale - ref.current.scale.x) * Math.min(1, delta * 5.5);
    ref.current.scale.z += (goalScale - ref.current.scale.z) * Math.min(1, delta * 5.5);
    ref.current.position.y += (goalY - ref.current.position.y) * Math.min(1, delta * 5.5);
  });
  return (
    <group ref={ref} position={[0, targetY, 0]}>
      {children}
    </group>
  );
}

/**
 * Interactive 3D Project Assembly Pavilion.
 * Each architectural layer physically assembles as real milestones are checked off.
 */
function AssemblyPavilion3D({ completionRatio }) {
  const hasFoundation = completionRatio > 0;
  const hasPillars = completionRatio >= 0.25;
  const hasBeams = completionRatio >= 0.5;
  const hasWalls = completionRatio >= 0.75;
  const hasRoof = completionRatio >= 0.99;

  return (
    <group>
      <color attach="background" args={['#e8e0d2']} />
      <fog attach="fog" args={['#e8e0d2', 18, 44]} />
      <hemisphereLight args={['#f4efe4', '#858068', 0.98]} />
      <directionalLight position={[12, 16, 10]} intensity={2.2} color="#fff0d4" castShadow />

      {/* Workshop floor */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <cylinderGeometry args={[12, 12.5, 0.2, 40]} />
        <meshStandardMaterial color="#d2c7b3" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.4, 4.7, 48]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.terracotta} roughness={0.9} />
      </mesh>

      {/* Stage 1: Stone Foundation */}
      <AnimatedPiece visible={hasFoundation} targetY={0.22}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[6.4, 0.44, 4.8]} />
          <meshStandardMaterial color="#b9ae98" roughness={0.9} />
        </mesh>
      </AnimatedPiece>

      {/* Stage 2: Oak Pillars */}
      <AnimatedPiece visible={hasPillars} targetY={1.75}>
        {[
          [-2.6, -1.8],
          [2.6, -1.8],
          [-2.6, 1.8],
          [2.6, 1.8],
          [0, -1.8],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0, z]} castShadow>
            <boxGeometry args={[0.28, 2.7, 0.28]} />
            <meshStandardMaterial color={CAMPUS_PALETTE.cedar} roughness={0.8} />
          </mesh>
        ))}
      </AnimatedPiece>

      {/* Stage 3: Structural Beams & Collaboration Table */}
      <AnimatedPiece visible={hasBeams} targetY={3.1}>
        <mesh position={[0, 0, -1.8]} castShadow>
          <boxGeometry args={[5.8, 0.26, 0.3]} />
          <meshStandardMaterial color={CAMPUS_PALETTE.oak} roughness={0.78} />
        </mesh>
        <mesh position={[0, 0, 1.8]} castShadow>
          <boxGeometry args={[5.8, 0.26, 0.3]} />
          <meshStandardMaterial color={CAMPUS_PALETTE.oak} roughness={0.78} />
        </mesh>
        <mesh position={[0, -2.1, 0]} castShadow>
          <boxGeometry args={[2.2, 0.14, 1.2]} />
          <meshStandardMaterial color={CAMPUS_PALETTE.oak} roughness={0.75} />
        </mesh>
      </AnimatedPiece>

      {/* Stage 4: Studio Glass & Plaster Walls */}
      <AnimatedPiece visible={hasWalls} targetY={1.78}>
        <mesh position={[0, 0, -1.82]} castShadow>
          <boxGeometry args={[5.1, 2.55, 0.16]} />
          <meshStandardMaterial color={CAMPUS_PALETTE.ivory} roughness={0.84} />
        </mesh>
        <mesh position={[-2.62, 0, 0]}>
          <boxGeometry args={[0.12, 2.55, 3.4]} />
          <meshStandardMaterial color="#d4e2dc" transparent opacity={0.62} roughness={0.2} />
        </mesh>
        <mesh position={[2.62, 0, 0]}>
          <boxGeometry args={[0.12, 2.55, 3.4]} />
          <meshStandardMaterial color="#d4e2dc" transparent opacity={0.62} roughness={0.2} />
        </mesh>
      </AnimatedPiece>

      {/* Stage 5: Terracotta Roof Crown */}
      <AnimatedPiece visible={hasRoof} targetY={3.92}>
        <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[4.4, 1.5, 4]} />
          <meshStandardMaterial color={CAMPUS_PALETTE.terracotta} roughness={0.8} />
        </mesh>
      </AnimatedPiece>
    </group>
  );
}

export default function ProjectBuilderExperience({ onExit }) {
  const [project, setProject] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_LOCAL_PROJECT;
    } catch {
      return DEFAULT_LOCAL_PROJECT;
    }
  });
  const [newMilestone, setNewMilestone] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch {
      // ignore storage quota errors
    }
  }, [project]);

  const doneCount = project.milestones.filter((m) => m.done).length;
  const totalCount = project.milestones.length;
  const ratio = totalCount > 0 ? doneCount / totalCount : 0;

  const toggleMilestone = (id) => {
    setProject((p) => ({
      ...p,
      milestones: p.milestones.map((m) => (m.id === id ? { ...m, done: !m.done } : m)),
    }));
  };

  const addMilestone = (e) => {
    e.preventDefault();
    const text = newMilestone.trim();
    if (!text) return;
    setProject((p) => ({
      ...p,
      milestones: [...p.milestones, { id: `m-${Date.now()}`, label: text, done: false }],
    }));
    setNewMilestone('');
  };

  const removeMilestone = (id) => {
    setProject((p) => ({
      ...p,
      milestones: p.milestones.filter((m) => m.id !== id),
    }));
  };

  return (
    <div className="interior-stage" style={{ background: '#e8e0d2' }}>
      <div className="interior-canvas">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [9.5, 6.2, 10.2], fov: 40 }}>
          <AssemblyPavilion3D completionRatio={ratio} />
          <OrbitControls enableDamping minDistance={6} maxDistance={20} maxPolarAngle={Math.PI * 0.47} target={[0, 1.5, 0]} />
        </Canvas>
      </div>

      <button type="button" className="interior-back" onClick={onExit}>
        <ArrowLeft size={15} /> Back to Campus
      </button>

      <aside className="interior-hud-panel" style={{ background: 'rgba(246, 240, 229, 0.92)', color: '#222923', borderColor: 'rgba(39,68,50,0.22)' }}>
        <div className="drawer-zone">Project Collaboration Workshop · Assembly Simulator</div>
        <h2 className="drawer-title" style={{ fontSize: 27 }}>
          {project.title}
        </h2>

        <div className="drawer-notice" style={{ marginBottom: 0 }}>
          <strong>Local Blueprint Draft:</strong> Milestones save in your browser so you can experience the 3D assembly
          physics. Connect `VITE_API_BASE_URL` for shared team matching, roles, and deliverables.
        </div>

        <div className="feature-field">
          <label htmlFor="proj-title">Project Title</label>
          <input
            id="proj-title"
            className="feature-input"
            value={project.title}
            onChange={(e) => setProject((p) => ({ ...p, title: e.target.value }))}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, fontWeight: 700, color: 'var(--forest)' }}>
          <span>Structure Assembly Progress</span>
          <span>
            {doneCount} / {totalCount} ({Math.round(ratio * 100)}%)
          </span>
        </div>
        <div style={{ height: 6, borderRadius: 99, background: 'rgba(39,68,50,0.14)', overflow: 'hidden' }}>
          <div style={{ width: `${Math.round(ratio * 100)}%`, height: '100%', background: 'var(--terracotta)', transition: 'width 0.35s ease' }} />
        </div>

        <div style={{ display: 'grid', gap: 6 }}>
          {project.milestones.map((m) => (
            <div key={m.id} className="ladder-row" style={{ padding: '8px 10px' }}>
              <button
                type="button"
                onClick={() => toggleMilestone(m.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  textAlign: 'left',
                  fontSize: 12.5,
                  color: m.done ? 'var(--forest)' : 'var(--ink)',
                  textDecoration: m.done ? 'line-through' : 'none',
                  flex: 1,
                }}
              >
                {m.done ? <CheckSquare size={15} color="#2c4c38" /> : <Square size={15} color="#8f8a80" />}
                <span>{m.label}</span>
              </button>
              <button
                type="button"
                onClick={() => removeMilestone(m.id)}
                aria-label={`Remove ${m.label}`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8f8a80' }}
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={addMilestone} style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            className="feature-input"
            value={newMilestone}
            onChange={(e) => setNewMilestone(e.target.value)}
            placeholder="Add milestone..."
            aria-label="New milestone"
          />
          <button type="submit" className="btn-primary" style={{ padding: '0 14px', flexShrink: 0 }}>
            <Plus size={14} /> Add
          </button>
        </form>
      </aside>
    </div>
  );
}
