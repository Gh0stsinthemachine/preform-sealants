import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote | Preform Sealants",
  description:
    "Request a quote from Preform Sealants. Custom fabrication and converting — die cutting, laminating, butyl tapes, extruded parts, and more.",
};

export default function Contact() {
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
            Work With Us
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{ color: "#E8DCC8" }}
          >
            Request a Quote
          </h1>
          <p
            className="text-lg max-w-2xl leading-relaxed"
            style={{ color: "#c8bca6" }}
          >
            Tell us what you need. We respond within one business day.
          </p>
        </div>
      </section>

      {/* Form + contact info */}
      <section style={{ backgroundColor: "#1c2426" }} className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Contact info */}
          <div className="flex flex-col gap-8">
            <div>
              <p
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
                style={{ color: "#C65455" }}
              >
                Phone
              </p>
              <a
                href="tel:3304052813"
                className="text-lg font-semibold hover:opacity-80 transition-opacity"
                style={{ color: "#E8DCC8" }}
              >
                (330) 405-2813
              </a>
            </div>
            <div>
              <p
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
                style={{ color: "#C65455" }}
              >
                Address
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "#c8bca6" }}>
                8040 Bavaria Road
                <br />
                Twinsburg, Ohio 44087
              </p>
            </div>
            <div>
              <p
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
                style={{ color: "#C65455" }}
              >
                Hours
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "#c8bca6" }}>
                Monday – Friday
                <br />
                8:00 AM – 5:00 PM EST
              </p>
            </div>
            <div
              className="p-6 mt-auto"
              style={{ backgroundColor: "#141a1c", border: "1px solid #2a3336" }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-2"
                style={{ color: "#7FD4B8" }}
              >
                Response Time
              </p>
              <p className="text-sm" style={{ color: "#c8bca6" }}>
                We respond to all quote requests within one business day. For urgent
                needs, call us directly.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
