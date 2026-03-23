export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center text-white overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/bg.png"
      >
        <source src="https://instaclonescodelive.s3.us-east-2.amazonaws.com/assets/bgvideo.mov" type="video/quicktime" />
        <source src="https://instaclonescodelive.s3.us-east-2.amazonaws.com/assets/bgvideo.mov" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 text-center pt-36 sm:pt-40 pb-32">
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-amber-400 text-xs sm:text-sm font-medium tracking-wide mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
          Hillsborough, NJ &mdash; Check Our Upcoming Events
        </div>

        <h1 className="animate-fade-up-delay-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
          Farm Line Dancing
          <br />
          <span className="bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">
            in Central Jersey
          </span>
        </h1>

        <p className="animate-fade-up-delay-2 mt-5 sm:mt-6 text-base sm:text-lg text-stone-300 max-w-xl mx-auto leading-relaxed">
          Real line dancing inside the barn at 656 River Rd in Hillsborough, NJ
          with live instruction, food trucks, local wine, and authentic country
          vibes. Check our events below for the next dance night.
        </p>

        <div className="animate-fade-up-delay-3 mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <a
            href="#schedule"
            className="rounded-full bg-amber-500 px-7 py-3.5 sm:px-8 sm:py-4 text-stone-900 font-bold text-base sm:text-lg hover:bg-amber-400 transition-all active:scale-95 shadow-lg shadow-amber-500/20"
          >
            View Upcoming Events
          </a>
          <a
            href="#tickets"
            className="rounded-full border-2 border-white/20 px-7 py-3.5 sm:px-8 sm:py-4 text-white font-bold text-base sm:text-lg hover:bg-white/10 transition-all active:scale-95 backdrop-blur-sm"
          >
            Get Tickets
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-400">
        <span className="text-xs tracking-widest uppercase hidden sm:block">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-stone-400/50 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-stone-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
