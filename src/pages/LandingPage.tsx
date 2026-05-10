import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// All colors hardcoded to bypass Tailwind custom variable failures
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

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div style={{ backgroundColor: C.bg, color: C.white, fontFamily: "'Inter', sans-serif" }} className="min-h-[100dvh]">

      {/* ── NAVBAR ── */}
      <header
        style={{ backgroundColor: C.bgCardHigh, borderBottom: `1px solid ${C.border}`, boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-5 md:px-10 h-16"
      >
        <div className="flex items-center gap-2">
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

      <main className="pt-16 pb-28 md:pb-10">

        {/* ── HERO ── */}
        <section className="relative min-h-[580px] md:min-h-[720px] w-full flex flex-col justify-end overflow-hidden pb-10 md:pb-14">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop"
              alt="Hero"
              className="w-full h-full object-cover"
              style={{ filter: 'grayscale(100%) brightness(40%)' }}
            />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${C.bg} 0%, ${C.bg}90 30%, transparent 100%)` }} />
          </div>
          <div className="relative z-10 px-5 md:px-12 max-w-4xl">
            <span className="block font-bold text-[11px] md:text-[13px] tracking-[0.3em] uppercase mb-4 md:mb-5" style={{ color: C.accent }}>
              ENGINEERED FOR ELITE PERFORMANCE
            </span>
            <h1 style={{ fontFamily: "'Lexend', sans-serif", color: C.white, lineHeight: 1.05 }} className="text-[36px] md:text-[60px] font-extrabold uppercase tracking-tight mb-4 md:mb-6">
              PUSH BEYOND YOUR{' '}
              <span style={{ color: C.accent }}>LIMITS</span>
            </h1>
            <p style={{ color: C.textMuted }} className="text-[15px] md:text-[18px] leading-relaxed mb-6 md:mb-10 max-w-xl">
              Join the most advanced training facility in the city. Science-backed methodologies, world-class equipment, and a culture of relentless progress.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-5">
              <button
                onClick={() => navigate('/train')}
                style={{ backgroundColor: C.accent, color: C.onAccent }}
                className="font-bold text-[13px] px-8 py-4 rounded-xl uppercase tracking-wider cursor-pointer"
              >
                START TRAINING
              </button>
              <button
                style={{ border: `2px solid ${C.accent}`, color: C.accent, backgroundColor: 'transparent' }}
                className="font-bold text-[13px] px-8 py-4 rounded-xl uppercase tracking-wider"
              >
                VIEW MEMBERSHIPS
              </button>
            </div>
          </div>
        </section>

        {/* ── FACILITIES ── */}
        <section className="px-5 md:px-12 mt-10 md:mt-16 max-w-[1400px] mx-auto">
          <h2
            style={{ fontFamily: "'Lexend', sans-serif", color: C.white, borderLeft: `5px solid ${C.accent}`, paddingLeft: '16px' }}
            className="text-[24px] md:text-[32px] font-bold uppercase mb-6 md:mb-10"
          >
            Our Facilities
          </h2>

          <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-6">

            {/* Main Card */}
            <div
              style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, borderRadius: '18px', padding: '28px 28px 24px' }}
              className="md:col-span-2 flex flex-col justify-between"
            >
              <div>
                <span className="material-symbols-outlined block mb-4 md:mb-5 text-[40px] md:text-[48px]" style={{ color: C.accent }}>fitness_center</span>
                <h3 style={{ fontFamily: "'Lexend', sans-serif", color: C.white }} className="text-[20px] md:text-[26px] font-bold uppercase mb-3">Olympic Platforms</h3>
                <p style={{ color: C.textMuted }} className="text-[14px] md:text-[16px] leading-relaxed">
                  12 professional-grade Rogue platforms equipped with competition-spec bumpers and bars for maximum power output.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-5">
                {['ROGUE EQUIPMENT', 'COMPETITION SPEC'].map(tag => (
                  <span key={tag} style={{ backgroundColor: C.bgCardHigh, color: C.accent }} className="text-[11px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wide">{tag}</span>
                ))}
              </div>
            </div>

            {/* Recovery Card */}
            <div style={{ backgroundColor: C.bgCardHigh, border: `1px solid ${C.border}`, borderRadius: '18px', padding: '28px' }}>
              <span className="material-symbols-outlined block mb-4 text-[38px] md:text-[44px]" style={{ color: C.accent }}>self_care</span>
              <h3 style={{ fontFamily: "'Lexend', sans-serif", color: C.white }} className="text-[18px] md:text-[22px] font-bold uppercase mb-3">Recovery Lounge</h3>
              <p style={{ color: C.textMuted }} className="text-[14px] md:text-[15px] leading-relaxed">
                Cryotherapy chambers, infrared saunas, and compression therapy to accelerate your return to peak performance.
              </p>
            </div>

            {/* Coaching Card */}
            <div style={{ backgroundColor: C.bgCardHigh, border: `1px solid ${C.border}`, borderRadius: '18px', padding: '28px' }}>
              <span className="material-symbols-outlined block mb-4 text-[38px] md:text-[44px]" style={{ color: C.accent }}>groups</span>
              <h3 style={{ fontFamily: "'Lexend', sans-serif", color: C.white }} className="text-[18px] md:text-[22px] font-bold uppercase mb-3">Elite Coaching</h3>
              <p style={{ color: C.textMuted }} className="text-[14px] md:text-[15px] leading-relaxed">
                Work with coaches who have trained Olympians and professional athletes. Data-driven personal programming.
              </p>
            </div>

            {/* Fuel Station */}
            <div
              style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, borderRadius: '18px', padding: '20px 24px' }}
              className="md:col-span-2 flex items-center justify-between"
            >
              <div className="flex gap-4 items-center">
                <div style={{ backgroundColor: C.accentMuted }} className="p-3.5 rounded-xl">
                  <span className="material-symbols-outlined text-[26px] md:text-[28px]" style={{ color: C.accent }}>restaurant</span>
                </div>
                <div>
                  <h4 style={{ color: C.white }} className="font-bold text-[15px] md:text-[17px] uppercase mb-1">Fuel Station</h4>
                  <p style={{ color: C.textMuted }} className="text-[13px] md:text-[14px]">Precision macros & pre-workout bar.</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[24px]" style={{ color: C.textFaint }}>chevron_right</span>
            </div>

          </div>
        </section>

        {/* ── LOCATION & GYM INFO ── */}
        <section className="px-5 md:px-12 mt-10 md:mt-16 max-w-[1400px] mx-auto flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-8">

          {/* Location */}
          <div className="flex flex-col gap-4 md:gap-6">
            <h2 style={{ fontFamily: "'Lexend', sans-serif", color: C.white, borderLeft: `5px solid ${C.accent}`, paddingLeft: '16px' }} className="text-[24px] md:text-[32px] font-bold uppercase">
              Our Location
            </h2>
            <div style={{ backgroundColor: C.bgCard, border: `1px solid ${C.border}`, borderRadius: '18px', overflow: 'hidden' }} className="flex flex-col">
              <div className="relative" style={{ minHeight: '260px' }}>
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                  alt="Map"
                  className="w-full h-full object-cover absolute inset-0"
                  style={{ filter: 'grayscale(100%)', opacity: 0.5 }}
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${C.bgCard} 0%, transparent 60%)` }} />
                <div className="absolute bottom-5 left-5">
                  <span className="block font-bold text-[11px] tracking-[0.2em] uppercase mb-1" style={{ color: C.accent }}>CENTRAL HUB</span>
                  <span style={{ fontFamily: "'Lexend', sans-serif", color: C.white }} className="text-[18px] md:text-[22px] font-bold uppercase leading-tight block max-w-[75%]">
                    88 Performance Way, Metro District
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-5 py-4" style={{ backgroundColor: C.bgCardHigh, borderTop: `1px solid ${C.border}` }}>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]" style={{ color: C.accent }}>directions</span>
                  <span className="font-bold text-[13px] uppercase tracking-wide" style={{ color: C.white }}>GET DIRECTIONS</span>
                </div>
                <button style={{ backgroundColor: C.white, color: C.bg }} className="font-bold text-[12px] px-4 py-2 rounded-lg uppercase tracking-wide">
                  COPY ADDRESS
                </button>
              </div>
            </div>
          </div>

          {/* Gym Info */}
          <div className="flex flex-col gap-4 md:gap-6">
            <h2 style={{ fontFamily: "'Lexend', sans-serif", color: C.white, borderLeft: `5px solid ${C.accent}`, paddingLeft: '16px' }} className="text-[24px] md:text-[32px] font-bold uppercase">
              Gym Info
            </h2>
            <div style={{ backgroundColor: C.bgCardLow, border: `1px solid ${C.border}`, borderRadius: '18px', padding: '28px 24px' }} className="flex flex-col h-full">
              <div className="mb-6">
                {[['WEEKDAYS', '04:00 - 23:00'], ['SATURDAY', '06:00 - 20:00'], ['SUNDAY', '08:00 - 18:00']].map(([day, hours]) => (
                  <div key={day} className="flex justify-between items-center py-3.5" style={{ borderBottom: `1px solid ${C.border}` }}>
                    <span className="font-bold text-[13px] uppercase tracking-widest" style={{ color: C.textMuted }}>{day}</span>
                    <span style={{ fontFamily: "'Lexend', sans-serif", color: C.white }} className="text-[18px] md:text-[20px] font-bold uppercase">{hours}</span>
                  </div>
                ))}
              </div>
              <h4 style={{ fontFamily: "'Lexend', sans-serif", color: C.white }} className="text-[18px] md:text-[20px] font-bold uppercase mb-5">Membership Highlights</h4>
              <ul className="flex flex-col gap-5">
                {[
                  ['No Lock-in Contracts', 'Cancel anytime with 30 days notice. We believe in our value.'],
                  ['Full Access 365', 'Access to all facilities including recovery lounge during all operating hours.']
                ].map(([title, desc]) => (
                  <li key={title} className="flex gap-3 items-start">
                    <span className="material-symbols-outlined text-[22px] mt-0.5 shrink-0" style={{ color: C.accent }}>check_circle</span>
                    <div>
                      <span className="font-bold text-[13px] uppercase block mb-1 tracking-wide" style={{ color: C.white }}>{title}</span>
                      <p className="text-[13px] leading-relaxed" style={{ color: C.textMuted }}>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="px-5 md:px-12 mt-10 md:mt-16 mb-2 max-w-[1400px] mx-auto">
          <div
            style={{ backgroundColor: C.accent, borderRadius: '20px', position: 'relative', overflow: 'hidden' }}
            className="p-8 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.07] pointer-events-none">
              <span className="material-symbols-outlined" style={{ fontSize: '220px', color: C.onAccent }}>bolt</span>
            </div>
            <div className="relative z-10">
              <h2 style={{ fontFamily: "'Lexend', sans-serif", color: C.onAccent }} className="text-[30px] md:text-[48px] font-extrabold uppercase leading-tight mb-2">
                READY TO EVOLVE?
              </h2>
              <p style={{ color: C.onAccent }} className="font-bold text-[13px] md:text-[15px] uppercase tracking-widest opacity-75">
                Join 2,500+ athletes pushing their potential.
              </p>
            </div>
            <form className="relative z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="ENTER YOUR EMAIL"
                className="font-bold text-[12px] uppercase tracking-wider px-5 py-4 rounded-xl outline-none w-full sm:w-72"
                style={{ backgroundColor: 'rgba(40,53,0,0.12)', border: '2px solid rgba(40,53,0,0.2)', color: C.onAccent }}
              />
              <button
                type="submit"
                style={{ backgroundColor: C.onAccent, color: C.accent }}
                className="font-bold text-[12px] px-7 py-4 rounded-xl uppercase tracking-wider whitespace-nowrap"
              >
                JOIN THE SQUAD
              </button>
            </form>
          </div>
        </section>

      </main>

      {/* ── BOTTOM NAV (Mobile Only) ── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center py-3 px-2"
        style={{ backgroundColor: C.bgCardHigh, borderTop: `1px solid ${C.border}`, boxShadow: '0 -4px 20px rgba(0,0,0,0.4)' }}
      >
        {[
          { icon: 'home', label: 'HOME', action: () => window.scrollTo(0, 0), active: true },
          { icon: 'exercise', label: 'TRAIN', action: () => navigate('/train') },
          { icon: 'location_on', label: 'GYM', action: () => {} },
          { icon: 'person', label: 'PROFILE', action: () => navigate('/dashboard') },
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

      {/* ── FOOTER (Desktop Only) ── */}
      <footer
        className="hidden md:flex"
        style={{ backgroundColor: C.bgLowest, borderTop: `1px solid ${C.border}`, padding: '56px 48px', maxWidth: '1400px', margin: '0 auto' }}
      >
        <div style={{ flex: 1, paddingRight: '40px' }}>
          <div className="flex items-center gap-2 mb-5">
            <span className="material-symbols-outlined text-[26px]" style={{ color: C.accent }}>fitness_center</span>
            <span style={{ fontFamily: "'Lexend', sans-serif", color: C.accent, letterSpacing: '0.18em', fontWeight: 700 }} className="text-[22px] uppercase">EVOLVE</span>
          </div>
          <p className="text-[14px] leading-relaxed max-w-xs" style={{ color: C.textMuted }}>
            The premier destination for high-performance training and recovery. Built for those who refuse to settle.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-16">
          {[
            { title: 'QUICK LINKS', links: ['FACILITIES', 'COACHING', 'LOCATION'] },
            { title: 'SUPPORT', links: ['CONTACT', 'MEMBERSHIP', 'FAQ'] },
            { title: 'LEGAL', links: ['PRIVACY', 'TERMS'] }
          ].map(({ title, links }) => (
            <div key={title} className="flex flex-col gap-3">
              <span className="font-bold text-[11px] uppercase tracking-widest mb-1" style={{ color: C.white, opacity: 0.4 }}>{title}</span>
              {links.map(link => (
                <a key={link} href="#" className="text-[13px] uppercase font-semibold tracking-wide" style={{ color: C.textMuted, textDecoration: 'none' }}>{link}</a>
              ))}
            </div>
          ))}
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
