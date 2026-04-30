import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Preform Sealants",
  description:
    "In business since 1972. Preform Sealants was founded to fill a gap in custom fabrication — a company that actually listens, delivers on spec, and prices fairly.",
};

const values = [
  {
    title: "Equipment First",
    body:
      "We invest in machinery before headcount. Better equipment means tighter tolerances, faster throughput, and fewer defects — which means better outcomes for you.",
  },
  {
    title: "Price Discipline",
    body:
      "We're not the cheapest quote you'll ever see. We're the best value — because our pricing is built on efficiency, not corner-cutting. You get what you pay for, and then some.",
  },
  {
    title: "Quality is the Floor",
    body:
      "Every component ships to spec or it doesn't ship. No exceptions. Our in-house quality standards are higher than what most customers require — and that's intentional.",
  },
  {
    title: "Built on Relationships",
    body:
      "We started in 1972 because customers weren't being listened to. That original commitment to attentiveness is still how we operate. You get direct access to people who know the work.",
  },
];

export default function About() {
  return (
    <>
      {/* Header */}
      <section
        className="py-20 px-6"
        style={{ backgroundColor: "#141a1c", borderBottom: "1px solid #2a3336" }}
      >
        <div className="max-w-7xl mx-auto">
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "#C65455" }}
          >
            Our Story
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{ color: "#E8DCC8" }}
          >
            About Preform
          </h1>
          <p
            className="text-lg max-w-2xl leading-relaxed"
            style={{ color: "#c8bca6" }}
          >
            In business since 1972. Built on a simple premise: listen to customers,
            deliver on spec, and don&apos;t charge more than the work is worth.
          </p>
        </div>
      </section>

      {/* Origin story */}
      <section style={{ backgroundColor: "#1c2426" }} className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-8 leading-tight"
              style={{ color: "#E8DCC8" }}
            >
              Founded to fill a gap
              <br />
              the industry ignored.
            </h2>
            <div className="flex flex-col gap-5 text-sm leading-relaxed" style={{ color: "#c8bca6" }}>
              <p>
                Preform Sealants was established in 1972 with one clear motivation: the
                custom fabrication industry wasn&apos;t listening to its customers. Lead times
                were unpredictable, quality was inconsistent, and pricing felt arbitrary.
              </p>
              <p>
                We built this company to be different. From day one, the focus was on
                precision, responsiveness, and fair pricing — not just as business values,
                but as operational discipline built into every process.
              </p>
              <p>
                Over 50 years later, the machinery has changed. The scale has grown. The
                commitment hasn&apos;t.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px" style={{ backgroundColor: "#2a3336" }}>
            {[
              { value: "1972", label: "Year Founded" },
              { value: "50+", label: "Years Operating" },
              { value: "7", label: "Core Capabilities" },
              { value: "Ohio", label: "Twinsburg, USA" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-8 flex flex-col gap-2"
                style={{ backgroundColor: "#1c2426" }}
              >
                <span
                  className="text-3xl font-bold"
                  style={{ color: "#E8DCC8" }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-xs font-medium tracking-widest uppercase"
                  style={{ color: "#6b7a80" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ backgroundColor: "#141a1c" }} className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "#C65455" }}
          >
            How We Operate
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold mb-16"
            style={{ color: "#E8DCC8" }}
          >
            The principles behind every job.
          </h2>

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-px"
            style={{ backgroundColor: "#2a3336" }}
          >
            {values.map((v) => (
              <div
                key={v.title}
                className="p-10 flex flex-col gap-4"
                style={{ backgroundColor: "#141a1c" }}
              >
                <h3
                  className="text-lg font-bold"
                  style={{ color: "#E8DCC8" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#c8bca6" }}>
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section style={{ backgroundColor: "#1c2426" }} className="py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-12">
          <div className="flex-1">
            <p
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
              style={{ color: "#C65455" }}
            >
              Location
            </p>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "#E8DCC8" }}>
              Twinsburg, Ohio
            </h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "#c8bca6" }}>
              8040 Bavaria Road
              <br />
              Twinsburg, Ohio 44087
              <br />
              <br />
              <a
                href="tel:3304052813"
                className="hover:text-cream transition-colors"
                style={{ color: "#7FD4B8" }}
              >
                (330) 405-2813
              </a>
            </p>
            <p className="text-xs" style={{ color: "#6b7a80" }}>
              A division of KES Industries
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#1A4D5C" }} className="py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: "#E8DCC8" }}>
              Let&apos;s work together.
            </h2>
            <p className="text-sm" style={{ color: "#7FD4B8" }}>
              Start with a quote — no obligation.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-block px-10 py-4 text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "#C65455", color: "#E8DCC8" }}
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
