export default function Schedule() {
  const events = [
    {
      poster: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&q=80&auto=format&fit=crop",
      title: "Country Night Under the Lights",
      date: "Fri, Apr 4",
      time: "6:00 PM – 10:00 PM",
      badge: "Adults Only",
      badgeColor: "bg-red-500/10 text-red-400 border-red-500/20",
      details: [
        "6–7 PM: Line dancing with the teacher",
        "7–10 PM: Open dancing, live DJ, barn vibes",
      ],
      desc: "Guided line dance lesson followed by an adults-only night of country music and dancing in the barn.",
    },
    {
      poster: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80&auto=format&fit=crop",
      title: "Family Barn Dance",
      date: "Sat, Apr 5",
      time: "2:00 PM – 10:00 PM",
      badge: "All Ages",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      details: [
        "2–6 PM: Line dancing & choreographed dances (all ages)",
        "6–7 PM: Adults-only line dancing class",
        "7–10 PM: Adults-only dancing",
      ],
      desc: "Bring the whole family for an afternoon of line dancing, then stick around for the adults-only evening.",
    },
    {
      poster: "https://images.unsplash.com/photo-1501612780327-45045538702b?w=800&q=80&auto=format&fit=crop",
      title: "Sunday Sunset Barn Session",
      date: "Sun, Apr 6",
      time: "2:00 PM – 10:00 PM",
      badge: "All Ages",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      details: [
        "2–6 PM: Line dancing & choreographed dances (all ages)",
        "6–7 PM: Adults-only line dancing class",
        "7–10 PM: Adults-only dancing",
      ],
      desc: "Close out the weekend right. Same great dancing, same great barn energy, golden-hour start.",
    },
  ];

  return (
    <section id="schedule" className="py-16 sm:py-24 bg-stone-950">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-amber-400 font-semibold text-sm tracking-widest uppercase mb-3">
            What&apos;s Coming Up
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Event Schedule
          </h2>
          <p className="mt-4 text-stone-500">
            Upcoming events at the barn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {events.map((event) => (
            <div
              key={event.title}
              className="group rounded-2xl bg-stone-900 border border-stone-800 overflow-hidden hover:border-stone-700 hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300 flex flex-col"
            >
              {/* Square poster */}
              <div className="relative aspect-square overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={event.poster}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />

                {/* Badge overlay */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`inline-flex text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border backdrop-blur-sm ${event.badgeColor}`}
                  >
                    {event.badge}
                  </span>
                </div>

                {/* Date overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-bold text-lg leading-tight drop-shadow-lg">
                    {event.title}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-xs text-stone-400 mb-3">
                  <span className="flex items-center gap-1.5">
                    <svg className="h-3.5 w-3.5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="h-3.5 w-3.5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {event.time}
                  </span>
                </div>

                <p className="text-stone-400 text-sm leading-relaxed mb-4">
                  {event.desc}
                </p>

                <ul className="space-y-2 mb-6 flex-1">
                  {event.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-xs text-stone-500">
                      <span className="mt-1 h-1 w-1 rounded-full bg-amber-500 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>

                <a
                  href="#tickets"
                  className="block w-full text-center rounded-xl bg-amber-500 py-3 text-stone-900 font-bold text-sm hover:bg-amber-400 transition-all active:scale-[0.98]"
                >
                  Get Tickets
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
