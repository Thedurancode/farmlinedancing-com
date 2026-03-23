export default function SaturdaySection() {
  return (
    <section id="saturday" className="py-16 sm:py-24 bg-stone-50">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Timeline - shows first on mobile */}
          <div className="space-y-3 order-2 md:order-1">
            {[
              { time: "2:00 PM", title: "Doors open", desc: "Everyone welcome" },
              { time: "2:00 – 6:00 PM", title: "Line dancing for all", desc: "Choreographed dances" },
              { time: "6:00 – 7:00 PM", title: "Adults-only class", desc: "Line dancing instruction" },
              { time: "7:00 – 10:00 PM", title: "Adults-only dancing", desc: "Evening barn experience" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-xl bg-white border border-stone-200 p-4 sm:p-5 hover:border-amber-300 hover:shadow-md transition-all"
              >
                <div className="flex-shrink-0 mt-0.5 h-2.5 w-2.5 rounded-full bg-amber-500" />
                <div className="min-w-0">
                  <p className="text-xs text-amber-600 font-semibold">{item.time}</p>
                  <p className="font-semibold text-stone-900 mt-0.5">{item.title}</p>
                  <p className="text-sm text-stone-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="order-1 md:order-2">
            <p className="text-amber-600 font-semibold text-sm tracking-widest uppercase mb-3">
              Saturday & Sunday Events
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
              Saturday & Sunday
              <br />at the Farm
            </h2>
            <p className="mt-5 text-stone-500 leading-relaxed text-base sm:text-lg">
              Afternoons are open to everyone from 2 to 6 with line dancing
              and choreographed dances. Evenings shift to adults-only with a
              class from 6 to 7, then open dancing through 10.
            </p>
            <a
              href="#tickets"
              className="mt-8 inline-flex rounded-full bg-amber-500 px-6 py-3 text-stone-900 font-bold hover:bg-amber-400 transition-all active:scale-95"
            >
              Get Weekend Tickets
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
