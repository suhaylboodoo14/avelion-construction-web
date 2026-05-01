const TRUST_ITEMS = [
  {
    label: "Principal Trader",
    sublabel: "Exporter of record on every transaction",
    icon: (
      <svg className="h-5 w-5 flex-shrink-0 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    label: "15 Product Categories",
    sublabel: "Steel to solar, tiles to timber",
    icon: (
      <svg className="h-5 w-5 flex-shrink-0 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    label: "46 Factory Partners",
    sublabel: "Pre-vetted Chinese manufacturers",
    icon: (
      <svg className="h-5 w-5 flex-shrink-0 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    label: "One Invoice",
    sublabel: "One contract, regardless of categories",
    icon: (
      <svg className="h-5 w-5 flex-shrink-0 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    label: "SGS · Bureau Veritas",
    sublabel: "Pre-shipment inspection on every order",
    icon: (
      <svg className="h-5 w-5 flex-shrink-0 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function TrustStrip() {
  return (
    <section
      className="bg-graphite-900 border-y border-copper/10"
      aria-label="Trust signals"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <ul
          className="grid grid-cols-1 divide-y divide-white/5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-5"
          role="list"
        >
          {TRUST_ITEMS.map((item, i) => (
            <li
              key={item.label}
              className={`flex items-start gap-3 px-0 py-6 sm:px-6 ${
                i === 3 || i === 4 ? "hidden lg:flex" : ""
              }`}
            >
              {item.icon}
              <div>
                <p className="font-body text-sm font-semibold text-white">
                  {item.label}
                </p>
                <p className="mt-0.5 font-body text-xs text-white/60">
                  {item.sublabel}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
