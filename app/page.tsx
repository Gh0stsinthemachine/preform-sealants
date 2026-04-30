import Link from "next/link";

const differentiators = [
  {
    number: "01",
    title: "State-of-the-Art Equipment",
    body:
      "We run the most advanced fabrication and converting machinery in the industry. In-house die-making, high-speed automated presses, and custom-engineered tooling give us precision tolerances no competitor can match.",
  },
  {
    number: "02",
    title: "Industry's Best Pricing",
    body:
      "Operational efficiency translates directly to your bottom line. Our equipment investments aren't just about quality — they're about throughput. We pass those savings to you, every time.",
  },
  {
    number: "03",
    title: "Uncompromising Quality",
    body:
      "From super-soft foams to solid metals, every component we produce is built to spec and inspected before it ships. Quality isn't a feature here — it's the baseline.",
  },
];

const capabilities = [
  "Die Cutting",
  "Window Components",
  "Laminating",
  "Slitting",
  "Molded Parts",
  "Butyl Tapes",
  "Extruded Parts",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-[90vh] flex flex-col justify-center px-6 py-24"
        style={{ backgroundColor: "#1c2426" }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#E8DCC8 1px, transparent 1px), linear-gradient(90deg, #E8DCC8 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="max-w-4xl">
            <p
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-6"
              style={{ color: "#C65455" }}
            >
              Custom Fabrication &amp; Converting — Est. 1972
            </p>
            <h1
              className="text-5xl md:text-7xl font-bold leading-[1.05] mb-8"
              style={{ color: "#E8DCC8" }}
            >
              Precision Built.
              <br />
              <span style={{ color: "#C65455" }}>Price Proven.</span>
            </h1>
            <p
              className="text-lg md:text-xl leading-relaxed max-w-2xl mb-10"
              style={{ color: "#c8bca6" }}
            >
              Preform Sealants engineers fabricated components with the equipment,
              expertise, and price discipline to outperform any competitor in North
              America.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-block px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#C65455", color: "#E8DCC8" }}
              >
                Request a Quote
              </Link>
              <Link
                href="/capabilities"
                className="inline-block px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-colors hover:border-cream"
                style={{ border: "1px solid #3F4A4E", color: "#c8bca6" }}
              >
                View Capabilities
              </Link>
            </div>
          </div>
        </div>

        <div
          className="relative max-w-7xl mx-auto w-full mt-20 pt-10 grid grid-cols-2 md:grid-cols-4 gap-8"
          style={{ borderTop: "1px solid #2a3336" }}
        >
          {[
            { value: "50+", label: "Years in Operation" },
            { value: "7", label: "Service Capabilities" },
            { value: "100%", label: "In-House Die Making" },
            { value: "US", label: "Based. Ohio-Built." },
          ].map((stat) => (
            <div key={stat.label}>
              <p
                className="text-3xl font-bold tracking-tight mb-1"
                style={{ color: "#E8DCC8" }}
              >
                {stat.value}
              </p>
              <p
                className="text-xs font-medium tracking-widest uppercase"
                style={{ color: "#6b7a80" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Differentiators */}
      <section style={{ backgroundColor: "#141a1c" }} className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "#C65455" }}
          >
            Why Preform
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold mb-16"
            style={{ color: "#E8DCC8" }}
          >
            Three reasons every industrial buyer
            <br className="hidden md:block" /> chooses us over the competition.
          </h2>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-px"
            style={{ backgroundColor: "#2a3336" }}
          >
            {differentiators.map((d) => (
              <div
                key={d.number}
                className="p-10 flex flex-col gap-6"
                style={{ backgroundColor: "#141a1c" }}
              >
                <span className="text-4xl font-bold" style={{ color: "#2a3336" }}>
                  {d.number}
                </span>
                <h3 className="text-xl font-bold" style={{ color: "#E8DCC8" }}>
                  {d.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#c8bca6" }}>
                  {d.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities strip */}
      <section style={{ backgroundColor: "#1c2426" }} className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div>
              <p
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
                style={{ color: "#C65455" }}
              >
                What We Build
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "#E8DCC8" }}
              >
                Seven core capabilities.
                <br />
                One source.
              </h2>
            </div>
            <Link
              href="/capabilities"
              className="shrink-0 inline-block px-6 py-3 text-xs font-semibold tracking-widest uppercase transition-colors"
              style={{ border: "1px solid #3F4A4E", color: "#c8bca6" }}
            >
              Full Capabilities →
            </Link>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px"
            style={{ backgroundColor: "#2a3336" }}
          >
            {capabilities.map((cap) => (
              <div
                key={cap}
                className="px-8 py-7 flex items-center gap-4"
                style={{ backgroundColor: "#1c2426" }}
              >
                <span style={{ color: "#C65455" }}>▸</span>
                <span
                  className="text-sm font-semibold tracking-wide"
                  style={{ color: "#E8DCC8" }}
                >
                  {cap}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ backgroundColor: "#1A4D5C" }} className="py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="text-2xl md:text-3xl font-bold mb-2"
              style={{ color: "#E8DCC8" }}
            >
              Ready to get a quote?
            </h2>
            <p className="text-sm" style={{ color: "#7FD4B8" }}>
              Tell us what you need. We&apos;ll respond within one business day.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-block px-10 py-4 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#C65455", color: "#E8DCC8" }}
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
