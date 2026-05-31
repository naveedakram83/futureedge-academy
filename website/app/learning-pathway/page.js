import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react'
import { SectionHeader, DarkCard, Button, Badge } from '@/components/UIComponents'

export const metadata = {
  title: 'Learning Pathway - FutureEdge Academy',
  description: 'A structured four-level learning pathway from foundation to industry projects',
}

export default function LearningPathway() {
  const levels = [
    {
      number: '01',
      title: 'Future Skills Foundation',
      subtitle: 'Build the right mindset for the future',
      duration: '4-6 weeks',
      description: 'Develop essential cognitive skills, critical thinking, and foundational understanding of technology and business.',
      topics: [
        'Technology and business terminology',
        'Critical thinking and problem solving',
        'Communication skills (verbal, written, visual)',
        'Innovation and entrepreneurship mindsets',
        'Learning from technology leaders',
        'AI awareness and emerging trends',
      ],
      outcomes: [
        'Understand technology landscape',
        'Think critically and solve problems',
        'Communicate ideas effectively',
        'Develop innovation mindset',
      ],
      color: 'cyan'
    },
    {
      number: '02',
      title: 'Digital Experience & AI Literacy',
      subtitle: 'Become a confident digital citizen',
      duration: '6-8 weeks',
      description: 'Master digital tools, AI platforms, and develop responsible online presence and cybersecurity awareness.',
      topics: [
        'Digital literacy and online safety',
        'Cybersecurity awareness and best practices',
        'Artificial intelligence fundamentals',
        'AI tools and platforms (ChatGPT, Claude, etc.)',
        'Prompt engineering techniques',
        'Digital productivity tools',
        'Content creation and personal branding',
        'Digital business and entrepreneurship',
      ],
      outcomes: [
        'Use AI tools effectively',
        'Build professional online presence',
        'Understand cybersecurity principles',
        'Create digital content',
      ],
      color: 'blue'
    },
    {
      number: '03',
      title: 'Technical and Business Skills Development',
      subtitle: 'Learn technology through hands-on practice',
      duration: '10-12 weeks',
      description: 'Gain practical programming, data analysis, and web development skills through project-based learning.',
      topics: [
        'Python programming - Beginner to Advanced',
        'Data analysis with Python libraries',
        'Data visualization techniques',
        'Automation and AI applications',
        'Database fundamentals (SQL)',
        'Web development basics (HTML, CSS, JavaScript)',
        'Business analytics',
        'Digital marketing fundamentals',
      ],
      outcomes: [
        'Write Python programs',
        'Analyze and visualize data',
        'Build web applications',
        'Automate tasks with code',
      ],
      color: 'purple'
    },
    {
      number: '04',
      title: 'Industry Project Lab',
      subtitle: 'Build real-world solutions',
      duration: '8-10 weeks',
      description: 'Apply all learned skills to create complete, production-ready projects for your professional portfolio.',
      topics: [
        'E-commerce websites with payment integration',
        'Educational portals and learning platforms',
        'Sales prediction and forecasting systems',
        'Business intelligence dashboards',
        'AI-powered applications (chatbots, recommendation systems)',
        'Cloud-based solutions',
        'Complete full-stack projects',
        'Startup-style capstone projects',
      ],
      outcomes: [
        'Build portfolio-worthy projects',
        'Deploy applications to cloud',
        'Work on real-world problems',
        'Present and defend projects',
      ],
      color: 'teal'
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge color="cyan">
              <Sparkles size={16} className="mr-2" /> Structured Learning Journey
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Four-Level <span className="gradient-text">Learning Pathway</span>
            </h1>
            <p className="text-xl text-gray-300">
              A progressive journey from foundational skills to real-world project creation
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto space-y-16">
            {levels.map((level, index) => (
              <LevelSection key={level.number} level={level} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Journey Summary */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              title="Your Complete Learning Journey"
              subtitle="28-36 weeks to career readiness"
              centered
              light
            />

            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-cyan mb-2">Level 1</div>
                <p className="text-gray-600">Foundation & Mindset</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-blue mb-2">Level 2</div>
                <p className="text-gray-600">Digital & AI Skills</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-purple mb-2">Level 3</div>
                <p className="text-gray-600">Technical Skills</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-teal mb-2">Level 4</div>
                <p className="text-gray-600">Real Projects</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Start Your Learning Journey Today
            </h2>
            <p className="text-xl text-gray-300">
              Begin with Level 1 or choose a level based on your current skills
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

function LevelSection({ level, index }) {
  const colors = {
    cyan: 'bg-accent-cyan',
    blue: 'bg-accent-blue',
    purple: 'bg-accent-purple',
    teal: 'bg-accent-teal',
  }

  return (
    <div className="relative">
      {/* Timeline Line */}
      {index < 3 && (
        <div className="hidden md:block absolute left-8 top-24 w-0.5 h-full bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-purple opacity-30"></div>
      )}

      <div className="flex gap-8">
        {/* Number Badge */}
        <div className="flex-shrink-0">
          <div className={`w-16 h-16 rounded-full ${colors[level.color]} flex items-center justify-center text-white font-bold text-xl`}>
            {level.number}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h2 className="text-2xl md:text-3xl font-bold text-dark-900">{level.title}</h2>
              <Badge color={level.color}>{level.duration}</Badge>
            </div>
            <p className="text-xl text-gray-600 mb-4">{level.subtitle}</p>
            <p className="text-gray-700">{level.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Topics */}
            <div>
              <h3 className="font-semibold text-dark-900 mb-4">What You'll Learn:</h3>
              <div className="space-y-2">
                {level.topics.map((topic) => (
                  <div key={topic} className="flex items-start space-x-2">
                    <CheckCircle size={18} className="text-accent-cyan flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div>
              <h3 className="font-semibold text-dark-900 mb-4">Learning Outcomes:</h3>
              <div className="space-y-2">
                {level.outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start space-x-2">
                    <Sparkles size={18} className="text-accent-purple flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
