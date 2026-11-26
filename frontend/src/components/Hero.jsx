import React from 'react';
import { Play, Users, MapPin } from 'lucide-react';
import wildlifeVideo from '../../../wildlife.mp4';

const Hero = () => {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-emerald-950 text-white">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src={wildlifeVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950/80 via-emerald-950/45 to-emerald-950/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald-950/65 via-transparent to-emerald-950/10" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-sm font-medium tracking-wide text-emerald-50 shadow-lg backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
            </span>
            LIVE FROM THE WILD
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Experience Wildlife
            <span className="mt-2 block text-orange-300">Live &amp; Up Close</span>
          </h1>
          
          <p className="mb-9 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl lg:text-2xl">
            Step into the world’s wild places. Watch unforgettable live encounters,
            meet the people behind them, and plan your next adventure.
          </p>

          <div className="mb-14 flex flex-col gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-orange-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-400">
              <Play className="h-5 w-5 fill-current" />
              Watch Live Streams
            </button>
            <button className="rounded-full border border-white/50 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/20">
              Explore Destinations
            </button>
          </div>

          <div className="grid max-w-2xl grid-cols-3 gap-4 border-t border-white/20 pt-6 sm:gap-8">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <Users className="h-4 w-4 text-orange-300 sm:h-5 sm:w-5" />
                <span className="text-xl font-bold sm:text-2xl">50K+</span>
              </div>
              <p className="text-xs text-white/70 sm:text-sm">Wildlife lovers</p>
            </div>
            <div>
              <div className="mb-1 flex items-center gap-2">
                <Play className="h-4 w-4 text-orange-300 sm:h-5 sm:w-5" />
                <span className="text-xl font-bold sm:text-2xl">200+</span>
              </div>
              <p className="text-xs text-white/70 sm:text-sm">Live streams</p>
            </div>
            <div>
              <div className="mb-1 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-300 sm:h-5 sm:w-5" />
                <span className="text-xl font-bold sm:text-2xl">80+</span>
              </div>
              <p className="text-xs text-white/70 sm:text-sm">Destinations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;