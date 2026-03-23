export default function WhyDifferent() {
  return (
    <section className="py-16 sm:py-24 bg-stone-950 text-white">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-amber-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Why Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Real Line Dancing.
            <br />Real Barn Energy.
          </h2>
          <p className="mt-5 text-stone-400 leading-relaxed">
            This is not just music playing in the background. FarmLineDancing is
            centered around real dancing with scheduled instruction and
            choreographed sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {[
            {
              title: "Scheduled Instruction",
              desc: "Every session starts with real teaching from a line dance instructor.",
            },
            {
              title: "Choreographed Sessions",
              desc: "Learn and perform choreographed dances together as a group.",
            },
            {
              title: "Adults-Only Evenings",
              desc: "Every evening is reserved for adults to enjoy the full barn experience.",
            },
            {
              title: "Family-Friendly Weekends",
              desc: "Saturday and Sunday afternoons are open to everyone.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-white/5 border border-white/10 p-5 sm:p-6 hover:bg-white/10 transition-colors duration-300"
            >
              <h3 className="font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-stone-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
