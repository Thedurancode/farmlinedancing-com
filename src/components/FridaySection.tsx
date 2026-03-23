export default function FridaySection() {
  return (
    <section id="friday" className="py-16 sm:py-24 bg-stone-950 text-white">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <p className="text-amber-400 font-semibold text-sm tracking-widest uppercase mb-3">
              Friday Events
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Friday Night
              <br />at the Barn
            </h2>
            <p className="mt-5 text-stone-400 leading-relaxed text-base sm:text-lg">
              Start the evening with a guided line dancing session from 6 to 7
              with the teacher, then stay for adults-only barn fun through 10 PM
              with music, dancing, and country atmosphere.
            </p>
            <a
              href="#tickets"
              className="mt-8 inline-flex rounded-full bg-amber-500 px-6 py-3 text-stone-900 font-bold hover:bg-amber-400 transition-all active:scale-95"
            >
              Get Friday Tickets
            </a>
          </div>

          <div className="space-y-3">
            {[
              { time: "6:00 PM", title: "Doors open", desc: "Adults only" },
              { time: "6:00 – 7:00 PM", title: "Line dancing lesson", desc: "With the teacher" },
              { time: "7:00 – 10:00 PM", title: "Open barn night", desc: "Dancing, music, vibes" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-xl bg-white/5 border border-white/10 p-4 sm:p-5 hover:bg-white/10 transition-colors"
              >
                <div className="flex-shrink-0 mt-0.5 h-2.5 w-2.5 rounded-full bg-amber-500" />
                <div className="min-w-0">
                  <p className="text-xs text-amber-400 font-semibold">{item.time}</p>
                  <p className="font-semibold text-white mt-0.5">{item.title}</p>
                  <p className="text-sm text-stone-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
