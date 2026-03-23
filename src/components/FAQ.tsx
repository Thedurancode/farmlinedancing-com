"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Where can I go line dancing in Central Jersey?",
    a: "FarmLineDancing.com at 656 River Rd, Hillsborough NJ is Central Jersey's top line dancing destination. We host line dancing events inside the barn with live instruction, food trucks, and local wine vendors. Check our event schedule for the next dance night. We're easy to get to from Somerville, Bridgewater, Flemington, Princeton, and all of Somerset County.",
  },
  {
    q: "Do I need experience to go line dancing?",
    a: "Not at all! FarmLineDancing.com is completely beginner-friendly. Every session starts with a guided line dance lesson from our instructor. Whether it's your first time or you're an experienced line dancer, you'll have a great time at the barn.",
  },
  {
    q: "What are the hours for line dancing at the farm?",
    a: "Friday is adults only from 6–10 PM with a line dance lesson from 6–7 PM. Saturday and Sunday are open to everyone from 2–6 PM with line dancing and choreographed dances, then adults-only from 6–10 PM with a line dance class from 6–7 PM.",
  },
  {
    q: "Is FarmLineDancing family friendly?",
    a: "Yes! Saturday and Sunday from 2–6 PM are open to all ages — bring the whole family for line dancing and choreographed group dances. Friday nights and weekend evenings after 6 PM are adults only.",
  },
  {
    q: "Is there food and drinks at FarmLineDancing?",
    a: "Yes! We have local food trucks and local wine vendors on site at our events so you can enjoy great food and drinks while you dance or take a break.",
  },
  {
    q: "Is there parking at the farm?",
    a: "Yes — FarmLineDancing.com has plenty of free on-site parking right at the farm. Just pull up and walk straight to the barn.",
  },
  {
    q: "How do I get to FarmLineDancing from Bridgewater or Somerville?",
    a: "We're located at 656 River Rd in Hillsborough, NJ 08844 — just minutes from Bridgewater, Somerville, Raritan, Manville, and Bound Brook. Easy access from Route 206 and Route 28.",
  },
  {
    q: "What kind of line dancing do you do?",
    a: "We feature real country line dancing with structured instruction, choreographed group dances, and open dancing. Our teacher guides every session with popular line dances that everyone can enjoy, from boot scootin' boogie to the latest country hits.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-stone-50">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <p className="text-amber-600 font-semibold text-sm tracking-widest uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-stone-500">
            Everything you need to know about line dancing at the farm in Central Jersey
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-stone-200 bg-white overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-stone-50 transition-colors"
              >
                <span className="font-semibold text-stone-900 pr-4 text-sm sm:text-base">
                  {faq.q}
                </span>
                <svg
                  className={`h-5 w-5 flex-shrink-0 text-amber-500 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="px-5 pb-5 text-stone-500 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
