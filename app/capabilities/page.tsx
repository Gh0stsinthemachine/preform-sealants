import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capabilities | Preform Sealants",
  description:
    "Seven fabrication capabilities under one roof — die cutting, laminating, slitting, butyl tapes, extruded parts, molded parts, and window components.",
};

const capabilities = [
  {
    name: "Die Cutting",
    description:
      "High-speed, automated die cutting with in-house tooling. We manufacture our own dies, giving us complete control over tolerances and turnaround. Handles everything from ultra-thin films to dense rubber and foam composites.",
    details: ["High-speed automated presses", "In-house die manufacturing", "Tight tolerance control", "Short and long run production"],
  },
  {
    name: "Window Components",
    description:
      "Precision-fabricated glazing and fenestration components for commercial and industrial applications. Cut, formed, and sealed to spec.",
    details: ["Custom profiles", "Multi-material construction", "Sealed assemblies", "Commercial & industrial grade"],
  },
  {
    name: "Laminating",
    description:
      "Multi-layer material bonding for structural, acoustic, or thermal applications. We work with adhesive-backed films, foams, and composite substrates.",
    details: ["Pressure-sensitive adhesives", "Foam & film composites", "Thermal & acoustic applications", "Roll and sheet format"],
  },
  {
    name: "Slitting",
    description:
      "Precision width conversion from master rolls to finished slit rolls. Consistent edge quality across high-volume runs on a wide material range.",
    details: ["Master roll conversion", "Custom width tolerances", "High-volume throughput", "Consistent edge finish"],
  },
  {
    name: "Molded Parts",
    description:
      "Custom-molded rubber and foam components for sealing, cushioning, and gasketing applications. Engineered to your drawing or sample.",
    details: ["Custom tooling available", "Rubber & foam formulations", "Gasketing & sealing", "Low to high volume"],
  },
  {
    name: "Butyl Tapes",
    description:
      "Factory-direct butyl tape fabrication in custom widths and thicknesses. Consistent tack, excellent adhesion, and long-term performance in harsh environments.",
    details: ["Custom width & thickness", "High tack formulations", "Weather & UV resistant", "Custom liner options"],
  },
  {
    name: "Extruded Parts",
    description:
      "Continuous extrusion of rubber, foam, and thermoplastic profiles. We can replicate or improve on existing extrusions with faster lead times and better pricing.",
    details: ["Custom profiles & cross-sections", "Rubber & foam materials", "Continuous or cut lengths", "Competitive lead times"],
  },
];

export default function Capabilities() {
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
            What We Build
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{ color: "#E8DCC8" }}
          >
            Capabilities
          </h1>
          <p
            className="text-lg max-w-2xl leading-relaxed"
            style={{ color: "#c8bca6" }}
          >
            Seven fabrication and converting capabilities under one roof. From prototype
            to production run, we handle the full scope in-house.
          </p>
        </div>
      </section>

      {/* Capabilities grid */}
      <section style={{ backgroundColor: "#1c2426" }} className="py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-px" style={{ outline: "1px solid #2a3336" }}>
          {capabilities.map((cap, i) => (
            <div
              key={cap.name}
              className="grid grid-cols-1 md:grid-cols-3 gap-px"
              style={{ backgroundColor: "#2a3336" }}
            >
              {/* Name */}
              <div
                className="p-8 md:p-10 flex flex-col justify-between"
                style={{ backgroundColor: "#1c2426" }}
              >
                <div>
                  <span
                    className="text-xs font-semibold tracking-widest uppercase mb-3 block"
                    style={{ color: "#6b7a80" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2
                    className="text-2xl font-bold"
                    style={{ color: "#E8DCC8" }}
                  >
                    {cap.name}
                  </h2>
                </div>
              </div>

              {/* Description */}
              <div
                className="p-8 md:p-10"
                style={{ backgroundColor: "#1c2426" }}
              >
                <p className="text-sm leading-relaxed" style={{ color: "#c8bca6" }}>
                  {cap.description}
                </p>
              </div>

              {/* Details */}
              <div
                className="p-8 md:p-10"
                style={{ backgroundColor: "#1c2426" }}
              >
                <ul className="flex flex-col gap-2">
                  {cap.details.map((d) => (
                    <li key={d} className="flex items-center gap-3 text-sm" style={{ color: "#c8bca6" }}>
                      <span style={{ color: "#C65455" }}>▸</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Materials note */}
      <section style={{ backgroundColor: "#141a1c" }} className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: "#C65455" }}
          >
            Materials
          </p>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#E8DCC8" }}>
            Super-soft foams to solid metals.
          </h2>
          <p className="text-sm leading-relaxed max-w-2xl" style={{ color: "#c8bca6" }}>
            Our engineering staff has worked with the full spectrum of industrial
            materials. If you have a spec, a sample, or just a problem to solve — bring
            it to us. We&apos;ll find the right material and process.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#1A4D5C" }} className="py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: "#E8DCC8" }}>
              Have a spec or a sample?
            </h2>
            <p className="text-sm" style={{ color: "#7FD4B8" }}>
              Send us the details. We&apos;ll quote it fast.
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
