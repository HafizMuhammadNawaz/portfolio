import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { profile, services } from '../data/portfolioData'

const INITIAL_FORM = {
  name: '',
  email: '',
  service: '',
  engagement: 'Freelance Project',
  message: '',
}

/**
 * Light-themed Contact page featuring Hafiz Muhammad Nawaz's contact details and inquiry form.
 */
export default function Contact() {
  const [searchParams] = useSearchParams()
  const preselectedService = searchParams.get('service') || services[0]?.title || ''

  const [form, setForm] = useState({
    ...INITIAL_FORM,
    service: preselectedService,
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please share at least 15 characters about your project or role.'
    }
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setSubmitted(true)
    setForm({ ...INITIAL_FORM, service: preselectedService })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  return (
    <div className="bg-white text-black">
      <PageHero
        eyebrow="Contact"
        title="Get in Touch"
        description="Available for freelance AI/ML projects and full-time AI/ML Engineer roles. Reach out directly or send a message below."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Direct Contact Details */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-sky-50/40 p-6 shadow-xs">
            <h2 className="text-xl font-bold text-black">Direct Contact</h2>
            <p className="mt-2 text-sm text-black">
              Connect via email, phone, LinkedIn, or GitHub.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-700" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <p className="text-sm font-semibold text-black">{profile.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-black transition hover:border-blue-300 hover:text-blue-700"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <Phone className="h-5 w-5 text-blue-700" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Phone</p>
                  <p className="text-sm font-semibold text-black">{profile.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <MapPin className="h-5 w-5 text-blue-700" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Location</p>
                  <p className="text-sm font-semibold text-black">{profile.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <Clock className="h-5 w-5 text-blue-700" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Response Time</p>
                  <p className="text-sm font-semibold text-black">{profile.responseTime}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-black transition hover:border-blue-300 hover:text-blue-700"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-black">Send a Message</h2>
            <p className="mt-1 text-sm text-black">
              Share your ML project, AI automation workflow, or team role details below.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                Thanks for reaching out! Your message has been validated in this frontend demo. You
                can also email directly at {profile.email}.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-black">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-black placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-black">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-black placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-black">
                    Focus Area
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-black focus:border-indigo-500 focus:outline-none"
                  >
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="engagement" className="block text-sm font-semibold text-black">
                    Engagement Type
                  </label>
                  <select
                    id="engagement"
                    name="engagement"
                    value={form.engagement}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-black focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="Freelance Project">Freelance Project</option>
                    <option value="Full-Time AI/ML Role">Full-Time AI/ML Role</option>
                    <option value="Part-Time / Contract">Part-Time / Contract</option>
                    <option value="Consultation">Technical Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-black">
                  Project or Role Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your dataset, ML/GenAI goals, n8n workflow, or AI/ML Engineer opportunity..."
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-black placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                />
                {errors.message && <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-700/20 transition hover:bg-blue-800 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
