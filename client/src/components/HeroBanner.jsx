import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function HeroBanner({
  title = 'Refined Essentials',
  subtitle = 'Spring / Summer 2026',
  description = 'Discover elevated menswear crafted for the modern wardrobe.',
  image = 'https://images.unsplash.com/photo-1617137984095-74e4e90a0a6a?w=1920&q=80',
  ctaLabel = 'Shop Collection',
  ctaTo = '/shop',
  secondaryCta,
  align = 'left',
}) {
  const alignClass =
    align === 'center'
      ? 'items-center text-center'
      : 'items-start text-left'

  return (
    <section className="relative h-[75vh] md:h-[90vh] overflow-hidden bg-charcoal">
      <img
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-top opacity-90 scale-105 animate-[scale_20s_ease-out_forwards] motion-safe:transition-transform"
        style={{ animation: 'heroZoom 20s ease-out forwards' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/40 to-transparent" />

      <div
        className={`relative z-10 h-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col justify-end pb-16 md:pb-24 ${alignClass}`}
      >
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/70 mb-4 animate-fade-in">
          {subtitle}
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-snow font-medium leading-[0.95] mb-6 animate-slide-up">
          {title}
        </h1>
        <p className="text-sm md:text-base text-white/70 max-w-md mb-10 animate-fade-in">
          {description}
        </p>
        <div className="flex flex-wrap gap-4 animate-fade-in">
          <Link
            to={ctaTo}
            className="group inline-flex items-center gap-3 bg-snow text-ink px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-white/90 transition-all duration-300"
          >
            {ctaLabel}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          {secondaryCta && (
            <Link
              to={secondaryCta.to}
              className="inline-flex items-center gap-3 border border-white/40 text-snow px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all duration-300"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>

      <style>{`
        @keyframes heroZoom {
          from { transform: scale(1.05); }
          to { transform: scale(1); }
        }
      `}</style>
    </section>
  )
}
