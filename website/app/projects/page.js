import { Rocket, Code, Database, Brain, ShoppingCart, GraduationCap, TrendingUp, MessageSquare, Globe, Shield, ArrowRight } from 'lucide-react'
import { SectionHeader, Card, Button, Badge } from '@/components/UIComponents'

export const metadata = {
  title: 'Projects - FutureEdge Academy',
  description: 'Explore real-world projects built by our learners',
}

export default function Projects() {
  const projects = [
    {
      title: 'AI Resume Builder',
      description: 'Intelligent resume generation tool powered by AI that helps users create professional CVs tailored to job descriptions.',
      tech: ['Python', 'AI/ML', 'Web Development', 'NLP'],
      category: 'AI Application',
      icon: Brain,
      level: 'Advanced'
    },
    {
      title: 'Student Learning Portal',
      description: 'Complete education management platform with course management, assignments, grading, and student progress tracking.',
      tech: ['Full-Stack', 'Database', 'Authentication'],
      category: 'Educational Tech',
      icon: GraduationCap,
      level: 'Intermediate'
    },
    {
      title: 'E-commerce Store',
      description: 'Full-featured online shopping platform with product catalog, shopping cart, payment gateway integration, and order management.',
      tech: ['Web Development', 'Payment APIs', 'Cloud Deployment'],
      category: 'Business Application',
      icon: ShoppingCart,
      level: 'Advanced'
    },
    {
      title: 'Business Intelligence Dashboard',
      description: 'Interactive data visualization dashboard for business metrics, KPIs, and analytics with real-time updates.',
      tech: ['Data Analytics', 'Visualization', 'Python'],
      category: 'Data Science',
      icon: TrendingUp,
      level: 'Intermediate'
    },
    {
      title: 'AI Chatbot',
      description: 'Conversational AI assistant for customer service, information retrieval, and automated responses using NLP.',
      tech: ['AI', 'NLP', 'API Integration'],
      category: 'AI Application',
      icon: MessageSquare,
      level: 'Advanced'
    },
    {
      title: 'Sales Prediction Model',
      description: 'Machine learning system for forecasting sales trends and revenue predictions based on historical data analysis.',
      tech: ['Machine Learning', 'Data Science', 'Python'],
      category: 'Data Science',
      icon: TrendingUp,
      level: 'Advanced'
    },
    {
      title: 'Professional Portfolio Website',
      description: 'Personal brand website showcasing skills, projects, and professional experience with modern design.',
      tech: ['Web Development', 'Responsive Design', 'SEO'],
      category: 'Web Development',
      icon: Globe,
      level: 'Beginner'
    },
    {
      title: 'Digital Marketing Campaign Planner',
      description: 'Campaign management tool for planning, tracking, and analyzing digital marketing initiatives across channels.',
      tech: ['Business Analytics', 'Web Development', 'Data Visualization'],
      category: 'Business Application',
      icon: TrendingUp,
      level: 'Intermediate'
    },
    {
      title: 'Task Automation Tool',
      description: 'Workflow automation application for streamlining repetitive tasks using Python scripts and integrations.',
      tech: ['Python', 'Automation', 'APIs'],
      category: 'Productivity',
      icon: Code,
      level: 'Intermediate'
    },
    {
      title: 'Data Analysis Platform',
      description: 'Comprehensive tool for data cleaning, analysis, and visualization with support for multiple data sources.',
      tech: ['Data Analytics', 'Python', 'Database'],
      category: 'Data Science',
      icon: Database,
      level: 'Intermediate'
    },
    {
      title: 'Cybersecurity Awareness App',
      description: 'Interactive application teaching cybersecurity best practices with quizzes, scenarios, and certification.',
      tech: ['Web Development', 'Education', 'Gamification'],
      category: 'Educational Tech',
      icon: Shield,
      level: 'Beginner'
    },
    {
      title: 'Startup MVP Platform',
      description: 'Minimum viable product for a startup idea - complete with core features, user authentication, and deployment.',
      tech: ['Full-Stack', 'Cloud', 'MVP Development'],
      category: 'Startup Project',
      icon: Rocket,
      level: 'Advanced'
    },
  ]

  const categories = ['All', 'AI Application', 'Data Science', 'Web Development', 'Business Application', 'Educational Tech']

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white pt-32 pb-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Build <span className="gradient-text">Real-World Projects</span>
            </h1>
            <p className="text-xl text-gray-300">
              Learn by creating portfolio-worthy applications that solve actual problems
            </p>
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Project Portfolio"
            title="What You'll Build"
            light
            centered
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Project Process */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="How It Works"
            title="Our Project-Based Approach"
            light
            centered
          />

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: '01',
                title: 'Learn Concepts',
                description: 'Master the fundamentals and tools needed for your project'
              },
              {
                step: '02',
                title: 'Plan & Design',
                description: 'Create project requirements and design architecture'
              },
              {
                step: '03',
                title: 'Build & Deploy',
                description: 'Develop your application and deploy to production'
              },
              {
                step: '04',
                title: 'Review & Showcase',
                description: 'Get feedback and add to your professional portfolio'
              },
            ].map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-semibold text-dark-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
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
              Ready to Build Your Portfolio?
            </h2>
            <p className="text-xl text-gray-300">
              Start creating projects that showcase your skills to employers
            </p>
            <Button href="/contact" size="lg">
              Start Building <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

function ProjectCard({ project }) {
  const Icon = project.icon

  return (
    <Card hover className="flex flex-col h-full">
      <div className="h-48 bg-gradient-to-br from-accent-cyan/10 to-accent-blue/10 rounded-lg mb-4 flex items-center justify-center">
        <Icon size={64} className="text-accent-cyan" />
      </div>
      
      <div className="flex-1 space-y-3">
        <div className="flex items-center justify-between">
          <Badge color="cyan">{project.category}</Badge>
          <span className="text-xs font-medium text-gray-500">{project.level}</span>
        </div>
        
        <h3 className="text-xl font-semibold text-dark-900">{project.title}</h3>
        <p className="text-gray-600 text-sm">{project.description}</p>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}
