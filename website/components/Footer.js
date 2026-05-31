import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react'

export default function Footer() {
  const quickLinks = [
    { name: 'Programs', href: '/programs' },
    { name: 'Learning Pathway', href: '/learning-pathway' },
    { name: 'Projects', href: '/projects' },
    { name: 'Career Outcomes', href: '/career-outcomes' },
  ]

  const programs = [
    'Foundation Program',
    'AI & Digital Skills',
    'Technical Skills',
    'MBA & Business Innovation',
    'Career Readiness',
    'Project Bootcamp',
  ]

  return (
    <footer className="bg-dark-900 text-gray-300 border-t border-white/10">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">FE</span>
              </div>
              <div>
                <span className="text-white font-bold text-lg">FutureEdge</span>
                <span className="text-accent-cyan font-semibold text-lg"> Academy</span>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Empowering the next generation with AI, technology, business, and leadership skills.
            </p>
            <div className="pt-4">
              <p className="font-semibold text-white mb-2">Learn. Build. Innovate. Lead.</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-accent-cyan transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/mentors" className="text-gray-400 hover:text-accent-cyan transition-colors">
                  Mentors
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-accent-cyan transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-accent-cyan transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Programs</h3>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program}>
                  <span className="text-gray-400 text-sm">{program}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone size={20} className="text-accent-cyan mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-400">+971 80 602 7188</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={20} className="text-accent-cyan mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-400">admissions@futureedgeacademy.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-accent-cyan mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-400">Online - Global Access</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-3">Follow Us</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-accent-cyan transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-accent-cyan transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-accent-cyan transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-accent-cyan transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2026 FutureEdge Academy. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-sm text-gray-400 hover:text-accent-cyan transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-accent-cyan transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
