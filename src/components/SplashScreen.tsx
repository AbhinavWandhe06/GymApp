import React, { useEffect } from 'react';

const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1500); 
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-[100dvh] bg-[#0c0f0f] overflow-hidden font-['Inter']">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover opacity-30 filter brightness-75" 
          alt="Gym background" 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
      </div>

      {/* Main Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full px-6 text-center">
        
        {/* Angled Logo Icon */}
        <span 
          className="material-symbols-outlined text-[#abd600] text-5xl transform -rotate-45 drop-shadow-[0_0_15px_rgba(171,214,0,0.3)] mb-4" 
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          fitness_center
        </span>

        {/* Title */}
        <h1 className="text-5xl font-bold text-[#abd600] font-['Lexend'] tracking-[0.3em] mb-3 ml-[0.3em] drop-shadow-[0_0_20px_rgba(171,214,0,0.3)]">
          EVOLVE
        </h1>
        
        {/* Subtitle */}
        <p className="text-[11px] font-bold tracking-[0.3em] text-[#c4c9ac] uppercase">
          High Performance Training
        </p>

        {/* Loading Indicator Group */}
        <div className="flex flex-col items-center mt-20">
          
          {/* Rounded Square Box with Ring */}
          <div className="flex items-center justify-center w-20 h-20 border border-[#444933] rounded-2xl bg-[#121414]/50 backdrop-blur-sm shadow-lg mb-6">
            <svg className="w-12 h-12 transform -rotate-90 animate-spin" viewBox="0 0 48 48" style={{ animationDuration: '2s' }}>
              <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3" />
              <circle 
                cx="24" cy="24" r="20" 
                fill="none" 
                stroke="#abd600" 
                strokeWidth="3" 
                strokeDasharray="125" 
                strokeDashoffset="40" 
                strokeLinecap="round" 
              />
            </svg>
          </div>

          {/* Syncing Text */}
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#abd600] uppercase mb-3 animate-pulse">
            Syncing Metrics
          </span>

          {/* Thin Progress Bar */}
          <div className="w-24 h-[2px] bg-[#333535] rounded-full overflow-hidden">
            <div className="h-full bg-[#abd600] w-1/3 animate-[loading-bar_2s_ease-in-out_infinite]"></div>
          </div>
          
        </div>
      </div>
      
    </div>
  );
};

export default SplashScreen;
