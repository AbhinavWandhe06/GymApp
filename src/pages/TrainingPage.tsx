import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Training.css';

const C = {
  bg: '#121414',
  bgCard: '#1e2020',
  bgCardHigh: '#282a2b',
  bgCardLow: '#1a1c1c',
  bgLowest: '#0c0f0f',
  border: '#444933',
  white: '#ffffff',
  accent: '#c3f400',
  accentMuted: 'rgba(195,244,0,0.12)',
  textMuted: '#c4c9ac',
  textFaint: '#8e9379',
  onAccent: '#283500',
};

type ViewState = 'hero' | 'categories' | 'training_type' | 'muscles' | 'combinations' | 'workout_prep' | 'active_workout' | 'complete';

const CATEGORIES = [
  { id: 'fat_loss', name: 'Fat Loss', icon: 'local_fire_department', desc: 'HIIT & Circuit', diff: 'ALL', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop' },
  { id: 'muscle', name: 'Muscle Building', icon: 'fitness_center', desc: 'Hypertrophy', diff: 'INT', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop' },
  { id: 'strength', name: 'Strength Training', icon: 'line_weight', desc: 'Heavy Lifts', diff: 'ADV', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop' },
  { id: 'lean', name: 'Lean Physique', icon: 'accessibility_new', desc: 'Aesthetic', diff: 'INT', img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop' },
  { id: 'beginner', name: 'Beginner Transform', icon: 'directions_walk', desc: 'Machine Based', diff: 'BEG', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop' },
  { id: 'athletic', name: 'Athletic Perf.', icon: 'directions_run', desc: 'Agility & Plyo', diff: 'ADV', img: 'https://images.unsplash.com/photo-1526506114887-21752b17f54c?q=80&w=600&auto=format&fit=crop' },
  { id: 'home', name: 'Home Workout', icon: 'home', desc: 'Bodyweight', diff: 'ALL', img: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=600&auto=format&fit=crop' },
  { id: 'women', name: 'Women Fitness', icon: 'woman', desc: 'Glutes & Core', diff: 'ALL', img: 'https://images.unsplash.com/photo-1508215885820-4585e5610924?q=80&w=600&auto=format&fit=crop' },
  { id: 'power', name: 'Powerlifting', icon: 'sports_mma', desc: 'PR Tracking', diff: 'ADV', img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop' },
];

const MUSCLES = [
  { id: 'chest', name: 'Chest', emoji: '🦍', rec: '48h', dur: '45m', diff: 'INT' },
  { id: 'back', name: 'Back', emoji: '🦅', rec: '48h', dur: '50m', diff: 'INT' },
  { id: 'shoulders', name: 'Shoulders', emoji: '🥥', rec: '48h', dur: '40m', diff: 'INT' },
  { id: 'biceps', name: 'Biceps', emoji: '💪', rec: '24h', dur: '30m', diff: 'BEG' },
  { id: 'triceps', name: 'Triceps', emoji: '🧲', rec: '24h', dur: '30m', diff: 'BEG' },
  { id: 'legs', name: 'Legs', emoji: '🦵', rec: '72h', dur: '60m', diff: 'ADV' },
  { id: 'abs', name: 'Abs', emoji: '🍫', rec: '24h', dur: '20m', diff: 'ALL' },
  { id: 'forearms', name: 'Forearms', emoji: '🦾', rec: '24h', dur: '15m', diff: 'ALL' },
  { id: 'calves', name: 'Calves', emoji: '🚀', rec: '24h', dur: '20m', diff: 'ALL' },
  { id: 'glutes', name: 'Glutes', emoji: '🍑', rec: '48h', dur: '45m', diff: 'INT' },
];

const COMBOS = [
  { id: 'chest_tri', name: 'Chest + Triceps', icon: 'fitness_center', info: 'Push Mechanics | 60m' },
  { id: 'back_bi', name: 'Back + Biceps', icon: 'sync_alt', info: 'Pull Mechanics | 65m' },
  { id: 'shoulders_abs', name: 'Shoulders + Abs', icon: 'accessibility', info: 'Core & Delts | 50m' },
  { id: 'legs_calves', name: 'Legs + Calves', icon: 'directions_walk', info: 'Lower Body | 70m' },
  { id: 'push', name: 'Push Day', icon: 'front_hand', info: 'Chest, Shoulders, Tris | 75m' },
  { id: 'pull', name: 'Pull Day', icon: 'back_hand', info: 'Back, Biceps, Rear Delts | 75m' },
];

const EXERCISE_DB: Record<string, any[]> = {
  chest: [
    {
      id: 'incline_bench', name: 'Incline Bench Press', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Barbell-Bench-Press.gif',
      equip: 'Barbell, Incline Bench', diff: 'INT', target: 'Upper Chest', sec: 'Triceps, Front Delts',
      instructions: ['Set bench to 30-45 degree angle', 'Grip slightly wider than shoulder width', 'Lower bar to upper chest under control', 'Press up forcefully'],
      mistakes: ['Bouncing bar off chest', 'Flaring elbows too much', 'Lifting hips off bench']
    },
    {
      id: 'flat_bench', name: 'Flat Bench Press', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif',
      equip: 'Barbell, Flat Bench', diff: 'INT', target: 'Mid Chest', sec: 'Triceps, Front Delts',
      instructions: ['Lie flat with eyes under bar', 'Slight arch in lower back, feet planted', 'Lower bar to mid chest', 'Press up while exhaling'],
      mistakes: ['Not retracting scapula', 'Elbows at 90 degrees', 'Incomplete range of motion']
    },
    {
      id: 'cable_fly', name: 'Cable Fly', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Cable-Crossover.gif',
      equip: 'Cable Machine', diff: 'BEG', target: 'Inner/Outer Chest', sec: 'Front Delts',
      instructions: ['Set pulleys to chest height', 'Slight bend in elbows, chest up', 'Bring hands together in a hugging motion', 'Squeeze chest at peak contraction'],
      mistakes: ['Pressing instead of flying', 'Bending elbows too much', 'Using momentum']
    }
  ],
  back: [
    {
      id: 'pull_up', name: 'Pull-Up', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Pull-up.gif',
      equip: 'Pull-Up Bar', diff: 'INT', target: 'Lats', sec: 'Biceps, Rear Delts',
      instructions: ['Grip bar slightly wider than shoulder width', 'Pull chest to bar', 'Squeeze lats at the top', 'Lower under control'],
      mistakes: ['Swinging (kipping)', 'Half reps', 'Not pulling shoulders down']
    },
    {
      id: 'lat_pulldown', name: 'Lat Pulldown', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif',
      equip: 'Cable Machine', diff: 'BEG', target: 'Lats', sec: 'Biceps',
      instructions: ['Sit with thighs under pads', 'Grip bar wide', 'Pull bar to upper chest', 'Squeeze lats'],
      mistakes: ['Leaning back too far', 'Pulling behind neck', 'Using momentum']
    },
    {
      id: 'barbell_row', name: 'Barbell Row', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Row.gif',
      equip: 'Barbell', diff: 'ADV', target: 'Middle Back', sec: 'Lats, Biceps',
      instructions: ['Hinge at hips, back straight', 'Grip bar shoulder-width', 'Pull bar to lower chest', 'Squeeze shoulder blades'],
      mistakes: ['Rounding back', 'Standing too upright', 'Jerking the weight']
    }
  ],
  shoulders: [
    {
      id: 'ohp', name: 'Overhead Press', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Shoulder-Press.gif',
      equip: 'Barbell', diff: 'INT', target: 'Front Delts', sec: 'Triceps, Upper Chest',
      instructions: ['Stand with feet shoulder-width', 'Grip bar slightly wider than shoulders', 'Press bar straight up', 'Lock out elbows'],
      mistakes: ['Excessive arch in lower back', 'Bending knees', 'Pushing bar forward instead of up']
    },
    {
      id: 'lateral_raise', name: 'Lateral Raise', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif',
      equip: 'Dumbbells', diff: 'BEG', target: 'Side Delts', sec: 'Traps',
      instructions: ['Stand straight, dumbbells at sides', 'Raise arms out to sides', 'Slight bend in elbows', 'Lower under control'],
      mistakes: ['Swinging torso', 'Raising above parallel', 'Locking elbows straight']
    }
  ],
  biceps: [
    {
      id: 'barbell_curl', name: 'Barbell Curl', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Curl.gif',
      equip: 'Barbell', diff: 'BEG', target: 'Biceps', sec: 'Forearms',
      instructions: ['Stand straight, shoulder-width grip', 'Keep elbows pinned to sides', 'Curl bar up to chest level', 'Lower slowly'],
      mistakes: ['Swinging body', 'Letting elbows drift forward', 'Dropping the weight fast']
    },
    {
      id: 'hammer_curl', name: 'Hammer Curl', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Hammer-Curl.gif',
      equip: 'Dumbbells', diff: 'BEG', target: 'Brachialis', sec: 'Biceps, Forearms',
      instructions: ['Hold dumbbells with neutral grip', 'Keep elbows at sides', 'Curl weights up', 'Lower under control'],
      mistakes: ['Swinging', 'Curling across body', 'Incomplete range of motion']
    }
  ],
  triceps: [
    {
      id: 'tricep_pushdown', name: 'Triceps Pushdown', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Pushdown.gif',
      equip: 'Cable Machine', diff: 'BEG', target: 'Triceps', sec: 'None',
      instructions: ['Attach rope or straight bar', 'Keep elbows pinned to sides', 'Push down until arms are fully extended', 'Return slowly'],
      mistakes: ['Letting elbows flare out', 'Using bodyweight to push', 'Not fully locking out']
    },
    {
      id: 'skull_crusher', name: 'Skull Crusher', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/EZ-Bar-Skullcrusher.gif',
      equip: 'EZ Bar, Flat Bench', diff: 'INT', target: 'Triceps', sec: 'None',
      instructions: ['Lie on bench', 'Hold bar above chest', 'Lower bar to forehead by bending elbows', 'Extend arms back up'],
      mistakes: ['Moving upper arms', 'Flaring elbows', 'Lowering past forehead aggressively']
    }
  ],
  legs: [
    {
      id: 'barbell_squat', name: 'Barbell Squat', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Squat.gif',
      equip: 'Barbell, Squat Rack', diff: 'ADV', target: 'Quads, Glutes', sec: 'Hamstrings, Core',
      instructions: ['Rest bar on upper back', 'Feet shoulder-width apart', 'Squat down until thighs parallel', 'Drive up through heels'],
      mistakes: ['Knees caving in', 'Rounding lower back', 'Not going deep enough', 'Lifting heels']
    },
    {
      id: 'leg_press', name: 'Leg Press', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Leg-Press.gif',
      equip: 'Leg Press Machine', diff: 'BEG', target: 'Quads', sec: 'Glutes, Hamstrings',
      instructions: ['Sit in machine, feet shoulder-width on platform', 'Lower weight until knees at 90 degrees', 'Push weight back up', 'Do not lock knees completely'],
      mistakes: ['Locking knees at the top', 'Lowering weight too far causing lower back to round off pad']
    }
  ],
  abs: [
    {
      id: 'crunch', name: 'Crunch', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Crunch.gif',
      equip: 'Mat', diff: 'BEG', target: 'Upper Abs', sec: 'Core',
      instructions: ['Lie on back, knees bent', 'Hands lightly behind head', 'Contract abs to lift shoulders off floor', 'Lower slowly'],
      mistakes: ['Pulling on neck', 'Sitting all the way up', 'Using momentum']
    },
    {
      id: 'leg_raise', name: 'Lying Leg Raise', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Leg-Raise.gif',
      equip: 'Mat', diff: 'INT', target: 'Lower Abs', sec: 'Core, Hip Flexors',
      instructions: ['Lie on back, legs straight', 'Keep lower back pressed into floor', 'Raise legs until vertical', 'Lower slowly without touching floor'],
      mistakes: ['Arching lower back', 'Dropping legs too fast', 'Bending knees excessively']
    }
  ],
  forearms: [
    {
      id: 'wrist_curl', name: 'Wrist Curl', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Wrist-Curl.gif',
      equip: 'Dumbbells, Bench', diff: 'BEG', target: 'Forearm Flexors', sec: 'None',
      instructions: ['Rest forearms on bench, palms up', 'Let weight roll to fingertips', 'Curl weight up using wrists only', 'Squeeze at top'],
      mistakes: ['Moving forearms off bench', 'Using biceps to curl']
    }
  ],
  calves: [
    {
      id: 'calf_raise', name: 'Standing Calf Raise', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Standing-Calf-Raise.gif',
      equip: 'Calf Machine or Bodyweight', diff: 'BEG', target: 'Calves (Gastrocnemius)', sec: 'None',
      instructions: ['Stand with balls of feet on edge of step', 'Lower heels as far as possible', 'Push up onto toes as high as possible', 'Hold peak contraction'],
      mistakes: ['Bouncing at the bottom', 'Bending knees', 'Not getting full stretch']
    }
  ],
  glutes: [
    {
      id: 'hip_thrust', name: 'Barbell Hip Thrust', img: 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Glute-Bridge.gif',
      equip: 'Barbell, Bench', diff: 'INT', target: 'Glutes', sec: 'Hamstrings',
      instructions: ['Rest upper back on bench', 'Roll barbell over hips', 'Drive through heels, squeeze glutes at top', 'Lower hips under control'],
      mistakes: ['Arching lower back at top', 'Not reaching full extension', 'Looking up at ceiling']
    }
  ]
};

export default function TrainingPage() {
  const navigate = useNavigate();
  const [view, setView] = useState<ViewState>('hero');
  const [selectedCat, setSelectedCat] = useState('');
  const [selectedWorkout, setSelectedWorkout] = useState<any>(null);
  
  // Workout State
  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [workoutProgress, setWorkoutProgress] = useState(0);

  const { user } = useAuth();
  
  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  // Timer logic
  useEffect(() => {
    let interval: any;
    if (isResting && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0 && isResting) {
      setIsResting(false);
    }
    return () => clearInterval(interval);
  }, [isResting, timer]);

  const startRest = (seconds: number) => {
    setTimer(seconds);
    setIsResting(true);
  };

  const getActiveExercises = () => {
    if (!selectedWorkout) return [];
    
    // Check if it's a combo
    if (selectedWorkout.id === 'chest_tri') return [...(EXERCISE_DB.chest || []), ...(EXERCISE_DB.triceps || [])];
    if (selectedWorkout.id === 'back_bi') return [...(EXERCISE_DB.back || []), ...(EXERCISE_DB.biceps || [])];
    if (selectedWorkout.id === 'shoulders_abs') return [...(EXERCISE_DB.shoulders || []), ...(EXERCISE_DB.abs || [])];
    if (selectedWorkout.id === 'legs_calves') return [...(EXERCISE_DB.legs || []), ...(EXERCISE_DB.calves || [])];
    if (selectedWorkout.id === 'push') return [...(EXERCISE_DB.chest || []), ...(EXERCISE_DB.shoulders || []), ...(EXERCISE_DB.triceps || [])].slice(0, 8);
    if (selectedWorkout.id === 'pull') return [...(EXERCISE_DB.back || []), ...(EXERCISE_DB.biceps || [])].slice(0, 8);
    
    // Single muscle fallback
    return EXERCISE_DB[selectedWorkout.id] || EXERCISE_DB.chest;
  };

  const activeExercisesList = getActiveExercises();

  const finishWorkout = () => {
    setView('complete');
  };

  const renderHero = () => (
    <div className="tr-hero">
      <div className="tr-hero-bg">
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop" alt="Hero" />
      </div>
      <div className="tr-hero-overlay"></div>
      <div className="tr-hero-content max-w-[1400px] mx-auto w-full">
        <div className="tr-hero-badge">
          <span className="material-symbols-outlined text-[14px]">electric_bolt</span>
          <span>Pro System Active</span>
        </div>
        <h1 className="tr-hero-h1">Train Like a<br/><em>Professional</em></h1>
        <p className="tr-hero-sub">Structured workouts designed for real results. No guesswork, just science-backed programming and elite performance tracking.</p>
        <div className="tr-hero-btns">
          <button className="btn-primary" onClick={() => setView('categories')}>START WORKOUT</button>
          <button className="btn-outline">EXPLORE PLANS</button>
        </div>
        <div className="tr-stats">
          <div className="tr-stat-card">
            <div className="tr-stat-val">3,450</div>
            <div className="tr-stat-lbl">Kcal Burned</div>
          </div>
          <div className="tr-stat-card">
            <div className="tr-stat-val">4/5</div>
            <div className="tr-stat-lbl">Weekly Workouts</div>
          </div>
          <div className="tr-stat-card">
            <div className="tr-stat-val">12</div>
            <div className="tr-stat-lbl">Day Streak</div>
          </div>
          <div className="tr-stat-card">
            <div className="tr-stat-val">14h</div>
            <div className="tr-stat-lbl">Training Time</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCategories = () => (
    <div className="tr-section">
      <button className="tr-back-btn mb-6" onClick={() => setView('hero')}>
        <span className="material-symbols-outlined">arrow_back</span> Back
      </button>
      <h2 className="tr-section-title">Select Goal</h2>
      <p className="tr-section-sub">Choose your primary objective to calibrate the algorithm.</p>
      <div className="tr-cat-grid">
        {CATEGORIES.map(c => (
          <div key={c.id} className={`tr-cat-card ${selectedCat === c.id ? 'active' : ''}`} onClick={() => { setSelectedCat(c.id); setTimeout(() => setView('training_type'), 300); }}>
            <img src={c.img} alt={c.name} />
            <div className="tr-cat-overlay">
              <span className="material-symbols-outlined tr-cat-icon text-[var(--tr-accent)]">{c.icon}</span>
              <div className="tr-cat-name">{c.name}</div>
              <div className="tr-cat-desc">{c.desc}</div>
            </div>
            <div className="tr-cat-badge">{c.diff}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTrainingType = () => (
    <div className="tr-section">
      <button className="tr-back-btn mb-6" onClick={() => setView('categories')}>
        <span className="material-symbols-outlined">arrow_back</span> Goals
      </button>
      <h2 className="tr-section-title">Training Style</h2>
      <p className="tr-section-sub">How do you want to train today?</p>
      <div className="tr-type-grid">
        <div className="tr-type-card" onClick={() => setView('muscles')}>
          <span className="material-symbols-outlined tr-type-icon text-[var(--tr-accent)]">accessibility_new</span>
          <div className="tr-type-name">Single Muscle</div>
          <div className="tr-type-desc">Isolate and destroy. Focus purely on one muscle group for maximum hypertrophy.</div>
        </div>
        <div className="tr-type-card" onClick={() => setView('combinations')}>
          <span className="material-symbols-outlined tr-type-icon text-[var(--tr-orange)]">difference</span>
          <div className="tr-type-name">Combination</div>
          <div className="tr-type-desc">Synergistic training. Pair complementary muscle groups for efficient sessions.</div>
        </div>
      </div>
      
      <div className="mt-12">
        <h2 className="tr-section-title">Weekly Split</h2>
        <p className="tr-section-sub">Your current suggested routine.</p>
        <div className="tr-split-grid">
          {[
            {d: 'Mon', t: 'Chest', active: true}, {d: 'Tue', t: 'Back', active: false},
            {d: 'Wed', t: 'Legs', active: false}, {d: 'Thu', t: 'Shoulders', active: false},
            {d: 'Fri', t: 'Arms', active: false}, {d: 'Sat', t: 'Cardio', active: false},
            {d: 'Sun', t: 'Rest', active: false}
          ].map(s => (
            <div key={s.d} className="tr-split-day" style={{ borderColor: s.active ? 'var(--tr-accent)' : ''}}>
              <div className="tr-split-day-num" style={{ background: s.active ? 'var(--tr-accent)' : 'var(--tr-card2)', color: s.active ? '#000' : 'var(--tr-white)' }}>
                {s.d}
              </div>
              <div className="tr-split-day-info">
                <div className="tr-split-day-name">{s.active ? 'TODAY' : 'PLANNED'}</div>
                <div className="tr-split-day-workout" style={{ color: s.active ? 'var(--tr-accent)' : 'var(--tr-white)' }}>{s.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMuscles = () => (
    <div className="tr-section">
      <div className="tr-breadcrumb">
        <span onClick={() => setView('categories')} className="cursor-pointer hover:text-white transition">Goals</span> / 
        <span onClick={() => setView('training_type')} className="cursor-pointer hover:text-white transition">Type</span> / 
        Single Muscle
      </div>
      <h2 className="tr-section-title">Target Area</h2>
      <p className="tr-section-sub">Select the muscle group to isolate.</p>
      <div className="tr-muscle-grid">
        {MUSCLES.map(m => (
          <div key={m.id} className="tr-muscle-card" onClick={() => { setSelectedWorkout(m); setView('workout_prep'); }}>
            <div className="flex justify-between items-start mb-2">
              <span className="tr-muscle-emoji">{m.emoji}</span>
              <span className="tr-pill tr-pill-green">{m.diff}</span>
            </div>
            <div className="tr-muscle-name">{m.name}</div>
            <div className="tr-muscle-meta">
              <span className="tr-pill tr-pill-blue"><span className="material-symbols-outlined text-[10px] mr-1">timer</span>{m.dur}</span>
              <span className="tr-pill tr-pill-orange"><span className="material-symbols-outlined text-[10px] mr-1">battery_charging_full</span>{m.rec} rec</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCombos = () => (
    <div className="tr-section">
      <div className="tr-breadcrumb">
        <span onClick={() => setView('categories')} className="cursor-pointer hover:text-white transition">Goals</span> / 
        <span onClick={() => setView('training_type')} className="cursor-pointer hover:text-white transition">Type</span> / 
        Combinations
      </div>
      <h2 className="tr-section-title">Synergistic Combos</h2>
      <p className="tr-section-sub">Professional pairings for efficiency.</p>
      <div className="tr-combo-grid">
        {COMBOS.map(c => (
          <div key={c.id} className="tr-combo-card" onClick={() => { setSelectedWorkout({ ...c, diff: 'INT', dur: '60m' }); setView('workout_prep'); }}>
            <div className="tr-combo-icon text-[var(--tr-orange)]">
              <span className="material-symbols-outlined">{c.icon}</span>
            </div>
            <div>
              <div className="tr-combo-name">{c.name}</div>
              <div className="tr-combo-info">{c.info}</div>
            </div>
            <div className="ml-auto">
              <span className="material-symbols-outlined text-[var(--tr-muted)]">chevron_right</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderWorkoutPrep = () => (
    <div className="tr-section">
      <button className="tr-back-btn mb-6" onClick={() => setView('training_type')}>
        <span className="material-symbols-outlined">arrow_back</span> Change Target
      </button>
      
      <div className="flex items-center gap-4 mb-8">
        <div className="w-20 h-20 bg-[var(--tr-card)] rounded-2xl flex items-center justify-center text-4xl border border-[var(--tr-border)]">
          {selectedWorkout?.emoji || '🔥'}
        </div>
        <div>
          <h2 className="tr-section-title !mb-2 !border-none !p-0">{selectedWorkout?.name} Day</h2>
          <div className="flex gap-2">
            <span className="tr-pill tr-pill-green">{selectedWorkout?.diff || 'PRO'}</span>
            <span className="tr-pill tr-pill-blue">{selectedWorkout?.dur || '45m'}</span>
            <span className="tr-pill tr-pill-orange">350 Kcal</span>
          </div>
        </div>
      </div>

      <div className="tr-ex-info-block mb-8">
        <div className="tr-ex-info-title">Calibrate Workout</div>
        <div className="tr-input-grid">
          <div className="tr-input-group">
            <label className="tr-input-label">Body Weight (kg)</label>
            <input type="number" className="tr-input" placeholder="e.g. 80" defaultValue="80" />
          </div>
          <div className="tr-input-group">
            <label className="tr-input-label">Experience Level</label>
            <select className="tr-input">
              <option>Intermediate</option>
              <option>Beginner</option>
              <option>Advanced</option>
            </select>
          </div>
          <div className="tr-input-group">
            <label className="tr-input-label">Available Equip.</label>
            <select className="tr-input">
              <option>Full Gym</option>
              <option>Dumbbells Only</option>
              <option>Bodyweight</option>
            </select>
          </div>
          <div className="tr-input-group">
            <label className="tr-input-label">Goal Focus</label>
            <select className="tr-input">
              <option>Hypertrophy (8-12 reps)</option>
              <option>Strength (3-5 reps)</option>
              <option>Endurance (15+ reps)</option>
            </select>
          </div>
        </div>
      </div>

      <h3 className="font-['Lexend'] font-bold uppercase text-lg mb-4 text-[var(--tr-accent)]">Structure</h3>
      <div className="tr-warmup-list mb-8">
        <div className="tr-warmup-item">
          <div className="tr-warmup-icon">🤸</div>
          <div className="flex-1">
            <div className="tr-warmup-name">Dynamic Warmup</div>
            <div className="tr-warmup-desc">Arm circles, band pull-aparts</div>
          </div>
          <div className="tr-warmup-duration">5:00</div>
        </div>
        <div className="tr-warmup-item">
          <div className="tr-warmup-icon">🏋️</div>
          <div className="flex-1">
            <div className="tr-warmup-name">Main Routine</div>
            <div className="tr-warmup-desc">6 Exercises • 18 Sets total</div>
          </div>
          <div className="tr-warmup-duration">~40:00</div>
        </div>
      </div>

      <button className="btn-start w-full" onClick={() => { setCurrentExIndex(0); setWorkoutProgress(0); setView('active_workout'); }}>
        INITIALIZE WORKOUT
      </button>
    </div>
  );

  const renderActiveWorkout = () => {
    const ex = activeExercisesList[currentExIndex];
    if (!ex) return null;

    return (
      <div className="min-h-screen bg-[var(--tr-bg)] flex flex-col relative pb-24">
        {isResting && (
          <div className="tr-timer-overlay">
            <h2 className="font-['Lexend'] text-2xl font-bold uppercase text-white tracking-widest">Rest & Recover</h2>
            <div className="tr-timer-ring">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="var(--tr-card2)" strokeWidth="8" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="var(--tr-accent)" strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - (timer/60)*283} style={{ transition: 'stroke-dashoffset 1s linear' }} />
              </svg>
              <div className="tr-timer-num">{timer}</div>
            </div>
            <button className="btn-outline mt-8" onClick={() => setIsResting(false)}>SKIP REST</button>
          </div>
        )}

        <div className="tr-workout-header">
          <span className="material-symbols-outlined text-[20px] text-[var(--tr-muted)] cursor-pointer" onClick={() => setView('workout_prep')}>close</span>
          <div className="tr-workout-title">{selectedWorkout?.name}</div>
          <div className="font-bold text-[12px] text-[var(--tr-accent)]">{currentExIndex + 1} / {activeExercisesList.length}</div>
        </div>
        <div className="px-5">
          <div className="tr-progress-bar"><div className="tr-progress-fill" style={{ width: `${(currentExIndex / activeExercisesList.length) * 100}%` }}></div></div>
        </div>

        <div className="p-5 flex-1">
          <div className="tr-ex-card">
            <img src={ex.img} alt={ex.name} className="tr-ex-img" style={{ backgroundColor: 'white', objectFit: 'contain' }} />
            <div className="tr-ex-body">
              <div className="tr-ex-name">{ex.name}</div>
              <div className="tr-ex-tags">
                <span className="tr-pill tr-pill-green">{ex.diff}</span>
                <span className="tr-pill tr-pill-blue">{ex.target}</span>
              </div>
              
              <div className="tr-ex-grid">
                <div className="tr-ex-stat"><div className="tr-ex-stat-val">3</div><div className="tr-ex-stat-lbl">Sets</div></div>
                <div className="tr-ex-stat"><div className="tr-ex-stat-val">8-12</div><div className="tr-ex-stat-lbl">Reps</div></div>
                <div className="tr-ex-stat"><div className="tr-ex-stat-val">60s</div><div className="tr-ex-stat-lbl">Rest</div></div>
              </div>

              <div className="tr-ex-info-block">
                <div className="tr-ex-info-title">Execution</div>
                <ul className="tr-ex-info-list">
                  {ex.instructions.map((inst, i) => <li key={i}>{inst}</li>)}
                </ul>
              </div>

              <div className="tr-ex-info-block" style={{ border: '1px solid rgba(255,107,0,0.3)', background: 'rgba(255,107,0,0.05)' }}>
                <div className="tr-ex-info-title text-[var(--tr-orange)]">Common Mistakes</div>
                <ul className="tr-ex-info-list">
                  {ex.mistakes.map((m, i) => <li key={i} style={{color: '#ffb59a'}}>{m}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-[var(--tr-bg)] border-t border-[var(--tr-border)] p-4 flex flex-col gap-3 z-40 pb-6">
          <div className="flex gap-2">
            <input type="number" placeholder="Weight (kg)" className="tr-input flex-1 !py-3" />
            <input type="number" placeholder="Reps" className="tr-input flex-1 !py-3" />
            <button className="btn-done" onClick={() => startRest(60)}>
              <span className="material-symbols-outlined">check</span>
            </button>
          </div>
          <div className="flex gap-2">
            <button className="btn-ctrl flex-1" onClick={() => setCurrentExIndex(i => Math.max(0, i - 1))} disabled={currentExIndex === 0}>PREV</button>
            <button className="btn-ctrl flex-1" onClick={() => startRest(60)}>REST</button>
            {currentExIndex < activeExercisesList.length - 1 ? (
              <button className="btn-start flex-1 !py-3" style={{ animation: 'none' }} onClick={() => { setCurrentExIndex(i => i + 1); setWorkoutProgress((currentExIndex+1)/activeExercisesList.length * 100); }}>NEXT</button>
            ) : (
              <button className="btn-start flex-1 !py-3 bg-white text-black" style={{ animation: 'none' }} onClick={finishWorkout}>FINISH</button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderComplete = () => (
    <div className="tr-complete">
      <div className="tr-complete-anim">🏆</div>
      <h1 className="tr-complete-title">Workout<br/>Complete</h1>
      <p className="tr-complete-msg">Great work! You've successfully destroyed your {selectedWorkout?.name || 'muscles'} and are one step closer to your dream physique.</p>
      
      <div className="tr-complete-stats">
        <div className="tr-complete-stat">
          <div className="text-[10px] text-[var(--tr-muted)] font-bold uppercase mb-1">Duration</div>
          <div className="font-['Lexend'] text-2xl font-bold text-white">42m</div>
        </div>
        <div className="tr-complete-stat">
          <div className="text-[10px] text-[var(--tr-muted)] font-bold uppercase mb-1">Volume</div>
          <div className="font-['Lexend'] text-2xl font-bold text-[var(--tr-accent)]">4.2k</div>
        </div>
        <div className="tr-complete-stat">
          <div className="text-[10px] text-[var(--tr-muted)] font-bold uppercase mb-1">Records</div>
          <div className="font-['Lexend'] text-2xl font-bold text-[var(--tr-orange)]">2</div>
        </div>
      </div>

      <h3 className="font-['Lexend'] font-bold uppercase text-sm mb-4 text-[var(--tr-white)] mt-4">Recovery Protocol</h3>
      <div className="tr-recovery-grid w-full max-w-md mb-8 text-left">
        <div className="tr-recovery-card !p-4">
          <span className="material-symbols-outlined text-[24px] text-[var(--tr-blue)] mb-2">water_drop</span>
          <div className="tr-recovery-title !text-[11px]">Hydrate</div>
          <div className="tr-recovery-text !text-[10px]">Drink 1L water next hour</div>
        </div>
        <div className="tr-recovery-card !p-4">
          <span className="material-symbols-outlined text-[24px] text-[var(--tr-accent)] mb-2">restaurant</span>
          <div className="tr-recovery-title !text-[11px]">Protein</div>
          <div className="tr-recovery-text !text-[10px]">30g protein within 45m</div>
        </div>
      </div>

      <button className="btn-primary w-full max-w-xs" onClick={() => setView('hero')}>BACK TO HOME</button>
    </div>
  );

  return (
    <div className="tr-page pb-20 pt-16">
      {/* ── NAVBAR ── */}
      <header
        style={{ backgroundColor: C.bgCardHigh, borderBottom: `1px solid ${C.border}`, boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-5 md:px-10 h-16"
      >
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <span className="material-symbols-outlined text-[26px] md:text-[30px]" style={{ color: C.accent }}>fitness_center</span>
          <span style={{ fontFamily: "'Lexend', sans-serif", color: C.accent, letterSpacing: '0.18em', fontWeight: 800 }} className="text-xl md:text-2xl uppercase">EVOLVE</span>
        </div>
        <div className="flex items-center gap-3 md:gap-5">
          {!user ? (
            <button
              onClick={() => navigate('/login')}
              style={{ backgroundColor: C.accent, color: C.onAccent }}
              className="font-bold text-[12px] md:text-[13px] px-5 md:px-7 py-2 md:py-2.5 rounded-full uppercase tracking-wider"
            >
              LOGIN
            </button>
          ) : (
            <div className="w-9 h-9 md:w-11 md:h-11 rounded-full overflow-hidden cursor-pointer" style={{ border: `1px solid ${C.border}` }} onClick={() => navigate('/dashboard')}>
              <img alt="Avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </header>

      {view === 'hero' && renderHero()}
      {view === 'categories' && renderCategories()}
      {view === 'training_type' && renderTrainingType()}
      {view === 'muscles' && renderMuscles()}
      {view === 'combinations' && renderCombos()}
      {view === 'workout_prep' && renderWorkoutPrep()}
      {view === 'active_workout' && renderActiveWorkout()}
      {view === 'complete' && renderComplete()}

      {/* ── BOTTOM NAV (Mobile Only) ── */}
      {view !== 'active_workout' && (
        <nav
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center py-3 px-2"
          style={{ backgroundColor: C.bgCardHigh, borderTop: `1px solid ${C.border}`, boxShadow: '0 -4px 20px rgba(0,0,0,0.4)' }}
        >
          {[
            { icon: 'home', label: 'HOME', action: () => navigate('/'), active: false },
            { icon: 'exercise', label: 'TRAIN', action: () => setView('hero'), active: true },
            { icon: 'location_on', label: 'GYM', action: () => navigate('/'), active: false },
            { icon: 'person', label: 'PROFILE', action: () => navigate('/dashboard'), active: false },
          ].map(({ icon, label, action, active }) => (
            <button
              key={label}
              onClick={action}
              className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl"
              style={{ backgroundColor: active ? C.bgLowest : 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <span className="material-symbols-outlined text-[22px]" style={{ color: active ? C.accent : C.textFaint }}>{icon}</span>
              <span className="font-bold text-[9px] uppercase tracking-widest" style={{ color: active ? C.accent : C.textFaint }}>{label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
