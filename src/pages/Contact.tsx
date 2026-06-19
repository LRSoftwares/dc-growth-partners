import { useState } from 'react'
import { Mail, Clock, Send } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="bg-charcoal text-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-6">Contact</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Let's Build{' '}
            <span className="text-gold">Growth Together.</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Whether you need clarity, capability, or capital — this is where it starts.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-5 gap-16">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <Mail size={20} className="text-gold-dark shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a href="mailto:hello@dcgrowthpartners.com" className="text-sm text-charcoal/60 hover:text-gold-dark transition-colors">
                    hello@dcgrowthpartners.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={20} className="text-gold-dark shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-medium">Response Time</p>
                  <p className="text-sm text-charcoal/60">Within 2 business days</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-warm rounded-2xl p-6 border border-gray-100">
              <p className="font-heading text-lg italic text-charcoal/70 leading-relaxed">
                "We don't sit outside the business and advise. We work alongside founders to build."
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            {submitted ? (
              <div className="bg-gold-light rounded-2xl p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/20 text-gold-deep mb-6">
                  <Send size={28} />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">Message Sent</h3>
                <p className="text-charcoal/60">
                  We'll get back to you within 2 business days. Looking forward to the conversation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-1.5">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark transition-colors"
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1.5">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="revenue" className="block text-sm font-medium mb-1.5">Current Revenue</label>
                    <select
                      id="revenue"
                      name="revenue"
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark transition-colors bg-white"
                    >
                      <option value="">Select range</option>
                      <option value="under-1cr">Under ₹1 Cr</option>
                      <option value="1-5cr">₹1 - 5 Cr</option>
                      <option value="5-25cr">₹5 - 25 Cr</option>
                      <option value="25-100cr">₹25 - 100 Cr</option>
                      <option value="100cr+">₹100 Cr+</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="challenge" className="block text-sm font-medium mb-1.5">Primary Challenge</label>
                    <select
                      id="challenge"
                      name="challenge"
                      required
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark transition-colors bg-white"
                    >
                      <option value="">Select challenge</option>
                      <option value="growth-strategy">Growth Strategy</option>
                      <option value="marketing-brand">Marketing & Brand</option>
                      <option value="systems-ops">Systems & Operations</option>
                      <option value="coaching">Founder Coaching</option>
                      <option value="capital">Capital & Investment</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark transition-colors resize-none"
                    placeholder="Tell us about your business and what you're looking for..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-charcoal text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-gold-deep transition-colors text-sm flex items-center justify-center gap-2"
                >
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
