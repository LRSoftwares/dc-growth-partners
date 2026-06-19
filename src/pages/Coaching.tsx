import { Link } from 'react-router-dom'
import { ArrowRight, Monitor, CalendarDays, Crown, CheckCircle, Clock } from 'lucide-react'

function Hero() {
  return (
    <section className="bg-charcoal text-white py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-gold font-medium text-sm tracking-widest uppercase mb-6">Coaching</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          From Knowledge to{' '}
          <span className="text-gold">Implementation</span>
        </h1>
        <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
          A structured growth journey for MSME founders and second-generation entrepreneurs —
          built for execution, not theory.
        </p>
      </div>
    </section>
  )
}

function Programs() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-gray-warm rounded-2xl p-8 border border-gray-100 flex flex-col">
          <div className="text-gold-deep mb-4"><Monitor size={32} /></div>
          <div className="flex items-center gap-2 mb-4">
            <Clock size={14} className="text-charcoal/40" />
            <span className="text-xs text-charcoal/40">4-hour virtual session</span>
          </div>
          <h3 className="font-heading text-xl font-bold mb-2">Weekly Webinar</h3>
          <p className="font-heading text-base italic text-gold-deep mb-4">
            "If Your Business Is Good, Why Are You Not Growing?"
          </p>
          <p className="text-charcoal/60 text-sm leading-relaxed mb-6 flex-1">
            Identify growth obstacles and hidden constraints holding your business back.
            Walk away with clarity, direction, and an action plan.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Clarity', 'Direction', 'Action Plan'].map(t => (
              <span key={t} className="bg-gold-light text-gold-deep text-xs font-medium px-3 py-1 rounded-full">{t}</span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border-2 border-gold/40 shadow-lg flex flex-col relative">
          <div className="absolute -top-3 right-6 bg-gold text-charcoal text-xs font-bold px-3 py-1 rounded-full">
            Most Popular
          </div>
          <div className="text-gold-deep mb-4"><CalendarDays size={32} /></div>
          <div className="flex items-center gap-2 mb-4">
            <Clock size={14} className="text-charcoal/40" />
            <span className="text-xs text-charcoal/40">Bi-monthly 2-day cohort</span>
          </div>
          <h3 className="font-heading text-xl font-bold mb-2">Founder Growth System</h3>
          <p className="text-charcoal/60 text-sm leading-relaxed mb-6 flex-1">
            Intensive implementation program covering Brand, Marketing, Sales, Customer Acquisition, and Systems.
            You leave with frameworks, tools, and implementation plans — not just notes.
          </p>
          <ul className="space-y-2 mb-6">
            {['Brand & positioning clarity', 'Marketing & sales systems', 'Customer acquisition frameworks', 'Implementation plans & tools'].map(item => (
              <li key={item} className="flex items-start gap-2 text-sm text-charcoal/70">
                <CheckCircle size={16} className="text-gold-dark shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-auto inline-flex items-center justify-center gap-2 bg-charcoal text-white font-semibold px-6 py-3 rounded-lg hover:bg-gold-deep transition-colors text-sm"
          >
            Apply Now <ArrowRight size={16} />
          </Link>
        </div>

        <div className="bg-gray-warm rounded-2xl p-8 border border-gray-100 flex flex-col">
          <div className="text-gold-deep mb-4"><Crown size={32} /></div>
          <div className="flex items-center gap-2 mb-4">
            <Clock size={14} className="text-charcoal/40" />
            <span className="text-xs text-charcoal/40">6-month elite program</span>
          </div>
          <h3 className="font-heading text-xl font-bold mb-2">Industry Leader Mastermind</h3>
          <p className="text-charcoal/60 text-sm leading-relaxed mb-6 flex-1">
            For ambitious founders ready for the next level. Monthly mastermind sessions, founder hot seats,
            strategic reviews, and growth planning with a curated peer group.
          </p>
          <ul className="space-y-2">
            {['Monthly mastermind sessions', 'Founder hot seats', 'Strategic reviews', 'Growth planning'].map(item => (
              <li key={item} className="flex items-start gap-2 text-sm text-charcoal/70">
                <CheckCircle size={16} className="text-gold-dark shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section className="bg-charcoal text-white py-16">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="font-heading text-2xl md:text-3xl italic leading-relaxed text-white/80">
          "Every business has potential. Not every business has the{' '}
          <span className="text-gold">systems to scale.</span>"
        </p>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-20 text-center">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Start the Conversation</h2>
        <p className="text-charcoal/60 mb-8">
          Whether you're looking for a single session of clarity or a 6-month transformation — we'll help you find the right fit.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-charcoal text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-gold-deep transition-colors text-sm"
        >
          Start the Conversation <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  )
}

function ExploreMore() {
  return (
    <section className="border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm text-charcoal/40 mb-4">Explore More</p>
        <div className="flex justify-center gap-6">
          <Link to="/consulting" className="text-gold-dark font-medium text-sm hover:text-gold-deep transition-colors">Consulting</Link>
          <Link to="/capital" className="text-gold-dark font-medium text-sm hover:text-gold-deep transition-colors">Capital</Link>
        </div>
      </div>
    </section>
  )
}

export default function Coaching() {
  return (
    <>
      <Hero />
      <Programs />
      <Quote />
      <CTA />
      <ExploreMore />
    </>
  )
}
