import { Link } from 'react-router-dom'
import { ArrowRight, Users, Brain, CheckCircle } from 'lucide-react'

function Hero() {
  return (
    <section className="bg-charcoal text-white py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-gold font-medium text-sm tracking-widest uppercase mb-6">Consulting</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Strategic Growth Consulting for{' '}
          <span className="text-gold">Founders Who Build</span>
        </h1>
        <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
          Most consultants tell you what to do. We work alongside you to build it.
          From strategy to systems to execution — we stay through growth.
        </p>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-gray-warm rounded-2xl p-10">
          <div className="text-gold-deep mb-5"><Users size={36} /></div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Fractional CMO Leadership</h2>
          <p className="text-gold-dark text-sm font-medium mb-6">Led by Akhila Hari</p>
          <ul className="space-y-3">
            {[
              'Marketing strategy & brand positioning',
              'Customer acquisition systems',
              'Revenue roadmap design',
              'Sales & marketing alignment',
              'Campaign planning & execution oversight',
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-sm text-charcoal/70">
                <CheckCircle size={18} className="text-gold-dark shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 p-5 bg-white rounded-xl border border-gold/20">
            <p className="text-sm text-charcoal/60 italic font-heading text-base">
              "Full-time CMO capability at a fraction of the cost — with faster execution and zero overhead."
            </p>
          </div>
        </div>

        <div className="bg-gray-warm rounded-2xl p-10">
          <div className="text-gold-deep mb-5"><Brain size={36} /></div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Business Strategy & AI Advisory</h2>
          <p className="text-gold-dark text-sm font-medium mb-6">Led by Raghav Venkat</p>
          <ul className="space-y-3">
            {[
              'AI readiness assessments',
              'Process automation strategy',
              'Operational efficiency audits',
              'Systems design for scale',
              'Technology stack evaluation',
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-sm text-charcoal/70">
                <CheckCircle size={18} className="text-gold-dark shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 p-5 bg-white rounded-xl border border-gold/20">
            <p className="text-sm text-charcoal/60 italic font-heading text-base">
              "AI isn't about hype — it's about finding the 3 processes that save you 30 hours a week."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Differentiator() {
  return (
    <section className="bg-charcoal text-white py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-white/40 text-sm uppercase tracking-wider mb-4">Most Consultants</p>
            <ul className="space-y-3 text-white/50 text-sm">
              <li>Give advice and leave</li>
              <li>No long-term involvement</li>
              <li>Frameworks without execution</li>
              <li>One-size-fits-all playbooks</li>
            </ul>
          </div>
          <div>
            <p className="text-gold text-sm uppercase tracking-wider mb-4">DCGP</p>
            <ul className="space-y-3 text-white/80 text-sm">
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Builds roadmap with you</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Aligns execution across teams</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Stays through growth</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Enables funding when ready</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="bg-gold-light py-14">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div>
          <p className="font-heading text-4xl font-bold text-gold-deep">150+</p>
          <p className="text-sm text-charcoal/60 mt-1">Brands Served</p>
        </div>
        <div>
          <p className="font-heading text-4xl font-bold text-gold-deep">40+</p>
          <p className="text-sm text-charcoal/60 mt-1">Years Collective Experience</p>
        </div>
        <div>
          <p className="font-heading text-4xl font-bold text-gold-deep">2</p>
          <p className="text-sm text-charcoal/60 mt-1">Dedicated Practice Leads</p>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-20 text-center">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to build with us?</h2>
        <p className="text-charcoal/60 mb-8">
          Start with a conversation. No pitch, no pressure — just clarity on where your business stands and where it can go.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-charcoal text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-gold-deep transition-colors text-sm"
        >
          Start a Conversation <ArrowRight size={18} />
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
          <Link to="/coaching" className="text-gold-dark font-medium text-sm hover:text-gold-deep transition-colors">Coaching</Link>
          <Link to="/capital" className="text-gold-dark font-medium text-sm hover:text-gold-deep transition-colors">Capital</Link>
        </div>
      </div>
    </section>
  )
}

export default function Consulting() {
  return (
    <>
      <Hero />
      <Services />
      <Differentiator />
      <Stats />
      <CTA />
      <ExploreMore />
    </>
  )
}
