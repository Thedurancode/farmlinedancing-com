export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-950 text-white">
      {/* Main footer */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-12">
        {/* Logo + tagline centered */}
        <div className="flex flex-col items-center mb-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-main.png"
            alt="FarmLineDancing.com"
            className="h-24 sm:h-28 w-auto"
          />
          <p className="mt-4 text-stone-500 text-sm text-center max-w-md">
            Central Jersey&apos;s #1 line dancing destination.
            Real country dancing inside the barn. Check our events for the next dance night.
          </p>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          {/* Location */}
          <div className="text-center sm:text-left">
            <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-4">
              Find Us
            </h4>
            <address className="text-stone-300 text-sm not-italic leading-relaxed">
              656 River Rd
              <br />
              Hillsborough, NJ 08844
            </address>
            <p className="text-stone-500 text-xs mt-3">
              Open 7 Days a Week &mdash; Call Ahead
            </p>
            <p className="text-stone-500 text-xs mt-1">
              Free On-Site Parking
            </p>
          </div>

          {/* Hours */}
          <div className="text-center">
            <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-4">
              Dance Hours
            </h4>
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-stone-300 font-medium">Friday</p>
                <p className="text-stone-500 text-xs">6 PM – 10 PM &bull; Adults Only</p>
              </div>
              <div>
                <p className="text-stone-300 font-medium">Saturday &amp; Sunday</p>
                <p className="text-stone-500 text-xs">2 PM – 6 PM &bull; All Ages</p>
                <p className="text-stone-500 text-xs">6 PM – 10 PM &bull; Adults Only</p>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="text-center sm:text-right">
            <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2 text-sm items-center sm:items-end">
              {[
                { href: "#about", label: "About" },
                { href: "#schedule", label: "Events" },
                { href: "#amenities", label: "At the Farm" },
                { href: "#faq", label: "FAQ" },
                { href: "#tickets", label: "Get Tickets" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-stone-400 hover:text-amber-400 transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-stone-800/50" />

      {/* SEO text band */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8 space-y-3 text-[11px] text-stone-700 leading-relaxed text-center">
        <p>
          FarmLineDancing.com &mdash; Real country line dancing, beginner line dance classes, adults-only
          country nights, family-friendly weekend sessions &amp; barn events in Hillsborough, NJ &bull; Somerset County, New Jersey.
        </p>
        <p>
          Serving line dancers from Hillsborough &bull; Somerville &bull; Bridgewater &bull; Flemington &bull;
          Princeton &bull; Manville &bull; Bound Brook &bull; Raritan &bull; Bernardsville &bull; Branchburg &bull;
          Belle Mead &bull; Neshanic Station &bull; Readington &bull; Whitehouse Station &bull; Bedminster &bull;
          Warren &bull; Watchung &bull; Green Brook &bull; Franklin Township &bull; Piscataway &bull;
          New Brunswick &bull; Edison &bull; Central Jersey &bull; Somerset County &bull;
          Hunterdon County &bull; Middlesex County
        </p>
        <p className="text-stone-600">
          Line dancing near me &bull; Country dancing NJ &bull; Barn dancing Central Jersey &bull;
          Line dance classes NJ &bull; Country night NJ &bull; Things to do Hillsborough NJ &bull;
          Date night Central Jersey &bull; Weekend activities Somerset County
        </p>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800/50">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-600 text-xs">
            &copy; {new Date().getFullYear()} FarmLineDancing.com. All rights reserved.
          </p>
          <p className="text-stone-700 text-xs">
            656 River Rd, Hillsborough NJ 08844
          </p>
        </div>
      </div>
    </footer>
  );
}
