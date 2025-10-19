'use client'

import { useState, FormEvent } from 'react'
import Image from 'next/image'

interface ReservationForm {
  name: string
  phone: string
  email: string
  date: string
  time: string
  guests: number
  specialRequests: string
}

export default function ReservePage() {
  const [formData, setFormData] = useState<ReservationForm>({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const response = await fetch('/api/reservation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          phone: '',
          email: '',
          date: '',
          time: '',
          guests: 2,
          specialRequests: ''
        })
      } else {
        setSubmitStatus('error')
        setErrorMessage(data.error || 'Failed to submit reservation')
      }
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage('Network error. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) : value
    }))
  }

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0]

  return (
    <main className="min-h-screen pt-19 bg-light-neutral">
      {/* Header */}
      <section className="bg-charcoal-base text-light-neutral py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Reserve Your Table
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            Secure your spot at Bếp Cuốn Đà Nẵng
          </p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-charcoal-base mb-6">
                Reservation Details
              </h2>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">
                  <p className="font-semibold">Reservation Confirmed!</p>
                  <p className="text-sm">We&apos;ll contact you shortly to confirm your booking.</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">
                  <p className="font-semibold">Error</p>
                  <p className="text-sm">{errorMessage}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-charcoal-base mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-charcoal-base/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron-gold"
                    placeholder="Nguyen Van A"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-charcoal-base mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-charcoal-base/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron-gold"
                    placeholder="+84 xxx xxx xxx"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-charcoal-base mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-charcoal-base/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron-gold"
                    placeholder="email@example.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="date" className="block text-sm font-semibold text-charcoal-base mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      min={today}
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-charcoal-base/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron-gold"
                    />
                  </div>

                  <div>
                    <label htmlFor="time" className="block text-sm font-semibold text-charcoal-base mb-2">
                      Time *
                    </label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-charcoal-base/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron-gold"
                    >
                      <option value="">Select time</option>
                      <option value="10:30">10:30 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="11:30">11:30 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="12:30">12:30 PM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="13:30">1:30 PM</option>
                      <option value="17:00">5:00 PM</option>
                      <option value="17:30">5:30 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="18:30">6:30 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="20:30">8:30 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="guests" className="block text-sm font-semibold text-charcoal-base mb-2">
                    Number of Guests *
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    required
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-charcoal-base/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron-gold"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                    <option value="11">11+ Guests (Call required)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="specialRequests" className="block text-sm font-semibold text-charcoal-base mb-2">
                    Special Requests
                  </label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    rows={4}
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-charcoal-base/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-saffron-gold resize-none"
                    placeholder="Dietary restrictions, celebrations, seating preferences..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent-red text-white font-semibold py-4 rounded-lg hover:bg-accent-red/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Confirm Reservation'}
                </button>

                <p className="text-sm text-charcoal-base/60 text-center">
                  By submitting, you agree to receive confirmation via phone or email
                </p>
              </form>
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-xl font-bold text-charcoal-base mb-4">
                  Reservation Information
                </h3>
                <ul className="space-y-3 text-charcoal-base/80">
                  <li className="flex items-start gap-2">
                    <span className="text-saffron-gold mt-1">✓</span>
                    <span>Reservations are confirmed within 2 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saffron-gold mt-1">✓</span>
                    <span>For groups of 11+, please call us directly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saffron-gold mt-1">✓</span>
                    <span>Free cancellation up to 2 hours before</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saffron-gold mt-1">✓</span>
                    <span>Average dining time: 1.5 hours</span>
                  </li>
                </ul>
              </div>

              <div className="bg-charcoal-base text-light-neutral rounded-lg shadow-lg p-8">
                <h3 className="text-xl font-bold mb-4">Contact Us</h3>
                <div className="space-y-3">
                  <p className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-saffron-gold" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span>10:30 AM - 9:00 PM Daily</span>
                  </p>
                </div>
              </div>

              <div className="relative h-64 bg-charcoal-base rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/restaurant-ambiance.jpg"
                  alt="Restaurant atmosphere"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}