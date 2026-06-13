import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { siteConfig } from "@/data/site";

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#1A1A1A] bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="text-xl font-bold text-white">
              SP<span className="text-primary">.</span>
            </Link>
            <p className="text-sm text-[#B3B3B3] mt-3 leading-relaxed font-normal">
              {siteConfig.name} — {siteConfig.title} at {siteConfig.institution}.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#B3B3B3] hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/skills"
                  className="text-sm text-[#B3B3B3] hover:text-primary transition-colors"
                >
                  All Skills
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Connect</h4>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/hakimpolibatam123"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/5 border border-white/10 text-white hover:bg-[#84cc16]/15 hover:border-[#84cc16]/50 hover:text-[#84cc16] transition-all duration-200"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/5 border border-white/10 text-white hover:bg-[#84cc16]/15 hover:border-[#84cc16]/50 hover:text-[#84cc16] transition-all duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/hakimmm_18?igsh=bzRwNnQxOGN3NXYx&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/5 border border-white/10 text-white hover:bg-[#84cc16]/15 hover:border-[#84cc16]/50 hover:text-[#84cc16] transition-all duration-200"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/5 border border-white/10 text-white hover:bg-[#84cc16]/15 hover:border-[#84cc16]/50 hover:text-[#84cc16] transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1A1A1A] mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#B3B3B3]">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="text-primary/80">Built with Next.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
