import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#141a1c", borderTop: "1px solid #2a3336" }}>
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex flex-col leading-none mb-4">
            <span
              className="text-lg font-bold tracking-widest uppercase"
              style={{ color: "#E8DCC8" }}
            >
              Preform
            </span>
            <span
              className="text-xs font-semibold tracking-[0.25em] uppercase"
              style={{ color: "#C65455" }}
            >
              Sealants
            </span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#c8bca6" }}>
            Custom fabrication and converting since 1972.
            <br />
            Twinsburg, Ohio.
          </p>
        </div>

        <div>
          <h4
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#C65455" }}
          >
            Navigation
          </h4>
          <ul className="flex flex-col gap-2">
            {[
              { href: "/", label: "Home" },
              { href: "/capabilities", label: "Capabilities" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Get a Quote" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm transition-colors hover:text-cream"
                  style={{ color: "#c8bca6" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#C65455" }}
          >
            Contact
          </h4>
          <ul className="flex flex-col gap-2 text-sm" style={{ color: "#c8bca6" }}>
            <li>
              <a href="tel:3304052813" className="hover:text-cream transition-colors">
                (330) 405-2813
              </a>
            </li>
            <li>8040 Bavaria Road</li>
            <li>Twinsburg, Ohio 44087</li>
          </ul>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-xs"
        style={{ borderTop: "1px solid #2a3336", color: "#6b7a80" }}
      >
        <span>© {new Date().getFullYear()} Preform Sealants. All rights reserved.</span>
        <span>A division of KES Industries</span>
      </div>
    </footer>
  );
}
