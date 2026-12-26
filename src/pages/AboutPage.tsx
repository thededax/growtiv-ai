import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  PhoneCall, 
  Compass, 
  FileCheck, 
  Share2, 
  HeartHandshake, 
  ShieldCheck, 
  Target 
} from 'lucide-react';
import SEO from '../components/SEO';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us — Practical Websites & AI"
        description="Founder-led engineering partner in Bhagalpur serving pan-India. We build clear-scope websites, software, and AI systems with full handover."
        canonicalPath="/about"
      />

      <div className="w-full pt-24 sm:pt-32 md:pt-36 pb-12 sm:pb-24 px-4 sm:px-8 md:px-12 max-w-5xl mx-auto">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-8 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-xs font-mono uppercase tracking-widest mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Founder-Led Engineering Partner</span>
          </div>

          <h1 className="font-heading font-bold uppercase tracking-tight text-white leading-[0.98] sm:leading-[0.95] text-3xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-6">
            Technology Should Make Business Easier.
          </h1>

          <p className="font-body text-white/80 text-sm sm:text-lg md:text-xl leading-relaxed">
            GrowtivAI helps Indian business owners fix daily bottlenecks with custom websites and practical AI systems—without technical headaches, complex jargon, or having to figure out software alone.
          </p>
        </div>

        {/* Mission Statement Callout */}
        <div className="p-5 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-emerald-950/40 border border-emerald-500/30 mb-8 sm:mb-16 shadow-xl relative overflow-hidden">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-300 font-semibold mb-2.5 sm:mb-3">
            <Target className="w-4 h-4 text-emerald-400" />
            <span>Our Core Mission</span>
          </div>
          <blockquote className="font-heading font-bold text-lg sm:text-2xl md:text-4xl uppercase text-white leading-snug sm:leading-tight mb-3 sm:mb-4">
            &ldquo;Fix the problem that costs an Indian business owner the most time or money, with a working system they can see, understand and measure, not a tool they have to figure out alone.&rdquo;
          </blockquote>
          <p className="font-body text-xs sm:text-sm text-white/70">
            Rooted in Bhagalpur, Bihar and serving growing businesses across India.
          </p>
        </div>

        {/* Founder Story & Motivation */}
        <div className="p-5 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-white/[0.03] border border-white/10 mb-8 sm:mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-1.5 sm:mb-2">
            Our Story
          </span>
          <h2 className="font-heading font-bold text-xl sm:text-3xl uppercase text-white mb-4 sm:mb-6">
            Why We Built GrowtivAI
          </h2>

          <div className="space-y-3 sm:space-y-4 font-body text-xs sm:text-base text-white/80 leading-relaxed">
            <p>
              Owners hear about the &ldquo;AI revolution&rdquo;, yet still type course fees and send brochures at night.
            </p>
            <p>
              Ready-made software goes unused when it doesn’t fit. Template websites miss enquiries.
            </p>
            <p>
              We find the problem, build for it, test it and hand it over working.
            </p>
          </div>
        </div>

        {/* How We Work: 5 Steps */}
        <div className="mb-8 sm:mb-16">
          <div className="mb-5 sm:mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-1">
              Our Process
            </span>
            <h2 className="font-heading font-bold text-xl sm:text-3xl uppercase text-white">
              How We Work With You
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {[
              {
                step: '01',
                title: 'Understand Your Problem',
                desc: 'We find where time and enquiries get lost before suggesting tools.',
              },
              {
                step: '02',
                title: 'Recommend a Practical Solution',
                desc: 'Website, WhatsApp AI, software or a mix, based on your budget and goals.',
              },
              {
                step: '03',
                title: 'Agree on Scope and Expectations',
                desc: 'Clear milestones. No promises of overnight sales.',
              },
              {
                step: '04',
                title: 'Build and Test Carefully',
                desc: 'We build, connect official APIs, add safeguards and test.',
              },
              {
                step: '05',
                title: 'Provide Complete Handover & Training',
                desc: 'You own the code. We record walkthroughs and get your team comfortable before sign-off.',
              },
            ].map((s) => (
              <div
                key={s.step}
                className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6"
              >
                <span className="font-heading font-bold text-2xl sm:text-3xl text-emerald-400 shrink-0">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-heading font-bold text-sm sm:text-base uppercase text-white mb-1">
                    {s.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-white/75 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5 Working Principles */}
        <div className="mb-8 sm:mb-16">
          <div className="mb-5 sm:mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-1">
              Our Commitments
            </span>
            <h2 className="font-heading font-bold text-xl sm:text-3xl uppercase text-white">
              5 Working Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {[
              {
                icon: Compass,
                title: 'Practical Value Over Hype',
                desc: 'If a form or spreadsheet solves it better than AI, we build that.',
              },
              {
                icon: ShieldCheck,
                title: 'Clear, Plain-English Communication',
                desc: 'No technical words.',
              },
              {
                icon: FileCheck,
                title: 'Honest Expectations',
                desc: 'Realistic timelines. We never promise guaranteed revenue or a full staff replacement.',
              },
              {
                icon: Share2,
                title: 'Built Around Your Tools',
                desc: 'We work with WhatsApp Business API, Zoho CRM, Google Workspace and Razorpay.',
              },
              {
                icon: HeartHandshake,
                title: 'Support After Delivery',
                desc: 'Documentation, team training and monitoring as agreed.',
              },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between ${
                    idx === 4 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-2.5 sm:mb-3">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-sm sm:text-base uppercase text-white mb-1.5 sm:mb-2">
                      {p.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-white/75 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-5 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#07240f] border border-white/20 text-center shadow-2xl">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl uppercase tracking-tight text-white mb-3">
            Ready to Build a Working System for Your Business?
          </h2>
          <p className="font-body text-white/75 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-6">
            A free 30-minute call with our technical architect.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0B3215] font-heading font-semibold text-xs uppercase tracking-wider hover:bg-neutral-100 transition-all shadow-lg active:scale-95"
            >
              <PhoneCall className="w-4 h-4 text-[#0B3215]" />
              <span>Book a Free Call</span>
            </Link>
            <Link
              to="/work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-heading font-semibold text-xs uppercase tracking-wider transition-all active:scale-95"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </Link>
          </div>
        </div>

      </div>
    </>
  );
}
