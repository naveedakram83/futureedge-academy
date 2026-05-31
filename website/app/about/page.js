import { Target, Users, Lightbulb, Rocket, Globe, Heart, ArrowRight } from 'lucide-react'
import { SectionHeader, Card, Button } from '@/components/UIComponents'

export const metadata = {
  title: 'About - FutureEdge Academy',
  description: 'Learn about our mission to empower the next generation of digital leaders',
}

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Empowering the <span className="gradient-text">Next Generation</span>
            </h1>
            <p className="text-2xl text-gray-300 font-semibold">
              Learn. Build. Innovate. Lead.
            </p>
            <p className="text-xl text-gray-300">
              We're on a mission to help students, professionals, and entrepreneurs become future-ready through AI, technology, business, and leadership skills.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-lg flex items-center justify-center">
                  <Target size={24} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-dark-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To empower individuals at every stage—from school students to working professionals—with the AI, technology, business, and leadership skills needed to thrive in the digital age. We believe in practical, project-based learning that transforms curiosity into capability.
              </p>
            </div>

            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent-purple to-accent-blue rounded-lg flex items-center justify-center">
                  <Lightbulb size={24} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-dark-900">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To become the leading platform for future-ready skills education, bridging the gap between traditional education and industry needs. We envision a world where anyone, anywhere can access high-quality, practical learning that leads to real career outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="What We Stand For"
            title="Our Core Values"
            light
            centered
          />

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-full flex items-center justify-center">
                  <Users size={32} className="text-white" />
                </div>
              </div>
              <h3 className="font-semibold text-dark-900 text-xl mb-2">Learner-Centered</h3>
              <p className="text-gray-600">
                Every decision we make prioritizes the success and growth of our learners
              </p>
            </Card>

            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-blue to-accent-purple rounded-full flex items-center justify-center">
                  <Rocket size={32} className="text-white" />
                </div>
              </div>
              <h3 className="font-semibold text-dark-900 text-xl mb-2">Practical Excellence</h3>
              <p className="text-gray-600">
                We focus on hands-on, project-based learning that creates real-world skills
              </p>
            </Card>

            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-purple to-accent-teal rounded-full flex items-center justify-center">
                  <Heart size={32} className="text-white" />
                </div>
              </div>
              <h3 className="font-semibold text-dark-900 text-xl mb-2">Inclusive Access</h3>
              <p className="text-gray-600">
                Quality education should be accessible to students and professionals globally
              </p>
            </Card>

            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-teal to-accent-cyan rounded-full flex items-center justify-center">
                  <Lightbulb size={32} className="text-white" />
                </div>
              </div>
              <h3 className="font-semibold text-dark-900 text-xl mb-2">Innovation Mindset</h3>
              <p className="text-gray-600">
                We cultivate creative thinking, problem-solving, and entrepreneurial spirit
              </p>
            </Card>

            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-full flex items-center justify-center">
                  <Target size={32} className="text-white" />
                </div>
              </div>
              <h3 className="font-semibold text-dark-900 text-xl mb-2">Results-Driven</h3>
              <p className="text-gray-600">
                We measure success by learner outcomes, career growth, and real achievements
              </p>
            </Card>

            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-blue to-accent-purple rounded-full flex items-center justify-center">
                  <Globe size={32} className="text-white" />
                </div>
              </div>
              <h3 className="font-semibold text-dark-900 text-xl mb-2">Global Perspective</h3>
              <p className="text-gray-600">
                We connect learners worldwide and prepare them for the global marketplace
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="How We Teach"
            title="Our Learning Approach"
            light
            centered
          />

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-accent-cyan/10 rounded-lg flex items-center justify-center">
                <span className="text-accent-cyan font-bold text-xl">1</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">Project-Based Learning</h3>
                <p className="text-gray-700">
                  Learn by building. Every concept is applied through real-world projects that go into your portfolio.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-accent-blue/10 rounded-lg flex items-center justify-center">
                <span className="text-accent-blue font-bold text-xl">2</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">Industry Mentorship</h3>
                <p className="text-gray-700">
                  Get guidance from professionals actively working in technology companies, not just academic instructors.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-accent-purple/10 rounded-lg flex items-center justify-center">
                <span className="text-accent-purple font-bold text-xl">3</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">Progressive Pathway</h3>
                <p className="text-gray-700">
                  Four structured levels that build from foundations to advanced projects, ensuring steady skill growth.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-accent-teal/10 rounded-lg flex items-center justify-center">
                <span className="text-accent-teal font-bold text-xl">4</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">Flexible Online Format</h3>
                <p className="text-gray-700">
                  Learn at your own pace with online access, perfect for students, working professionals, and entrepreneurs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Our Community"
            title="Who We Serve"
            light
            centered
          />

          <div className="max-w-3xl mx-auto text-center text-gray-700 space-y-6">
            <p className="text-lg">
              FutureEdge Academy is designed for <strong>school students (14+), college students, MBA students, job seekers, entrepreneurs, and working professionals</strong> who want to build AI, technology, business, and leadership skills.
            </p>
            <p className="text-lg">
              Whether you're a student looking to get ahead, a professional seeking to upskill, or an entrepreneur building a venture, our programs provide the practical knowledge and hands-on experience you need to succeed.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Join Our Learning Community
            </h2>
            <p className="text-xl text-gray-300">
              Be part of a global community of learners, builders, and future leaders
            </p>
            <Button href="/contact" size="lg">
              Get Started Today <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
