import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <span className="font-heading text-2xl font-bold">
              DC<span className="text-gold">GP</span>
            </span>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              Growth partner for MSME founders and second-generation entrepreneurs.
              Consulting. Coaching. Capital.
            </p>
            <p className="mt-3 text-gold-dark text-sm font-medium italic font-heading text-lg">
              Clarity. Alignment. Capital.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Services</h4>
            <div className="flex flex-col gap-3">
              <Link to="/consulting" className="text-white/60 text-sm hover:text-gold transition-colors">Consulting</Link>
              <Link to="/coaching" className="text-white/60 text-sm hover:text-gold transition-colors">Coaching</Link>
              <Link to="/capital" className="text-white/60 text-sm hover:text-gold transition-colors">Capital</Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Get in Touch</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a href="mailto:hello@dcgrowthpartners.com" className="text-white/60 hover:text-gold transition-colors">
                hello@dcgrowthpartners.com
              </a>
              <Link to="/contact" className="text-white/60 hover:text-gold transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/40 text-xs">
          &copy; {new Date().getFullYear()} DC Growth Partners. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
