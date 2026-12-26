import { Link } from 'react-router-dom';
import AnimatedFooter from '../components/ui/animated-footer';
import ShinyText from '../components/ShinyText';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatedFooter
      headingLines={['GROWTIVAI']}
      leftImage="/animated-footer/hand-left.webp"
      rightImage="/animated-footer/hand-right.webp"
      background="#07240f"
      textColor="#ffffff"
      charColor="#1a6332"
      hoverColor="#22c55e"
      hoverCharColor="#ffffff"
      parallaxStrength={25}
      columns={75}
      className="min-h-[460px] sm:min-h-[640px] md:min-h-[720px] w-full border-t border-white/10 flex flex-col justify-between relative"
    >
      <div className="max-w-7xl mx-auto w-full pt-8 sm:pt-14 px-4 sm:px-8 md:px-14">
        {/* Top Header / Links Area */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 sm:gap-8 pb-6 sm:pb-10 border-b border-white/10">
          {/* Brand info */}
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2.5 mb-2.5 inline-block">
              <img
                src="/logo-mark-white.png"
                alt="GrowtivAI"
                width={36}
                height={29}
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]"
              />
              <span className="font-heading font-bold text-xl sm:text-2xl uppercase tracking-wider text-white">
                GrowtivAI
              </span>
            </Link>
            <p className="font-body text-white/70 text-xs sm:text-sm leading-relaxed mb-3">
              AI Growth &amp; Automation Partner for Indian businesses. Websites, software and AI that catch enquiries and save time.
            </p>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <ShinyText text="Available for New Projects" speed={3.5} className="font-mono text-emerald-300 tracking-widest" />
            </div>
          </div>

          {/* Quick Navigation & Connect */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-8 md:gap-12 w-full md:w-auto">
            <div>
              <p className="font-heading font-semibold text-xs uppercase tracking-widest text-white/70 mb-3">
                Navigation
              </p>
              <ul className="space-y-2 text-xs sm:text-sm font-body">
                <li>
                  <Link to="/" className="text-white/75 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="text-white/75 hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="text-white/75 hover:text-white transition-colors">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-white/75 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-white/75 hover:text-white transition-colors">
                    Contact &amp; Book Call
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-heading font-semibold text-xs uppercase tracking-widest text-white/70 mb-3">
                Core Solutions
              </p>
              <ul className="space-y-2 text-xs sm:text-sm font-body text-white/75">
                <li>
                  <Link to="/services#custom-website-software" className="hover:text-white transition-colors">
                    Custom Websites &amp; Portals
                  </Link>
                </li>
                <li>
                  <Link to="/services#custom-website-software" className="hover:text-white transition-colors">
                    Custom Business Software
                  </Link>
                </li>
                <li>
                  <Link to="/services#ai-systems" className="hover:text-white transition-colors">
                    AI Voice Agents
                  </Link>
                </li>
                <li>
                  <Link to="/services#ai-systems" className="hover:text-white transition-colors">
                    AI WhatsApp Agents
                  </Link>
                </li>
                <li>
                  <Link to="/services#ai-systems" className="hover:text-white transition-colors">
                    Custom AI Automations
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-heading font-semibold text-xs uppercase tracking-widest text-white/70 mb-3">
                Direct Contact
              </p>
              <ul className="space-y-2 text-xs sm:text-sm font-body">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/75 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>WhatsApp Desk</span>
                    <span className="text-[10px] text-emerald-400">• {SITE_CONFIG.supportHours}</span>
                  </a>
                </li>
                {SITE_CONFIG.socials.instagram && (
                  <li>
                    <a
                      href={SITE_CONFIG.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/75 hover:text-white transition-colors"
                    >
                      Instagram
                    </a>
                  </li>
                )}
                {SITE_CONFIG.socials.linkedin && (
                  <li>
                    <a
                      href={SITE_CONFIG.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/75 hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                  </li>
                )}
                {SITE_CONFIG.socials.twitter && (
                  <li>
                    <a
                      href={SITE_CONFIG.socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/75 hover:text-white transition-colors"
                    >
                      X / Twitter
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Sub-bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs font-body text-white/70">
          <p>© {new Date().getFullYear()} GrowtivAI. All rights reserved. Based in India.</p>
          <div className="flex items-center gap-6">
            <span className="hidden md:inline">Hover across the ASCII hands below</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-white/80 hover:text-white flex items-center gap-1 uppercase tracking-wider font-semibold transition-colors"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </AnimatedFooter>
  );
}
