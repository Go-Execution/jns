import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Play, ShieldCheck, Wrench } from 'lucide-react';
import {
  COMPANY_INFO,
  FIELD_VIDEOS,
  FLEET_GALLERY,
  FLEET_HIGHLIGHTS,
  FLEET_STANDARDS,
} from '@/data/siteData';
import { PageHero } from '@/components/layout/PageHero';
import {
  ParallaxMedia,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/ScrollPrimitives';
import { WesternStarSchematic } from '@/components/ui/WesternStarSchematic';

export function FleetPage() {
  return (
    <div>
      <PageHero
        eyebrow={`EQUIPMENT · USDOT ${COMPANY_INFO.usdot}`}
        breadcrumb="The Fleet"
        title="Western Star 4700 Fleet"
        description="Standardized around 11 Western Star 4700 tandem dump trucks alongside heavy end-dump tractor rigs out of Columbus, Georgia. Consistent equipment means predictable capacity and reliable jobsite readiness."
        action={
          <div className="flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="btn bg-foreground text-background hover:bg-zinc-800 px-6 py-3.5 text-sm font-bold"
            >
              Book Fleet Capacity <ArrowRight size={16} />
            </Link>
            <Link
              to="/careers"
              className="btn btn-secondary px-6 py-3.5 text-sm font-semibold"
            >
              Apply to Drive
            </Link>
          </div>
        }
      />

      {/* Fleet Key Metrics */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FLEET_HIGHLIGHTS.map((item) => (
              <StaggerItem
                key={item.label}
                className="rounded-3xl bg-secondary/70 border border-border p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted block mb-3">
                    {item.label}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-display font-extrabold text-foreground mb-3">
                    {item.value}
                  </h2>
                </div>
                <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Yard Lineup Feature + Technical Schematic */}
      <section className="py-8 md:py-14 px-6">
        <div className="container mx-auto max-w-7xl space-y-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-7">
              <ParallaxMedia
                className="rounded-3xl h-[340px] md:h-[440px] shadow-xl bg-zinc-900"
                overlay={
                  <span className="absolute bottom-5 left-5 font-mono text-xs px-3.5 py-1.5 rounded-full bg-zinc-950/80 backdrop-blur-md text-white border border-white/25">
                    COLUMBUS, GA · YARD LINEUP
                  </span>
                }
              >
                <img
                  src="/media/jns-fleet-lineup.jpg"
                  alt="JNS Hauling LLC fleet of Western Star 4700 tandem dump trucks lined up in the Columbus yard"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover"
                />
              </ParallaxMedia>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary-hover font-semibold block">
                BUILT FOR SITE WORK &amp; PAVING
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-foreground">
                Why Tandem Standardization Matters
              </h2>
              <p className="text-muted text-base leading-relaxed">
                Operating 11 uniform Western Star 4700 tandem dump trucks—alongside high-capacity end-dump tractor rigs—gives general contractors consistent bed geometry, dependable cycle times, and predictable turnaround across tight site entrances and highway paving zones.
              </p>
              <ul className="space-y-3 text-sm font-medium text-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-primary shrink-0 mt-0.5" />
                  <span>Maneuverable tandem wheelbase for commercial pads and municipal streets</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-primary shrink-0 mt-0.5" />
                  <span>Scale from 1 truck for spot deliveries to multi-unit paving trains</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-primary shrink-0 mt-0.5" />
                  <span>Owned, serviced, and dispatched from our Columbus, GA operations yard</span>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal>
            <WesternStarSchematic />
          </Reveal>
        </div>
      </section>

      {/* Official Fleet & Jobsite Photography Gallery */}
      <section className="py-16 md:py-24 px-6 border-t border-border">
        <div className="container mx-auto max-w-7xl">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary-hover font-semibold block mb-3">
                OFFICIAL FLEET PHOTOGRAPHY
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-foreground">
                On the Scale, Quarry &amp; Jobsite
              </h2>
            </div>
            <p className="text-muted text-sm md:text-base max-w-md font-medium">
              Every unit pictured belongs to the active JNS Hauling LLC fleet operating across Georgia and Alabama.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLEET_GALLERY.map((item) => (
              <StaggerItem
                key={item.id}
                className="rounded-3xl bg-white border border-border overflow-hidden shadow-sm group flex flex-col"
              >
                <div
                  className={
                    item.orientation === 'portrait'
                      ? 'relative h-[340px] sm:h-[360px] overflow-hidden bg-zinc-900'
                      : 'relative h-[250px] sm:h-[260px] overflow-hidden bg-zinc-900'
                  }
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className={
                      item.orientation === 'portrait'
                        ? 'w-full h-full object-cover object-[center_35%] transition-transform duration-700 ease-out group-hover:scale-105'
                        : 'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105'
                    }
                  />
                  <span className="absolute top-4 left-4 font-mono text-[11px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md text-white border border-white/20">
                    {item.unitTag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-display font-bold text-foreground mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{item.caption}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Live Field Operations Video Gallery */}
      <section id="field-videos" className="py-16 md:py-24 px-6 bg-foreground text-background scroll-mt-24">
        <div className="container mx-auto max-w-7xl">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary block mb-3">
                LIVE OPERATIONS FOOTAGE
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white">
                JNS Equipment in Action
              </h2>
            </div>
            <p className="text-zinc-400 text-sm md:text-base max-w-md">
              Real field footage from paving hops, earthmoving haul-offs, and daily regional dispatches.
            </p>
          </Reveal>

          {/* Featured Landscape Paving Clip */}
          <Reveal className="mb-10 rounded-3xl overflow-hidden border border-white/10 bg-zinc-950">
            <div className="grid lg:grid-cols-12 items-center">
              <div className="lg:col-span-8 bg-black">
                <video
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster="/media/jns-poster-paving.jpg"
                  className="w-full aspect-video object-cover"
                  src="/media/jns-hero-paving.mp4"
                />
              </div>
              <div className="lg:col-span-4 p-7 md:p-9 space-y-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                  <Play size={13} fill="currentColor" /> ASPHALT PAVING SUPPORT
                </span>
                <h3 className="text-2xl font-display font-bold text-white">
                  Hot-Mix Paver Hopper Feed
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  JNS tandem dump truck discharging directly into a LeeBoy 8520C paving crew—steady hydraulic tip speed keeping the mat moving continuously.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Three Vertical Field Reels */}
          <StaggerGroup className="grid md:grid-cols-3 gap-6">
            {FIELD_VIDEOS.map((video) => (
              <StaggerItem
                key={video.id}
                className="rounded-3xl bg-white/5 border border-white/10 overflow-hidden flex flex-col"
              >
                <div className="bg-black flex justify-center">
                  <video
                    controls
                    muted
                    playsInline
                    preload="none"
                    poster={video.poster}
                    className="w-full aspect-[9/16] max-h-[520px] object-cover"
                    src={video.src}
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary block mb-1.5">
                    {video.tag}
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mb-1.5">
                    {video.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{video.caption}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Maintenance & Safety Standards */}
      <section className="py-20 md:py-28 px-6 bg-secondary/40 border-b border-border">
        <div className="container mx-auto max-w-7xl">
          <Reveal className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary-hover font-semibold block mb-3">
              OPERATIONAL DISCIPLINE
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-foreground">
              Maintenance &amp; Safety Standards
            </h2>
          </Reveal>

          <StaggerGroup className="grid md:grid-cols-2 gap-6">
            {FLEET_STANDARDS.map((std, i) => (
              <StaggerItem
                key={std.title}
                className="rounded-3xl bg-white border border-border p-8 shadow-sm"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-secondary flex items-center justify-center">
                    {i % 2 === 0 ? (
                      <Wrench size={20} className="text-foreground" />
                    ) : (
                      <ShieldCheck size={20} className="text-primary-hover" />
                    )}
                  </div>
                  <span className="font-mono text-xs text-muted uppercase tracking-widest">
                    STD · 0{i + 1}
                  </span>
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {std.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{std.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <Reveal className="rounded-[2.5rem] bg-foreground text-background p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary block mb-2">
                DISPATCH &amp; RECRUITING
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
                Schedule Trucks or Join the Crew
              </h2>
              <p className="text-zinc-400 text-sm md:text-base">
                Need tandem capacity for an upcoming Georgia or Alabama project, or hold a Class A/B CDL looking for steady regional dump-truck runs?
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/quote"
                className="btn bg-primary text-primary-foreground hover:bg-primary-hover px-6 py-3.5 text-sm font-bold"
              >
                Get a Quote
              </Link>
              <Link
                to="/careers"
                className="btn bg-white/10 text-white border border-white/15 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold"
              >
                Drive for JNS
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
