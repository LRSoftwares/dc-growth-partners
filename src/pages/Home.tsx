import { Link } from 'react-router-dom'
import { ArrowRight, Target, BookOpen, TrendingUp, Users, Lightbulb, Handshake, BarChart3, Rocket } from 'lucide-react'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal to-gold-deep/20" />
      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36 text-center">
        <p className="text-gold font-medium text-sm tracking-widest uppercase mb-6">
          Consulting &middot; Coaching &middot; Capital
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          We Don't Just Advise.<br />
          <span className="text-gold">We Build With You.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-white/70 text-lg md:text-xl leading-relaxed mb-10">
          We bring clarity, alignment, and capital to founder-led businesses ready to scale.
          Not advice from the sidelines — we build the systems with you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-gold text-charcoal font-semibold px-8 py-3.5 rounded-lg hover:bg-gold-dark transition-colors text-sm"
          >
            Work With Us <ArrowRight size={18} />
          </Link>
          <a
            href="#framework"
            className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-medium px-8 py-3.5 rounded-lg hover:bg-white/5 transition-colors text-sm"
          >
            Explore Our Framework
          </a>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    { value: '40+', label: 'Years Collective Experience' },
    { value: '150+', label: 'Brands Worked With' },
    { value: '3', label: 'Pillars of Growth' },
  ]
  return (
    <section className="bg-gold-light border-y border-gold/30">
      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {stats.map(s => (
          <div key={s.label}>
            <p className="font-heading text-4xl md:text-5xl font-bold text-gold-deep">{s.value}</p>
            <p className="text-sm text-charcoal/60 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Problem() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20 md:py-28 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Most businesses don't fail from lack of effort.
      </h2>
      <p className="text-lg text-charcoal/60 leading-relaxed max-w-2xl mx-auto">
        They fail from lack of clarity. No positioning. No systems. No aligned strategy.
        Growth stays random — and random doesn't scale. DCGP exists to fix that.
      </p>
    </section>
  )
}

function Framework() {
  const pillars = [
    {
      icon: <Target size={32} />,
      title: 'Consulting',
      desc: 'Strategic direction for growth bottlenecks. Fractional CMO services, brand positioning, marketing systems, revenue roadmaps.',
      link: '/consulting',
    },
    {
      icon: <BookOpen size={32} />,
      title: 'Coaching',
      desc: 'Structured learning and accountability. Weekly webinars, 2-day founder workshops, and elite mastermind cohorts.',
      link: '/coaching',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Capital',
      desc: 'Investment readiness and capital connection. HNI/UHNI investments, angel & VC connects, pitch preparation.',
      link: '/capital',
    },
  ]
  return (
    <section id="framework" className="bg-gray-warm py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-gold-dark font-medium text-sm tracking-widest uppercase mb-3">The 3C Growth Framework</p>
          <h2 className="text-3xl md:text-4xl font-bold">From Clarity to Growth to Scale</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map(p => (
            <Link
              key={p.title}
              to={p.link}
              className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-gold/40 hover:shadow-lg transition-all"
            >
              <div className="text-gold-dark mb-5">{p.icon}</div>
              <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-gold-dark transition-colors">{p.title}</h3>
              <p className="text-charcoal/60 text-sm leading-relaxed mb-5">{p.desc}</p>
              <span className="text-gold-dark text-sm font-medium inline-flex items-center gap-1">
                Learn More <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowWeWork() {
  const steps = [
    { num: '01', icon: <Lightbulb size={24} />, title: 'Discovery Call', desc: 'We understand your business, challenges, and goals.' },
    { num: '02', icon: <BarChart3 size={24} />, title: 'Diagnostic', desc: 'We identify what’s blocking your growth.' },
    { num: '03', icon: <Target size={24} />, title: 'Roadmap', desc: 'We build a clear plan with timelines and owners.' },
    { num: '04', icon: <Rocket size={24} />, title: 'Execution', desc: 'We work alongside you to implement — not just advise.' },
  ]
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <div className="text-center mb-16">
        <p className="text-gold-dark font-medium text-sm tracking-widest uppercase mb-3">How We Work</p>
        <h2 className="text-3xl md:text-4xl font-bold">What Happens When You Reach Out</h2>
      </div>
      <div className="grid md:grid-cols-4 gap-8">
        {steps.map(s => (
          <div key={s.num} className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-light text-gold-deep mb-4">
              {s.icon}
            </div>
            <p className="text-gold-dark font-heading text-sm font-semibold mb-1">{s.num}</p>
            <h3 className="font-heading text-xl font-bold mb-2">{s.title}</h3>
            <p className="text-charcoal/60 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Founders() {
  const founders = [
    {
      name: 'Akhila Hari',
      role: 'Chief Growth & Strategy Officer',
      expertise: 'Brand positioning, marketing systems, and fractional CMO services. Akhila has led growth strategies for 100+ brands across B2B and B2C.',
      initials: 'AH',
    },
    {
      name: 'Raghav Venkat',
      role: 'Business Strategist',
      expertise: 'AI adoption, operational systems, and automation. Raghav helps founders build the infrastructure that makes scale possible.',
      initials: 'RV',
    },
    {
      name: 'Thangavel Puhal',
      role: 'Brand Evangelist',
      expertise: 'Scaling, operations, and sustainable growth. Thangavel ensures that growth is built on strong foundations, not shortcuts.',
      initials: 'TP',
    },
  ]
  return (
    <section className="bg-charcoal text-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">The Team</p>
          <h2 className="text-3xl md:text-4xl font-bold">Built by Founders, for Founders</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {founders.map(f => (
            <div key={f.name} className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-gold-deep/30 border-2 border-gold/40 flex items-center justify-center mx-auto mb-5">
                <span className="font-heading text-2xl font-bold text-gold">{f.initials}</span>
              </div>
              <h3 className="font-heading text-xl font-bold mb-1">{f.name}</h3>
              <p className="text-gold-dark text-sm font-medium mb-4">{f.role}</p>
              <p className="text-white/60 text-sm leading-relaxed">{f.expertise}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Vision() {
  const values = [
    { icon: <Handshake size={20} />, text: 'Build with founders, not for them' },
    { icon: <Rocket size={20} />, text: 'Practical execution over theory' },
    { icon: <Target size={20} />, text: 'Long-term thinking' },
    { icon: <Users size={20} />, text: 'Founder-centric approach' },
    { icon: <BarChart3 size={20} />, text: 'Results-driven outcomes' },
  ]
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-gold-dark font-medium text-sm tracking-widest uppercase mb-3">Our Vision</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              To see India become the entrepreneurial capital of the world.
            </h2>
            <p className="text-charcoal/60 leading-relaxed">
              We bridge potential and performance through consulting, coaching, and capital access —
              enabling founders to scale sustainably and build businesses that last.
            </p>
          </div>
          <div>
            <p className="text-gold-dark font-medium text-sm tracking-widest uppercase mb-6">Our Values</p>
            <div className="flex flex-col gap-4">
              {values.map(v => (
                <div key={v.text} className="flex items-center gap-4 bg-gray-warm rounded-xl px-5 py-4">
                  <span className="text-gold-deep">{v.icon}</span>
                  <span className="text-sm font-medium">{v.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="bg-gradient-to-r from-gold-deep to-gold-dark py-20 md:py-24 text-center">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Build Growth?</h2>
        <p className="text-white/80 mb-8">
          If you're a founder serious about scaling, let's talk. No pitch — just a conversation about where you are and where you want to go.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-white text-charcoal font-semibold px-8 py-3.5 rounded-lg hover:bg-gold-light transition-colors text-sm"
        >
          Work With Us <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Problem />
      <Framework />
      <HowWeWork />
      <Founders />
      <Vision />
      <FinalCTA />
    </>
  )
}
