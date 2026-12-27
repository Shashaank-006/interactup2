import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Mic, Square, RotateCcw, Shuffle, ArrowLeft, Copy, Check } from 'lucide-react';
import { FILLER_WORDS, SPEAKING_TOPICS } from '../../data/wave2Data';
import { CAMPUS_PALETTE } from '../../data/campusData';

/**
 * Real-time audio-reactive 3D timber acoustic stage.
 * Uses Web Audio API AnalyserNode amplitude to animate wooden acoustic slats
 * and brass ring response strictly from the user's real microphone signal.
 */
function AcousticStage3D({ audioLevelRef, isRecording }) {
  const slatsRef = useRef([]);
  const ringRef = useRef();
  const speakerHeadRef = useRef();
  const speakerArmRef = useRef();

  const slatCount = 19;
  const slatPositions = useMemo(
    () => Array.from({ length: slatCount }, (_, i) => (i - (slatCount - 1) / 2) * 0.44),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const level = audioLevelRef.current || 0;

    slatPositions.forEach((_, idx) => {
      const mesh = slatsRef.current[idx];
      if (!mesh) return;
      const centerBias = 1 - Math.abs(idx - (slatCount - 1) / 2) / (slatCount * 0.55);
      const liveWave = isRecording ? Math.sin(t * 9 + idx * 0.7) * level * 2.2 * centerBias : Math.sin(t * 0.9 + idx * 0.4) * 0.08;
      const targetScaleY = Math.max(0.28, 0.55 + centerBias * (isRecording ? 0.55 + level * 2.6 : 0.25) + liveWave * 0.35);
      mesh.scale.y += (targetScaleY - mesh.scale.y) * 0.2;
    });

    if (ringRef.current) {
      const s = 1 + (isRecording ? level * 0.42 : Math.sin(t * 1.4) * 0.02);
      ringRef.current.scale.set(s, s, 1);
      ringRef.current.material.emissiveIntensity = isRecording ? 0.55 + level * 1.8 : 0.16;
    }

    if (speakerArmRef.current) {
      speakerArmRef.current.rotation.x = isRecording ? -0.68 + Math.sin(t * 3.8) * (0.14 + level * 0.35) : -0.15;
    }
    if (speakerHeadRef.current) {
      speakerHeadRef.current.rotation.y = isRecording ? Math.sin(t * 1.5) * 0.24 : Math.sin(t * 0.7) * 0.08;
    }
  });

  return (
    <group>
      <color attach="background" args={['#2b241e']} />
      <fog attach="fog" args={['#2b241e', 14, 34]} />

      {/* Warm stage lighting */}
      <ambientLight intensity={0.48} color="#f5e3c8" />
      <spotLight position={[0, 8.5, 4.5]} intensity={42} angle={0.55} penumbra={0.65} color="#ffd99b" castShadow />
      <pointLight position={[-4.5, 3.2, -1]} intensity={10} color="#e8a75d" />
      <pointLight position={[4.5, 3.2, -1]} intensity={10} color="#90b09e" />

      {/* Warm oak circular stage floor */}
      <mesh position={[0, -0.16, 0]} receiveShadow>
        <cylinderGeometry args={[4.8, 5.1, 0.32, 36]} />
        <meshStandardMaterial color="#8f6239" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.4, 3.65, 48]} />
        <meshStandardMaterial color={CAMPUS_PALETTE.brass} metalness={0.62} roughness={0.32} />
      </mesh>

      {/* Curved acoustic plaster back wall */}
      <mesh position={[0, 2.7, -3.9]} receiveShadow>
        <boxGeometry args={[12.5, 6.2, 0.4]} />
        <meshStandardMaterial color="#3b332b" roughness={0.92} />
      </mesh>

      {/* Audio-reactive wooden acoustic slats */}
      {slatPositions.map((x, idx) => (
        <mesh
          key={idx}
          ref={(el) => (slatsRef.current[idx] = el)}
          position={[x, 2.25, -3.55]}
          castShadow
        >
          <boxGeometry args={[0.24, 1.9, 0.24]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#c49257' : '#a9743f'}
            emissive="#c98532"
            emissiveIntensity={isRecording ? 0.28 : 0.04}
            roughness={0.68}
          />
        </mesh>
      ))}

      {/* Subtle brass audio ring behind speaker */}
      <mesh ref={ringRef} position={[0, 2.2, -3.25]}>
        <torusGeometry args={[1.45, 0.055, 10, 48]} />
        <meshStandardMaterial color="#dca044" emissive="#dca044" emissiveIntensity={0.2} metalness={0.75} roughness={0.24} />
      </mesh>

      {/* Brass studio microphone stand */}
      <group position={[0.12, 0, 0.65]}>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.22, 0.26, 0.08, 16]} />
          <meshStandardMaterial color="#2b2926" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.025, 0.032, 1.38, 10]} />
          <meshStandardMaterial color="#2b2926" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.44, -0.05]} rotation={[0.42, 0, 0]}>
          <capsuleGeometry args={[0.055, 0.14, 6, 12]} />
          <meshStandardMaterial color={CAMPUS_PALETTE.brass} metalness={0.78} roughness={0.24} />
        </mesh>
      </group>

      {/* Stylized speaker character on stage */}
      <group position={[0, 0, -0.15]}>
        <mesh position={[-0.12, 0.42, 0]} castShadow>
          <capsuleGeometry args={[0.08, 0.56, 4, 8]} />
          <meshStandardMaterial color="#2e3531" roughness={0.85} />
        </mesh>
        <mesh position={[0.12, 0.42, 0]} castShadow>
          <capsuleGeometry args={[0.08, 0.56, 4, 8]} />
          <meshStandardMaterial color="#2e3531" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.12, 0]} castShadow>
          <capsuleGeometry args={[0.2, 0.44, 6, 10]} />
          <meshStandardMaterial color="#b5663e" roughness={0.76} />
        </mesh>
        <group ref={speakerArmRef} position={[0.27, 1.32, 0]}>
          <mesh position={[0, -0.26, 0]} castShadow>
            <capsuleGeometry args={[0.058, 0.4, 4, 8]} />
            <meshStandardMaterial color="#b5663e" roughness={0.78} />
          </mesh>
        </group>
        <mesh position={[-0.27, 1.08, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.4, 4, 8]} />
          <meshStandardMaterial color="#b5663e" roughness={0.78} />
        </mesh>
        <group ref={speakerHeadRef} position={[0, 1.68, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.18, 16, 12]} />
            <meshStandardMaterial color="#cf9d78" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.05, -0.02]}>
            <sphereGeometry args={[0.188, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#261f1a" roughness={0.9} />
          </mesh>
        </group>
      </group>

      {/* Subtle seated audience silhouettes in foreground */}
      {[
        [-2.8, 3.8],
        [-1.3, 4.3],
        [1.4, 4.2],
        [2.9, 3.7],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.65, 0]}>
            <capsuleGeometry args={[0.2, 0.48, 4, 8]} />
            <meshStandardMaterial color="#3c443f" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.18, 0]}>
            <sphereGeometry args={[0.16, 10, 8]} />
            <meshStandardMaterial color="#4a4038" roughness={0.88} />
          </mesh>
        </group>
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={4.8}
        maxDistance={10.5}
        maxPolarAngle={Math.PI * 0.48}
        minPolarAngle={0.7}
        target={[0, 1.4, -0.6]}
      />
    </group>
  );
}

function analyzeTranscript(transcript, durationSec, topic) {
  const words = transcript
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const wordCount = words.length;
  const effectiveSec = Math.max(1, durationSec);
  const wpm = wordCount > 0 ? Math.round((wordCount / effectiveSec) * 60) : 0;

  let fillerCount = 0;
  const joined = ` ${words.join(' ')} `;
  FILLER_WORDS.forEach((fw) => {
    const regex = new RegExp(`\\b${fw}\\b`, 'g');
    const matches = joined.match(regex);
    if (matches) fillerCount += matches.length;
  });

  // Honest lexical overlap measure between captured speech and prompt keywords
  const stop = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'you', 'how', 'why', 'what', 'when', 'more', 'than', 'about', 'into', 'often', 'room', 'one', 'can', 'will', 'would', 'have', 'are']);
  const topicWords = Array.from(
    new Set(
      topic
        .toLowerCase()
        .replace(/[^a-z\s]/g, '')
        .split(/\s+/)
        .filter((w) => w.length > 3 && !stop.has(w))
    )
  );
  const matched = topicWords.filter((tw) => words.some((w) => w.includes(tw)));
  const topicOverlapPct = topicWords.length > 0 && wordCount > 0 ? Math.round((matched.length / topicWords.length) * 100) : null;

  return {
    wordCount,
    durationSec: Number(durationSec.toFixed(1)),
    wpm,
    fillerCount,
    topicOverlapPct,
  };
}

const ROOM_MODES = [
  { id: 'extempore', label: '30s Extempore', seconds: 30, cue: 'Speak naturally with a clear opening, one point, and a strong close.' },
  { id: 'debate', label: '1v1 Debate', seconds: 60, cue: 'State your stance, rebut the strongest counter-argument, and conclude.' },
  { id: 'mock-press', label: 'Mock Press', seconds: 45, cue: 'Answer as a founder/leader facing tough journalist questions calmly.' },
  { id: 'turncoat', label: 'Turncoat', seconds: 60, cue: 'Argue FOR the motion first 30s, then switch AGAINST at the midpoint.' },
  { id: 'story', label: 'Storytelling', seconds: 60, cue: 'Set the scene, share the turning point, and end with the lesson.' },
];

export default function SpeakerBoothExperience({ onExit }) {
  const [roomModeId, setRoomModeId] = useState('extempore');
  const activeMode = ROOM_MODES.find((m) => m.id === roomModeId) || ROOM_MODES[0];
  const [topicIdx, setTopicIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [statusNote, setStatusNote] = useState('Click Start 30s Session to allow microphone access and live speech capture.');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  const audioLevelRef = useRef(0);
  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);
  const recRef = useRef(null);
  const timerRef = useRef(null);
  const startTimeRef = useRef(0);
  const finalTranscriptRef = useRef('');

  const topic = SPEAKING_TOPICS[topicIdx];

  const stopSession = useCallback(
    (autoCompleted = false) => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (recRef.current) {
        try {
          recRef.current.stop();
        } catch {
          // ignore
        }
        recRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      audioLevelRef.current = 0;
      setIsRecording(false);

      const elapsed = Math.min(30, Math.max(0.5, (Date.now() - startTimeRef.current) / 1000));
      const captured = finalTranscriptRef.current.trim();
      setTranscript(captured);
      setResult(analyzeTranscript(captured, elapsed, SPEAKING_TOPICS[topicIdx]));
      setStatusNote(
        captured
          ? autoCompleted
            ? '30-second session completed — real measurements below.'
            : 'Session ended early — showing measurements from captured audio.'
          : 'No speech transcript was captured. If your browser blocks Web Speech API, audio level was still live; try Chrome/Edge with mic enabled.'
      );
    },
    [topicIdx]
  );

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) setSpeechSupported(false);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((tr) => tr.stop());
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  const startSession = async () => {
    setResult(null);
    setTranscript('');
    finalTranscriptRef.current = '';
    setSecondsLeft(activeMode.seconds);
    setStatusNote('Requesting microphone permission…');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const pump = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        audioLevelRef.current = Math.min(1, sum / data.length / 80);
        rafRef.current = requestAnimationFrame(pump);
      };
      pump();

      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        const rec = new SR();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';
        rec.onresult = (event) => {
          let assembled = '';
          for (let i = 0; i < event.results.length; i++) {
            assembled += event.results[i][0].transcript + ' ';
          }
          finalTranscriptRef.current = assembled;
          setTranscript(assembled.trim());
        };
        rec.onerror = () => {
          setStatusNote('Live microphone waveform is active, but speech transcription hit a browser error.');
        };
        try {
          rec.start();
          recRef.current = rec;
        } catch {
          // ignore duplicate start
        }
      }

      startTimeRef.current = Date.now();
      setIsRecording(true);
      setStatusNote(
        SR
          ? 'Live — speak naturally toward the microphone. Acoustic slats respond to your real voice.'
          : 'Live microphone active (Web Speech API unavailable in this browser — transcript will be blank).'
      );

      timerRef.current = setInterval(() => {
        const left = Math.max(0, activeMode.seconds - Math.floor((Date.now() - startTimeRef.current) / 1000));
        setSecondsLeft(left);
        if (left <= 0) {
          stopSession(true);
        }
      }, 250);
    } catch (err) {
      setStatusNote(`Microphone access was denied or unavailable (${err?.message || 'permission required'}). No fake scores are generated.`);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    const summary = `InteractUp 30-Second Speaker Booth\nTopic: "${topic}"\nDuration: ${result.durationSec}s | Words: ${result.wordCount} | Pace: ${result.wpm} WPM | Filler words: ${result.fillerCount}\nTranscript: ${transcript || '(none captured)'}`;
    await navigator.clipboard?.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="interior-stage">
      <div className="interior-canvas">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 2.35, 6.9], fov: 42 }}>
          <AcousticStage3D audioLevelRef={audioLevelRef} isRecording={isRecording} />
        </Canvas>
      </div>

      <button type="button" className="interior-back" onClick={onExit}>
        <ArrowLeft size={15} /> Back to Campus
      </button>

      <aside className="interior-hud-panel">
        <div className="drawer-zone">Fluency Studio · {activeMode.label}</div>
        <h2 className="drawer-title" style={{ color: '#f6f0e5', fontSize: 26 }}>
          Speaking & Debate Chamber
        </h2>

        <div className="chip-row" aria-label="Fluency Studio room modes">
          {ROOM_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              disabled={isRecording}
              className="booth-mini-btn"
              style={roomModeId === m.id ? { background: '#dca044', color: '#1f2820', borderColor: '#dca044' } : undefined}
              onClick={() => {
                setRoomModeId(m.id);
                setSecondsLeft(m.seconds);
                setResult(null);
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p style={{ fontSize: 11, color: 'rgba(246,240,229,0.68)', lineHeight: 1.4 }}>{activeMode.cue}</p>

        <div className="booth-topic-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#dca044', fontWeight: 700 }}>
              Prompt
            </span>
            <button
              type="button"
              className="booth-mini-btn"
              disabled={isRecording}
              onClick={() => {
                setTopicIdx((i) => (i + 1) % SPEAKING_TOPICS.length);
                setResult(null);
              }}
            >
              <Shuffle size={12} /> New topic
            </button>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.48, color: '#f6f0e5' }}>"{topic}"</p>
        </div>

        <div className="booth-timer-row">
          <div className="booth-timer">{String(secondsLeft).padStart(2, '0')}s</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {!isRecording ? (
            <button
              type="button"
              className="btn-primary"
              style={{ background: '#dca044', color: '#1f2820' }}
              onClick={startSession}
            >
              <Mic size={14} /> {result ? `Retry ${activeMode.seconds}s` : `Start ${activeMode.seconds}s`}
            </button>
            ) : (
              <button type="button" className="btn-primary" style={{ background: '#b34a3a', color: '#fff' }} onClick={() => stopSession(false)}>
                <Square size={13} /> Stop
              </button>
            )}
          </div>
        </div>

        <p style={{ fontSize: 11.5, lineHeight: 1.5, color: 'rgba(246,240,229,0.72)' }}>{statusNote}</p>

        {!speechSupported && (
          <div className="drawer-notice" style={{ color: '#f6d08e', background: 'rgba(217,155,66,0.14)' }}>
            Web Speech API transcription is unavailable in this browser; only live microphone waveform reacts unless you use Chrome or Edge.
          </div>
        )}

        {(transcript || isRecording) && (
          <div className="booth-transcript">
            <div style={{ fontSize: 9.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#dca044', marginBottom: 4 }}>
              Captured Speech
            </div>
            <p>{transcript || 'Listening…'}</p>
          </div>
        )}

        {result && (
          <div className="booth-metrics">
            <div className="booth-metric">
              <span>Pace (measured)</span>
              <strong>{result.wordCount > 0 ? `${result.wpm} WPM` : '—'}</strong>
            </div>
            <div className="booth-metric">
              <span>Filler Words</span>
              <strong>{result.wordCount > 0 ? result.fillerCount : '—'}</strong>
            </div>
            <div className="booth-metric">
              <span>Duration</span>
              <strong>{result.durationSec}s</strong>
            </div>
            <div className="booth-metric">
              <span>Topic Keyword Match</span>
              <strong>{result.topicOverlapPct !== null ? `${result.topicOverlapPct}%` : '—'}</strong>
            </div>
            <p style={{ gridColumn: '1 / -1', fontSize: 10.5, color: 'rgba(246,240,229,0.62)', marginTop: 4 }}>
              Only genuinely measured values from your browser microphone & transcript are displayed — zero randomized or simulated fluency scores.
            </p>
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8, marginTop: 4 }}>
              <button type="button" className="booth-mini-btn" onClick={handleCopy}>
                {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? 'Copied' : 'Copy Summary'}
              </button>
              <button
                type="button"
                className="booth-mini-btn"
                onClick={() => {
                  setResult(null);
                  setTranscript('');
                  setSecondsLeft(30);
                }}
              >
                <RotateCcw size={12} /> Clear
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
