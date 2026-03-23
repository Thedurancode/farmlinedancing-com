export default function CTA() {
  return (
    <section id="tickets" className="relative py-24 sm:py-32 text-white text-center overflow-hidden">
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
      {/* Heavy dark overlay */}
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10 mx-auto max-w-2xl px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight drop-shadow-lg">
          Come Dance With Us
        </h2>
        <p className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed">
          Whether you are coming to learn, dance, or just enjoy the energy of
          the barn — check our <a href="#schedule" className="text-amber-400 underline underline-offset-2 hover:text-amber-300">event schedule</a> for
          the next dance night and grab your tickets.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <a
            href="#tickets"
            className="rounded-full bg-amber-500 px-7 py-3.5 sm:px-8 sm:py-4 text-stone-900 font-bold text-base sm:text-lg hover:bg-amber-400 transition-all active:scale-95 shadow-lg shadow-amber-500/20"
          >
            Buy Tickets
          </a>
          <a
            href="#contact"
            className="rounded-full border-2 border-white/25 px-7 py-3.5 sm:px-8 sm:py-4 text-white font-bold text-base sm:text-lg hover:bg-white/10 transition-all active:scale-95 backdrop-blur-sm"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
