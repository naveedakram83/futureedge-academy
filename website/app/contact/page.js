'use client'

import { Phone, Mail, MapPin, MessageSquare, Send } from 'lucide-react'
import { SectionHeader, Card, Button } from '@/components/UIComponents'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    program: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic will be added here
    console.log('Form submitted:', formData)
    alert('Thank you for your interest! We will contact you soon.')
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-gray-300">
              Ready to start your learning journey? Reach out to us and we'll help you get started
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-dark-900 mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    I am a... *
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                  >
                    <option value="">Select your category</option>
                    <option value="school-student">School Student</option>
                    <option value="college-student">College Student</option>
                    <option value="mba-student">MBA Student</option>
                    <option value="job-seeker">Job Seeker</option>
                    <option value="entrepreneur">Entrepreneur</option>
                    <option value="working-professional">Working Professional</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="program" className="block text-sm font-medium text-gray-700 mb-2">
                    Program of Interest
                  </label>
                  <select
                    id="program"
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                  >
                    <option value="">Select a program</option>
                    <option value="foundation">Foundation Program</option>
                    <option value="ai-digital">AI and Digital Skills</option>
                    <option value="technical">Technical Skills Development</option>
                    <option value="mba-business">MBA & Business Innovation</option>
                    <option value="career-readiness">Career Readiness</option>
                    <option value="project-bootcamp">Industry Project Bootcamp</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:border-transparent"
                    placeholder="Tell us about your goals and how we can help..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-accent-cyan to-accent-blue text-white font-semibold py-4 px-6 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send size={20} />
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-dark-900 mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <Card>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-lg flex items-center justify-center">
                        <Phone size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-dark-900 mb-1">Phone</h3>
                        <a href="tel:+971806027188" className="text-accent-cyan hover:underline">
                          +971 80 60 27188
                        </a>
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent-blue to-accent-purple rounded-lg flex items-center justify-center">
                        <Mail size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-dark-900 mb-1">Email</h3>
                        <a href="mailto:info@futureedgeacademy.com" className="text-accent-cyan hover:underline">
                          info@futureedgeacademy.com
                        </a>
                        <p className="text-sm text-gray-600 mt-1">We'll respond within 24 hours</p>
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent-purple to-accent-teal rounded-lg flex items-center justify-center">
                        <MessageSquare size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-dark-900 mb-1">WhatsApp</h3>
                        <a 
                          href="https://wa.me/971806027188" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-accent-cyan hover:underline"
                        >
                          Chat with us on WhatsApp
                        </a>
                        <p className="text-sm text-gray-600 mt-1">Quick responses during business hours</p>
                      </div>
                    </div>
                  </Card>

                  <Card>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent-teal to-accent-cyan rounded-lg flex items-center justify-center">
                        <MapPin size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-dark-900 mb-1">Location</h3>
                        <p className="text-gray-700">Global Online Programs</p>
                        <p className="text-sm text-gray-600 mt-1">Accessible from anywhere in the world</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Quick Links */}
              <div className="glass-card-light p-6">
                <h3 className="font-semibold text-dark-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button href="/programs" variant="outline" className="w-full">
                    View All Programs
                  </Button>
                  <Button href="/learning-pathway" variant="outline" className="w-full">
                    Explore Learning Pathway
                  </Button>
                  <Button href="https://wa.me/971806027188" variant="outline" className="w-full">
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Have Questions?"
            title="Frequently Asked Questions"
            light
            centered
          />

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: 'How do I enroll in a program?',
                a: 'Fill out the contact form above or call us directly. Our team will guide you through the enrollment process and help you choose the right program.'
              },
              {
                q: 'What are the program fees?',
                a: 'Program fees vary based on the course and format. Contact us for detailed pricing information and available payment plans.'
              },
              {
                q: 'Are the classes live or recorded?',
                a: 'We offer live online classes with expert mentors, along with recorded sessions for review. This flexible format allows you to learn at your own pace while getting real-time support.'
              },
              {
                q: 'Do I need prior experience?',
                a: 'No prior experience is required for foundation-level programs. We have pathways for complete beginners to advanced learners.'
              },
            ].map((faq, i) => (
              <details key={i} className="glass-card-light p-6 cursor-pointer group">
                <summary className="font-semibold text-dark-900 list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-accent-cyan group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-gray-700 mt-3">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
