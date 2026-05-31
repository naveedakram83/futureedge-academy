import { TrendingUp, Briefcase, Code, Award, Users, Target, ArrowRight, CheckCircle } from 'lucide-react'
import { SectionHeader, Card, Button, Badge } from '@/components/UIComponents'

export const metadata = {
  title: 'Career Outcomes - FutureEdge Academy',
  description: 'Discover the career opportunities and outcomes for our graduates',
}

export default function CareerOutcomes() {
  const careerPaths = [
    {
      title: 'Software Developer',
      description: 'Build applications, write code, and create software solutions for businesses and users.',
      skills: ['Programming', 'Problem Solving', 'Software Design', 'Testing'],
      icon: Code,
      growth: 'High demand'
    },
    {
      title: 'Data Analyst',
      description: 'Analyze data, create insights, and help organizations make data-driven decisions.',
      skills: ['Data Analysis', 'Visualization', 'SQL', 'Statistics'],
      icon: TrendingUp,
      growth: 'Fast growing'
    },
    {
      title: 'AI / ML Engineer',
      description: 'Develop artificial intelligence and machine learning models and applications.',
      skills: ['Machine Learning', 'Python', 'AI Tools', 'Data Science'],
      icon: Target,
      growth: 'Emerging field'
    },
    {
      title: 'Product Manager',
      description: 'Lead product development, strategy, and bring tech products to market.',
      skills: ['Strategy', 'Communication', 'Technical Knowledge', 'Leadership'],
      icon: Briefcase,
      growth: 'High demand'
    },
    {
      title: 'Business Analyst',
      description: 'Bridge technology and business, analyze requirements, and improve processes.',
      skills: ['Analytics', 'Communication', 'Problem Solving', 'Tools'],
      icon: Award,
      growth: 'Stable growth'
    },
    {
      title: 'Digital Entrepreneur',
      description: 'Launch and grow technology-enabled businesses and startups.',
      skills: ['Business Skills', 'Technology', 'Innovation', 'Leadership'],
      icon: Users,
      growth: 'Self-driven'
    },
  ]

  const outcomes = [
    {
      title: 'Career Transition',
      stat: 'Many learners',
      description: 'Successfully transition from non-tech backgrounds into technology roles'
    },
    {
      title: 'Skill Development',
      stat: '100%',
      description: 'Complete hands-on projects and build portfolio-worthy applications'
    },
    {
      title: 'Global Opportunities',
      stat: 'Worldwide',
      description: 'Access to career opportunities across global markets'
    },
    {
      title: 'Continuous Learning',
      stat: 'Ongoing',
      description: 'Stay updated with evolving technology and industry trends'
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Your <span className="gradient-text">Career Journey</span> Starts Here
            </h1>
            <p className="text-xl text-gray-300">
              Explore the diverse career pathways available to FutureEdge Academy graduates
            </p>
          </div>
        </div>
      </section>

      {/* Outcomes Stats */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8">
            {outcomes.map((outcome) => (
              <div key={outcome.title} className="text-center">
                <div className="text-4xl font-bold text-accent-cyan mb-2">{outcome.stat}</div>
                <h3 className="font-semibold text-dark-900 mb-2">{outcome.title}</h3>
                <p className="text-gray-600 text-sm">{outcome.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Paths */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Diverse Opportunities"
            title="Career Pathways"
            light
            centered
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {careerPaths.map((career) => (
              <CareerCard key={career.title} career={career} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills for Success */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="What You'll Gain"
            title="Skills for Career Success"
            light
            centered
          />

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {[
              'Technical proficiency in programming and development',
              'Data analysis and visualization capabilities',
              'AI and digital tool mastery',
              'Problem-solving and critical thinking',
              'Communication and collaboration skills',
              'Portfolio of real-world projects',
              'Industry-relevant certifications',
              'Professional network and mentorship',
              'Interview and career readiness skills',
              'Entrepreneurial and innovation mindset',
            ].map((skill) => (
              <div key={skill} className="flex items-start space-x-3">
                <CheckCircle size={20} className="text-accent-cyan flex-shrink-0 mt-1" />
                <span className="text-gray-700">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Learner Success"
            title="Career Transformation Stories"
            light
            centered
          />

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue mb-4"></div>
              <h3 className="font-semibold text-dark-900 mb-2">[Learner Name - Placeholder]</h3>
              <p className="text-sm text-gray-600 mb-4">Marketing Professional → Data Analyst</p>
              <p className="text-gray-700 italic">
                "Sample placeholder testimonial - The program helped me transition from marketing to a data analyst role at a tech company."
              </p>
            </Card>

            <Card>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue mb-4"></div>
              <h3 className="font-semibold text-dark-900 mb-2">[Student Name - Placeholder]</h3>
              <p className="text-sm text-gray-600 mb-4">College Student → Software Developer</p>
              <p className="text-gray-700 italic">
                "Sample placeholder testimonial - The hands-on projects gave me skills that landed my first developer role."
              </p>
            </Card>

            <Card>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue mb-4"></div>
              <h3 className="font-semibold text-dark-900 mb-2">[Professional Name - Placeholder]</h3>
              <p className="text-sm text-gray-600 mb-4">MBA Student → Product Manager</p>
              <p className="text-gray-700 italic">
                "Sample placeholder testimonial - Combining business knowledge with tech skills opened new opportunities."
              </p>
            </Card>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            Note: Success stories are placeholders and will be replaced with actual learner testimonials
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Transform Your Career?
            </h2>
            <p className="text-xl text-gray-300">
              Join FutureEdge Academy and start your journey toward a rewarding tech career
            </p>
            <Button href="/contact" size="lg">
              Start Your Journey <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

function CareerCard({ career }) {
  const Icon = career.icon

  return (
    <Card hover className="flex flex-col h-full">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-14 h-14 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-lg flex items-center justify-center">
          <Icon size={28} className="text-white" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-dark-900">{career.title}</h3>
          <Badge color="cyan">{career.growth}</Badge>
        </div>
      </div>

      <p className="text-gray-700 mb-4 flex-1">{career.description}</p>

      <div>
        <h4 className="font-semibold text-dark-900 mb-2 text-sm">Key Skills:</h4>
        <div className="flex flex-wrap gap-2">
          {career.skills.map((skill) => (
            <span key={skill} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}
