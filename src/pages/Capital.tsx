import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Search, Wrench, FileText, Handshake, Rocket, Globe } from 'lucide-react'

function Hero() {
  return (
    <section className="bg-charcoal text-white py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-gold font-medium text-sm tracking-widest uppercase mb-6">Capital</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Capital Solutions for{' '}
          <span className="text-gold">Founders Ready to Scale</span>
        </h1>
        <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
          From investment readiness to successful funding — in partnership with MAGNA,
          a global investment network headquartered in Chicago.
        </p>
      </div>
    </section>
  )
}

function WhoItsFor() {
  const criteria = [
    'Validated revenue streams',
    'Clear expansion pathways',
    'Sustainable unit economics',
    'Scalable operational frameworks',
  ]
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-gold-dark font-medium text-sm tracking-widest uppercase mb-3">Who It's For</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Businesses demonstrating real traction
          </h2>
          <p className="text-charcoal/60 leading-relaxed mb-8">
            Capital is not a shortcut — it's an accelerant. We work with businesses that have already
            proven their model and need funding to scale what works.
          </p>
          <ul className="space-y-4">
            {criteria.map(c => (
              <li key={c} className="flex items-center gap-3 text-sm">
                <CheckCircle size={20} className="text-gold-dark shrink-0" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gray-warm rounded-2xl p-10">
          <p className="text-gold-dark font-medium text-sm tracking-widest uppercase mb-3">What We Do</p>
          <ul className="space-y-4">
            {[
              'Investment readiness evaluation',
              'Pitch deck & narrative development',
              'Financial model review & optimization',
              'Investor introductions (HNI, UHNI, Angel, VC)',
              'Post-investment scaling support',
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-sm text-charcoal/70">
                <CheckCircle size={18} className="text-gold-dark shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Process() {
  const steps = [
    { icon: <Search size={24} />, title: 'Assessment', desc: 'Evaluate your current standing, financials, and readiness.' },
    { icon: <Wrench size={24} />, title: 'Gap Closure', desc: 'Fix gaps in financials, governance, and compliance.' },
    { icon: <FileText size={24} />, title: 'Narrative', desc: 'Build your pitch deck, data room, and investor materials.' },
    { icon: <Handshake size={24} />, title: 'Introductions', desc: 'Facilitated connections with the right investors.' },
    { icon: <Rocket size={24} />, title: 'Post-Investment', desc: 'Scaling support and strategic guidance after funding.' },
  ]
  return (
    <section className="bg-gray-warm py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-gold-dark font-medium text-sm tracking-widest uppercase mb-3">Our Process</p>
          <h2 className="text-3xl md:text-4xl font-bold">From Readiness to Funding</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white border border-gold/30 text-gold-deep mb-4">
                {s.icon}
              </div>
              <p className="font-heading text-sm text-gold-dark font-semibold mb-1">Step {i + 1}</p>
              <h3 className="font-heading text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-charcoal/60 text-xs leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Magna() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <div className="bg-charcoal rounded-3xl p-10 md:p-16 text-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Globe size={28} className="text-gold" />
              <p className="text-gold font-medium text-sm tracking-widest uppercase">Strategic Partner</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">MAGNA</h2>
            <p className="text-white/60 leading-relaxed mb-6">
              A Chicago-based global investment network providing structured frameworks,
              cross-border mentor access, and global investment connections.
            </p>
            <blockquote className="border-l-2 border-gold pl-5">
              <p className="font-heading text-lg italic text-white/80">
                "Capital is not just money. It is guidance, network and direction."
              </p>
              <cite className="text-gold-dark text-sm mt-2 block not-italic">
                — Shailendra Tipparaju, Founder
              </cite>
            </blockquote>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Global Investment Connections', desc: 'Access to HNI, UHNI, angel, and VC networks worldwide' },
              { label: 'Structured Frameworks', desc: 'Proven methodology for investment readiness and evaluation' },
              { label: 'Cross-Border Mentors', desc: 'Industry leaders who have scaled across markets' },
            ].map(item => (
              <div key={item.label} className="bg-white/5 border border-white/10 rounded-xl p-5">
                <h4 className="text-sm font-semibold mb-1">{item.label}</h4>
                <p className="text-white/50 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="bg-gradient-to-r from-gold-deep to-gold-dark py-20 text-center">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Is your business investment-ready?</h2>
        <p className="text-white/80 mb-8">
          Request a free assessment. We'll evaluate where you stand and what needs to happen before you raise.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-white text-charcoal font-semibold px-8 py-3.5 rounded-lg hover:bg-gold-light transition-colors text-sm"
        >
          Request an Assessment <ArrowRight size={18} />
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
          <Link to="/coaching" className="text-gold-dark font-medium text-sm hover:text-gold-deep transition-colors">Coaching</Link>
        </div>
      </div>
    </section>
  )
}

export default function Capital() {
  return (
    <>
      <Hero />
      <WhoItsFor />
      <Process />
      <Magna />
      <CTA />
      <ExploreMore />
    </>
  )
}
