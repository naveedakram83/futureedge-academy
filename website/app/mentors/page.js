import { Users, Award, Briefcase, Target, ArrowRight, CheckCircle } from 'lucide-react'
import { SectionHeader, DarkCard, Card, Button } from '@/components/UIComponents'

export const metadata = {
  title: 'Mentors - FutureEdge Academy',
  description: 'Learn from experienced industry professionals and mentors',
}

export default function Mentors() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Learn from <span className="gradient-text">Industry Experts</span>
            </h1>
            <p className="text-xl text-gray-300">
              Get guidance from experienced professionals working in leading technology companies
            </p>
          </div>
        </div>
      </section>

      {/* Mentor Philosophy */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              subtitle="Our Approach"
              title="Mentorship-Driven Learning"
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
                <h3 className="font-semibold text-dark-900 mb-2">Industry Experience</h3>
                <p className="text-gray-600">
                  Learn from professionals actively working in technology companies and startups
                </p>
              </Card>

              <Card className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-full flex items-center justify-center">
                    <Target size={32} className="text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-dark-900 mb-2">Practical Guidance</h3>
                <p className="text-gray-600">
                  Get hands-on feedback on projects and real-world advice for career development
                </p>
              </Card>

              <Card className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-full flex items-center justify-center">
                    <Award size={32} className="text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-dark-900 mb-2">Personalized Support</h3>
                <p className="text-gray-600">
                  Receive individual attention, portfolio reviews, and career direction guidance
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mentor Expertise */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Areas of Expertise"
            title="What Our Mentors Bring"
            light
            centered
          />

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {[
              'Software development and engineering',
              'Data science and analytics',
              'Artificial intelligence and machine learning',
              'Product management and strategy',
              'Cybersecurity and infrastructure',
              'Business analysis and consulting',
              'Entrepreneurship and startups',
              'Digital transformation',
              'Cloud computing and DevOps',
              'Technical leadership and management',
            ].map((expertise) => (
              <div key={expertise} className="flex items-start space-x-3">
                <CheckCircle size={20} className="text-accent-cyan flex-shrink-0 mt-1" />
                <span className="text-gray-700">{expertise}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Profiles */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Meet the Team"
            title="Our Mentor Community"
            light
            centered
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue mx-auto mb-4"></div>
                <h3 className="font-semibold text-dark-900 mb-1">Industry Mentor</h3>
                <p className="text-sm text-gray-600 mb-2">Technology Professional</p>
                <p className="text-xs text-gray-500">Expertise in [Domain]</p>
              </Card>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            Mentor profiles and credentials will be added with actual mentor information
          </p>
        </div>
      </section>

      {/* How Mentorship Works */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Mentorship Process"
            title="How It Works"
            light
            centered
          />

          <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Project Guidance',
                description: 'Get help with planning, building, and troubleshooting your projects'
              },
              {
                step: '02',
                title: 'Code Reviews',
                description: 'Receive detailed feedback on your code quality and best practices'
              },
              {
                step: '03',
                title: 'Portfolio Review',
                description: 'Get advice on showcasing your work professionally to employers'
              },
              {
                step: '04',
                title: 'Career Guidance',
                description: 'Receive direction on career paths, job search, and professional growth'
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-dark-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Learn from the Best?
            </h2>
            <p className="text-xl text-gray-300">
              Join FutureEdge Academy and get personalized mentorship from industry professionals
            </p>
            <Button href="/contact" size="lg">
              Get Started <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
