export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-stone-50">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-amber-600 font-semibold text-sm tracking-widest uppercase mb-3">
            The Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
            A Real Weekend
            <br className="hidden sm:block" /> Line Dancing Experience
          </h2>
          <p className="mt-5 text-base sm:text-lg text-stone-500 leading-relaxed">
            Real line dancing, real instruction, and a real barn atmosphere.
            A weekend destination for beginners, families, and adults looking
            for a great night out.
          </p>
        </div>

        <div className="flex flex-col sm:grid sm:grid-cols-3 gap-5 sm:gap-6">
          {[
            {
              src: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800&q=80&auto=format&fit=crop",
              alt: "Line dance instructor teaching a class",
              title: "Real Instruction",
              desc: "Guided sessions with a teacher at every event.",
            },
            {
              src: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800&q=80&auto=format&fit=crop",
              alt: "Rustic barn interior with warm lighting",
              title: "Real Barn",
              desc: "Dance inside a real barn with authentic country atmosphere.",
            },
            {
              src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80&auto=format&fit=crop",
              alt: "Crowd of people dancing and enjoying live music",
              title: "For Everyone",
              desc: "Family-friendly sessions plus adults-only evening events.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl bg-white border border-stone-200 overflow-hidden hover:border-amber-300 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300"
            >
              <div className="relative h-56 sm:h-44 md:h-52 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-bold text-stone-900 text-lg">{item.title}</h3>
                <p className="mt-2 text-stone-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
