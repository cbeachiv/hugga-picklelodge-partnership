import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#3F3F2C] text-[#E3D8C1]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="font-heading text-3xl font-medium text-[#F7F1E1] tracking-wide">
              Huggä
            </span>
            <p className="font-body text-sm leading-relaxed text-[#E3D8C1]/70 max-w-xs">
              A Scandinavian-inspired retreat on 42 acres in the heart of Hocking Hills.
              Designed to help you slow time, reconnect with nature, and find your way back
              to yourself.
            </p>
            <a
              href="https://instagram.com/hugga_inthehills"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-[#B17548] hover:text-[#E3D8C1] transition-colors tracking-wide"
            >
              @hugga_inthehills
            </a>
          </div>

          {/* Cabins */}
          <div className="flex flex-col gap-4">
            <h3 className="font-body text-xs tracking-widest uppercase text-[#E3D8C1]/50">
              The Cabins
            </h3>
            <nav className="flex flex-col gap-3">
              {[
                { href: "/prairie", label: "Prairie Cabin" },
                { href: "/rock", label: "Rock Cabin" },
                { href: "/creek", label: "Creek Cabin" },
                { href: "/pine", label: "Pine Cabin" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm text-[#E3D8C1]/70 hover:text-[#F7F1E1] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <h3 className="font-body text-xs tracking-widest uppercase text-[#E3D8C1]/50">
              Explore
            </h3>
            <nav className="flex flex-col gap-3">
              <Link
                href="/about"
                className="font-body text-sm text-[#E3D8C1]/70 hover:text-[#F7F1E1] transition-colors"
              >
                Our Story
              </Link>
              <a
                href="mailto:hello@huggaretreats.com"
                className="font-body text-sm text-[#E3D8C1]/70 hover:text-[#F7F1E1] transition-colors"
              >
                hello@huggaretreats.com
              </a>
              <p className="font-body text-sm text-[#E3D8C1]/50">
                Hocking Hills, Ohio
              </p>
            </nav>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#F7F1E1]/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="font-body text-xs text-[#E3D8C1]/40">
            © {new Date().getFullYear()} Hugga Retreats. All rights reserved.
          </p>
          <p className="font-body text-xs text-[#E3D8C1]/30 italic">
            Inspiring guests to reconnect with nature, the people who matter, and themselves.
          </p>
        </div>
      </div>
    </footer>
  );
}
