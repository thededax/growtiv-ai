import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  PhoneCall, 
  Globe, 
  Bot, 
  Layers,
  Gauge,
  ExternalLink,
  Cpu,
  Clock,
  Dumbbell
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import SEO from '../components/SEO';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const getCategoryIcon = () => {
    switch (project.category) {
      case 'fitness-wellness':
        return <Dumbbell className="w-3 h-3 text-emerald-400" />;
      case 'salons-wellness':
        return <Sparkles className="w-3 h-3 text-emerald-400" />;
      case 'cafes-dining':
        return <Globe className="w-3 h-3 text-emerald-400" />;
      default:
        return <Bot className="w-3 h-3 text-emerald-400" />;
    }
  };

  return (
    <>
      <SEO
        title={project.seoTitle}
        description={project.seoDescription}
        canonicalPath={`/work/${project.slug}`}
        ogImage={project.images.hero}
      />

      <div className="w-full pt-24 sm:pt-32 md:pt-36 pb-12 sm:pb-24 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto">
        
        {/* Breadcrumb & Back Link */}
        <div className="mb-6 sm:mb-8 flex items-center justify-between gap-4">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Work</span>
          </Link>
          <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono text-white/70 uppercase">
            <span>Project {project.number}</span>
            <span>•</span>
            <span className="text-emerald-300">{project.projectType}</span>
          </div>
        </div>

        {/* Project Header */}
        <div className="max-w-4xl mb-8 sm:mb-12">
          <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-wider">
              {getCategoryIcon()}
              <span>{project.badge}</span>
            </span>
            <span className="text-white/70">•</span>
            <span className="text-xs font-body text-white/70">
              Industry: <strong className="text-white font-medium">{project.industry}</strong>
            </span>
          </div>

          <h1 className="font-heading font-bold uppercase tracking-tight text-white leading-[0.98] sm:leading-[0.95] text-2xl sm:text-4xl md:text-5xl lg:text-6xl mb-3 sm:mb-6">
            {project.title}
          </h1>

          <p className="font-body text-white/85 text-sm sm:text-lg md:text-xl leading-relaxed">
            {project.summary}
          </p>

          {project.demoUrl && (
            <div className="mt-5 sm:mt-6">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#07240f] font-heading font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-xl active:scale-95"
              >
                <span>Live Link</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Hero Visual Banner */}
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 mb-8 sm:mb-14 shadow-2xl bg-black/40">
          <img
            src={project.images.hero}
            alt={project.title}
            width={project.heroDimensions.width}
            height={project.heroDimensions.height}
            className="w-full h-auto max-h-[420px] sm:max-h-[560px] object-cover"
          />
        </div>

        {/* Measurable Impact Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 mb-8 sm:mb-16">
          {project.metrics.map((metric) => (
            <div
              key={metric}
              className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/10 text-center flex flex-col justify-center"
            >
              <Gauge className="w-4 h-4 text-emerald-400 mx-auto mb-1.5 sm:mb-2" />
              <span className="font-heading font-bold text-xs sm:text-base text-white uppercase tracking-tight">
                {metric}
              </span>
            </div>
          ))}
        </div>

        {/* The Problem & The Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 mb-8 sm:mb-16">
          {/* Problem */}
          <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white/[0.03] border border-white/10">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold block mb-1.5 sm:mb-2">
              01 • The Business Bottleneck
            </span>
            <h2 className="font-heading font-bold text-base sm:text-xl uppercase text-white mb-2.5 sm:mb-4">
              Where Time and Inquiries Were Lost
            </h2>
            <p className="font-body text-xs sm:text-base text-white/80 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* Solution */}
          <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-emerald-950/40 border border-emerald-500/20">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-1.5 sm:mb-2">
              02 • The Working Architecture
            </span>
            <h2 className="font-heading font-bold text-base sm:text-xl uppercase text-white mb-2.5 sm:mb-4">
              What We Engineered and Delivered
            </h2>
            <p className="font-body text-xs sm:text-base text-white/80 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Key Features & Deliverables */}
        <div className="p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white/[0.02] border border-white/15 mb-8 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg uppercase text-white mb-3 sm:mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Delivered System Architecture</span>
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 font-body text-xs sm:text-sm text-white/80">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 sm:gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg uppercase text-white mb-3 sm:mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>Core Operational Capabilities</span>
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 font-body text-xs sm:text-sm text-white/80">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 sm:gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Comprehensive System Walkthrough (When provided) */}
        {project.images.walkthrough && project.images.walkthrough.length > 0 && (
          <div className="mb-12 sm:mb-20">
            <div className="max-w-3xl mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>In-Depth Operational Breakdown</span>
              </div>
              <h2 className="font-heading font-bold text-2xl sm:text-4xl uppercase text-white tracking-tight mb-3">
                How This System Operates & Protects Business Revenue
              </h2>
              <p className="font-body text-white/80 text-sm sm:text-base leading-relaxed">
                A detailed look at the core interfaces built to streamline front-desk operations, automate touchless attendance tracking, and save the business owner hours of daily manual effort.
              </p>
            </div>

            <div className="space-y-10 sm:space-y-16">
              {project.images.walkthrough.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl sm:rounded-3xl bg-[#0B3215]/50 border border-white/15 overflow-hidden shadow-2xl hover:border-emerald-500/40 transition-all duration-300"
                >
                  {/* Card Header Bar */}
                  <div className="px-5 sm:px-8 py-3.5 sm:py-4 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs uppercase tracking-wider font-semibold border border-emerald-500/30">
                        {item.stepNumber}
                      </span>
                      <span className="text-white/70">•</span>
                      <span className="text-xs font-mono uppercase tracking-wider text-white/80">
                        {item.badge}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest hidden sm:inline-block">
                      System Module
                    </span>
                  </div>

                  {/* High-Res System Screenshot Frame */}
                  <div className="relative bg-black/70 p-2 sm:p-4 border-b border-white/10">
                    <div className="rounded-xl overflow-hidden border border-white/15 shadow-inner bg-neutral-950">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>

                  {/* Detailed Explanations & Business Impact */}
                  <div className="p-5 sm:p-8 md:p-10 space-y-6">
                    <div>
                      <h3 className="font-heading font-bold text-xl sm:text-2xl md:text-3xl uppercase text-white tracking-tight mb-3">
                        {item.title}
                      </h3>
                      <p className="font-body text-white/85 text-xs sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* 2-Column Insight Box */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-1">
                      {/* How It Works Under The Hood */}
                      <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/10">
                        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-bold mb-2.5">
                          <Cpu className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>How The System Works</span>
                        </div>
                        <p className="font-body text-xs sm:text-sm text-white/80 leading-relaxed">
                          {item.howItWorks}
                        </p>
                      </div>

                      {/* Business Value & Time Saved */}
                      <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-emerald-950/40 border border-emerald-500/25">
                        <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs uppercase tracking-wider font-bold mb-2.5">
                          <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Owner Impact & Time Saved</span>
                        </div>
                        <p className="font-body text-xs sm:text-sm text-white/80 leading-relaxed">
                          {item.businessBenefit}
                        </p>
                      </div>
                    </div>

                    {/* Feature Bullets */}
                    {item.keyFeatures && item.keyFeatures.length > 0 && (
                      <div className="pt-2">
                        <h4 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-white/70 font-semibold mb-3">
                          Key Operational Capabilities
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {item.keyFeatures.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-white/75">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery Preview Images (for projects without walkthrough) */}
        {!project.images.walkthrough && project.images.gallery && project.images.gallery.length > 0 && (
          <div className="mb-8 sm:mb-16">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white/70 font-bold mb-3 sm:mb-4">
              Interactive System Previews
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {project.images.gallery.map((imgUrl, idx) => (
                <div key={idx} className="rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                  <img
                    src={imgUrl}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    width={project.galleryDimensions[idx]?.width}
                    height={project.galleryDimensions[idx]?.height}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Service Connection & CTA */}
        <div className="p-5 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#07240f] border border-white/20 text-center max-w-3xl mx-auto shadow-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-2">
            Related Core Service
          </span>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl uppercase tracking-tight text-white mb-3">
            Interested in a Similar Solution?
          </h3>
          <p className="font-body text-white/75 text-sm sm:text-base leading-relaxed mb-6">
            Learn more about how this system works in our comprehensive{' '}
            <Link
              to={project.relatedServiceAnchor}
              className="text-emerald-300 underline hover:text-white font-medium"
            >
              Services Guide
            </Link>
            , or book a discovery call to review your exact business requirements.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#07240f] font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95"
              >
                <span>Live Link</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0B3215] font-heading font-semibold text-xs uppercase tracking-wider hover:bg-neutral-100 transition-all shadow-lg active:scale-95"
            >
              <PhoneCall className="w-4 h-4 text-[#0B3215]" />
              <span>Discuss a Similar Project</span>
            </Link>
            <Link
              to={project.relatedServiceAnchor}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-heading font-semibold text-xs uppercase tracking-wider transition-all active:scale-95"
            >
              <span>Explore Relevant Service</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </Link>
          </div>
        </div>

      </div>
    </>
  );
}
