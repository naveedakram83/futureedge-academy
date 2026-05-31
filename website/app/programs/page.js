import { GraduationCap, Brain, Code, Briefcase, Target, Rocket, CheckCircle, ArrowRight, Clock, Users } from 'lucide-react'
import { SectionHeader, Card, Button } from '@/components/UIComponents'

export const metadata = {
  title: 'Programs - FutureEdge Academy',
  description: 'Explore our comprehensive programs designed for students, professionals, and entrepreneurs',
}

export default function Programs() {
  const programs = [
    {
      title: 'Foundation Program',
      subtitle: 'Future Skills Foundation',
      description: 'Build the essential mindset, critical thinking, and foundational skills needed for the digital age.',
      duration: 'Flexible self-paced',
      audience: ['School Students', 'College Students', 'Beginners'],
      topics: [
        'Technology & Business Terminology',
        'Critical Thinking & Problem Solving',
        'Communication Skills',
        'Innovation & Entrepreneurship',
        'AI Awareness & Emerging Trends',
      ],
      icon: GraduationCap,
      color: 'cyan'
    },
    {
      title: 'AI and Digital Skills Program',
      subtitle: 'Digital Experience & AI Literacy',
      description: 'Master AI tools, digital citizenship, and become confident with modern technology platforms.',
      duration: 'Self-paced modules',
      audience: ['All Levels', 'Professionals', 'MBA Students'],
      topics: [
        'Digital Literacy & Online Safety',
        'Cybersecurity Awareness',
        'Artificial Intelligence Fundamentals',
        'Prompt Engineering & AI Tools',
        'Content Creation & Personal Branding',
        'Digital Business & Entrepreneurship',
      ],
      icon: Brain,
      color: 'blue'
    },
    {
      title: 'Technical Skills Program',
      subtitle: 'Programming & Development',
      description: 'Learn programming, data analysis, and web development through hands-on practical projects.',
      duration: 'Project-based learning',
      audience: ['College Students', 'Job Seekers', 'Career Switchers'],
      topics: [
        'Python Programming',
        'Data Analysis & Visualization',
        'Database Fundamentals',
        'Web Development Basics',
        'Automation & AI Applications',
        'Business Analytics',
      ],
      icon: Code,
      color: 'purple'
    },
    {
      title: 'MBA & Business Innovation Program',
      subtitle: 'Technology for Business Leaders',
      description: 'Combine business acumen with technical understanding for modern leadership roles.',
      duration: 'Executive format',
      audience: ['MBA Students', 'Managers', 'Entrepreneurs'],
      topics: [
        'Business Analytics & Data-Driven Decisions',
        'AI for Business Applications',
        'Digital Transformation',
        'Innovation Management',
        'Tech-enabled Business Models',
        'Leadership in Digital Age',
      ],
      icon: Briefcase,
      color: 'teal'
    },
    {
      title: 'Career Readiness Program',
      subtitle: 'Job Market Preparation',
      description: 'Prepare for the job market with portfolio building, interview skills, and career guidance.',
      duration: 'Intensive focused modules',
      audience: ['Job Seekers', 'Recent Graduates', 'Career Switchers'],
      topics: [
        'Portfolio Development',
        'Resume & LinkedIn Optimization',
        'Interview Preparation',
        'Job Search Strategies',
        'Networking Skills',
        'Professional Communication',
      ],
      icon: Target,
      color: 'cyan'
    },
    {
      title: 'Industry Project Bootcamp',
      subtitle: 'Build Real-World Solutions',
      description: 'Intensive program focused on building complete, deployment-ready portfolio projects.',
      duration: 'Immersive experience',
      audience: ['All Levels', 'Professionals', 'Students'],
      topics: [
        'E-commerce Platforms',
        'Educational Portals',
        'AI-Powered Applications',
        'Business Intelligence Dashboards',
        'Cloud-Based Solutions',
        'Startup-Style Capstone Projects',
      ],
      icon: Rocket,
      color: 'blue'
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Choose Your <span className="gradient-text">Learning Path</span>
            </h1>
            <p className="text-xl text-gray-300">
              Comprehensive programs designed for students, professionals, and entrepreneurs at every stage of their journey
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="space-y-12">
            {programs.map((program, index) => (
              <ProgramCard key={program.title} program={program} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-gray-600">
              Choose a program that aligns with your goals and start building your future
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" size="lg">
                Enroll Now <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button href="/learning-pathway" variant="outline" size="lg" className="text-dark-900 border-dark-900 hover:bg-dark-900">
                View Learning Pathway
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function ProgramCard({ program, index }) {
  const Icon = program.icon
  const isEven = index % 2 === 0

  return (
    <div className={`glass-card-light overflow-hidden ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex flex-col md:flex`}>
      <div className="md:w-1/3 bg-gradient-to-br from-accent-cyan/10 to-accent-blue/10 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-blue mb-4">
            <Icon size={48} className="text-white" />
          </div>
          <h3 className="text-2xl font-bold text-dark-900 mb-2">{program.title}</h3>
          <p className="text-accent-cyan font-medium">{program.subtitle}</p>
        </div>
      </div>
      
      <div className="md:w-2/3 p-8 space-y-6">
        <p className="text-gray-700 text-lg">{program.description}</p>
        
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center space-x-2 text-gray-600">
            <Clock size={20} className="text-accent-cyan" />
            <span className="font-medium">{program.duration}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Users size={20} className="text-accent-cyan" />
            <span className="font-medium">{program.audience.join(', ')}</span>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-dark-900 mb-3">What You'll Learn:</h4>
          <div className="grid md:grid-cols-2 gap-3">
            {program.topics.map((topic) => (
              <div key={topic} className="flex items-start space-x-2">
                <CheckCircle size={18} className="text-accent-cyan flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm">{topic}</span>
              </div>
            ))}
          </div>
        </div>

        <Button href="/contact">
          Get Started <ArrowRight className="ml-2" size={18} />
        </Button>
      </div>
    </div>
  )
}
