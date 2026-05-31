import Link from 'next/link'
import { 
  ArrowRight, Sparkles, Users, Target, BookOpen, Code, Briefcase, 
  Rocket, GraduationCap, TrendingUp, Award, CheckCircle, Lightbulb,
  Brain, Database, Globe, Shield, Zap, Star, MessageSquare, ChevronRight
} from 'lucide-react'
import { SectionHeader, Card, DarkCard, Button, Badge, IconBox } from '@/components/UIComponents'

export const metadata = {
  title: 'FutureEdge Academy - Learn. Build. Innovate. Lead.',
  description: 'Future-ready skills for students, professionals, and entrepreneurs. Learn AI, technology, business, leadership, and real-world project skills.',
}

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent-cyan rounded-full filter blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-purple rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent-blue rounded-full filter blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="container-custom section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8 animate-fade-in">
              <Badge color="cyan">🚀 Empowering Future Leaders</Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Future-ready skills for{' '}
                <span className="gradient-text">students, professionals,</span>{' '}
                and entrepreneurs
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Learn AI, technology, business, leadership, and real-world project skills through a structured practical learning pathway.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact" size="lg">
                  Start Your Journey <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button href="/programs" variant="secondary" size="lg">
                  Explore Programs
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-8 pt-8 border-t border-white/10">
                <div>
                  <p className="text-3xl font-bold text-accent-cyan">4</p>
                  <p className="text-sm text-gray-400">Learning Levels</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-accent-cyan">100%</p>
                  <p className="text-sm text-gray-400">Project-Based</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-accent-cyan">Global</p>
                  <p className="text-sm text-gray-400">Online Access</p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="glass-card p-8 space-y-6">
                <div className="flex items-center space-x-4">
                  <IconBox icon={Code} color="cyan" size="lg" />
                  <div>
                    <h3 className="font-semibold text-white">AI & Technology</h3>
                    <p className="text-sm text-gray-300">Master cutting-edge skills</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <IconBox icon={Briefcase} color="blue" size="lg" />
                  <div>
                    <h3 className="font-semibold text-white">Business & Leadership</h3>
                    <p className="text-sm text-gray-300">Build entrepreneurial mindset</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <IconBox icon={Rocket} color="purple" size="lg" />
                  <div>
                    <h3 className="font-semibold text-white">Real-World Projects</h3>
                    <p className="text-sm text-gray-300">Create portfolio-worthy work</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audience Section */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="For Everyone"
            title="Who Is This Program For?"
            centered
            light
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: GraduationCap, title: 'School Students', desc: 'Ages 14+' },
              { icon: BookOpen, title: 'College Students', desc: 'All majors' },
              { icon: Award, title: 'MBA Students', desc: 'Business + Tech' },
              { icon: Target, title: 'Job Seekers', desc: 'Career switch' },
              { icon: Lightbulb, title: 'Entrepreneurs', desc: 'Build ventures' },
              { icon: Briefcase, title: 'Professionals', desc: 'Upskill' },
            ].map((item) => (
              <Card key={item.title} className="text-center">
                <div className="flex justify-center mb-4">
                  <IconBox icon={item.icon} color="cyan" size="lg" />
                </div>
                <h3 className="font-semibold text-dark-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why FutureEdge Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Why Choose Us"
            title="Why FutureEdge Academy?"
            centered
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                title: 'Industry-Relevant Curriculum',
                desc: 'Stay ahead with current, market-aligned content',
                color: 'cyan'
              },
              {
                icon: Brain,
                title: 'AI & Digital Skills',
                desc: 'Master AI tools and digital technologies',
                color: 'blue'
              },
              {
                icon: Briefcase,
                title: 'Business & Entrepreneurship',
                desc: 'Build entrepreneurial thinking and business acumen',
                color: 'purple'
              },
              {
                icon: Rocket,
                title: 'Real-World Projects',
                desc: 'Build portfolio-worthy applications',
                color: 'teal'
              },
              {
                icon: Users,
                title: 'Career Mentorship',
                desc: 'Learn from experienced industry professionals',
                color: 'cyan'
              },
              {
                icon: Award,
                title: 'Portfolio Development',
                desc: 'Showcase your work to employers',
                color: 'blue'
              },
              {
                icon: Globe,
                title: 'Flexible Online Learning',
                desc: 'Study from anywhere at your pace',
                color: 'purple'
              },
              {
                icon: Zap,
                title: 'Global Learning Mindset',
                desc: 'Connect with learners worldwide',
                color: 'teal'
              },
            ].map((feature) => (
              <Card key={feature.title}>
                <IconBox icon={feature.icon} color={feature.color} size="lg" className="mb-4" />
                <h3 className="font-semibold text-dark-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Pathway Section */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Structured Learning"
            title="Four-Level Learning Pathway"
            centered
          />

          <div className="space-y-8">
            {/* Level 1 */}
            <LevelCard
              number="01"
              title="Future Skills Foundation"
              subtitle="Build the right mindset for the future"
              topics={[
                'Technology and business terminology',
                'Critical thinking and problem solving',
                'Communication skills',
                'Innovation and entrepreneurship',
                'AI awareness and emerging trends'
              ]}
              color="cyan"
            />

            {/* Level 2 */}
            <LevelCard
              number="02"
              title="Digital Experience and AI Literacy"
              subtitle="Become a confident digital citizen"
              topics={[
                'Digital literacy and online safety',
                'Cybersecurity awareness',
                'Artificial intelligence fundamentals',
                'Prompt engineering',
                'AI tools and productivity',
                'Content creation and personal branding',
                'Digital business and entrepreneurship'
              ]}
              color="blue"
            />

            {/* Level 3 */}
            <LevelCard
              number="03"
              title="Technical and Business Skills Development"
              subtitle="Learn technology through hands-on practice"
              topics={[
                'Python programming',
                'Data analysis',
                'Data visualization',
                'Automation and AI applications',
                'Database fundamentals',
                'Web development basics',
                'Business analytics',
                'Digital marketing fundamentals'
              ]}
              color="purple"
            />

            {/* Level 4 */}
            <LevelCard
              number="04"
              title="Industry Project Lab"
              subtitle="Build real-world solutions"
              topics={[
                'E-commerce websites',
                'Educational portals',
                'Payment gateway integration',
                'Sales prediction systems',
                'Business intelligence dashboards',
                'AI-powered applications',
                'Cloud-based solutions',
                'Startup-style capstone projects'
              ]}
              color="teal"
            />
          </div>

          <div className="text-center mt-12">
            <Button href="/learning-pathway" size="lg">
              View Complete Pathway <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Skills Gained Section */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Learning Outcomes"
            title="What Learners Will Gain"
            centered
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              'Technical expertise',
              'AI and digital literacy',
              'Problem-solving and critical thinking',
              'Data analysis and visualization',
              'Real-world projects',
              'Creative thinking',
              'Cybersecurity awareness',
              'Entrepreneurial mindset',
              'Communication skills',
              'Career readiness'
            ].map((skill) => (
              <div key={skill} className="flex items-start space-x-3">
                <CheckCircle className="text-accent-cyan flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-700">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Pathways Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Your Future"
            title="Career Pathways"
            centered
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { title: 'Software Developer', icon: Code },
              { title: 'Data Analyst', icon: Database },
              { title: 'AI / ML Engineer', icon: Brain },
              { title: 'Cybersecurity Specialist', icon: Shield },
              { title: 'Product Manager', icon: Target },
              { title: 'Business Analyst', icon: TrendingUp },
              { title: 'Digital Entrepreneur', icon: Lightbulb },
              { title: 'Innovation Consultant', icon: Sparkles },
              { title: 'Startup Founder', icon: Rocket },
              { title: 'Tech-enabled Manager', icon: Briefcase },
            ].map((career) => (
              <Card key={career.title} className="text-center">
                <div className="flex justify-center mb-4">
                  <IconBox icon={career.icon} color="cyan" size="md" />
                </div>
                <h3 className="font-semibold text-dark-900">{career.title}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase Section */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Real-World Experience"
            title="Project Showcase"
            centered
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'AI Resume Builder',
                desc: 'Build intelligent CV generation tool using AI',
                tech: ['Python', 'AI', 'Web']
              },
              {
                title: 'Student Learning Portal',
                desc: 'Create education management platform',
                tech: ['Full-Stack', 'Database']
              },
              {
                title: 'E-commerce Store',
                desc: 'Develop complete online shopping platform',
                tech: ['Payment', 'Cloud']
              },
              {
                title: 'Business Dashboard',
                desc: 'Build analytics and BI visualization tool',
                tech: ['Data', 'Analytics']
              },
              {
                title: 'AI Chatbot',
                desc: 'Create conversational AI assistant',
                tech: ['AI', 'NLP']
              },
              {
                title: 'Sales Prediction Model',
                desc: 'Develop ML forecasting system',
                tech: ['ML', 'Data Science']
              },
              {
                title: 'Portfolio Website',
                desc: 'Design professional personal brand site',
                tech: ['Web', 'Design']
              },
              {
                title: 'Digital Marketing Planner',
                desc: 'Build campaign management tool',
                tech: ['Business', 'Analytics']
              },
            ].map((project) => (
              <Card key={project.title} hover>
                <div className="h-40 bg-gradient-to-br from-accent-cyan/10 to-accent-blue/10 rounded-lg mb-4 flex items-center justify-center">
                  <Rocket size={48} className="text-accent-cyan" />
                </div>
                <h3 className="font-semibold text-dark-900 mb-2">{project.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Badge key={t} color="cyan">{t}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button href="/projects" variant="outline" size="lg" className="text-dark-900 border-dark-900 hover:bg-dark-900">
              View All Projects
            </Button>
          </div>
        </div>
      </section>

      {/* Mentorship Section */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader 
                subtitle="Expert Guidance"
                title="Learn from Experienced Industry Mentors"
              />
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="text-accent-cyan flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Industry Professionals</h3>
                    <p className="text-gray-300">Get guidance from professionals working in leading technology companies</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="text-accent-cyan flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Project Reviews</h3>
                    <p className="text-gray-300">Receive detailed feedback and guidance on your portfolio projects</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="text-accent-cyan flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Career Direction</h3>
                    <p className="text-gray-300">Get mentorship on career planning and professional development</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Button href="/mentors" size="lg">
                  Meet Our Mentors <ArrowRight className="ml-2" size={20} />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <DarkCard key={i} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue mx-auto mb-4"></div>
                  <h3 className="font-semibold text-white mb-1">Mentor Profile</h3>
                  <p className="text-sm text-gray-400">Industry Expert</p>
                </DarkCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Choose Your Path"
            title="Program Formats"
            centered
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Foundation Program',
                desc: 'Build essential skills and mindset',
                duration: 'Flexible pacing'
              },
              {
                title: 'AI and Digital Skills Program',
                desc: 'Master AI tools and digital literacy',
                duration: 'Self-paced modules'
              },
              {
                title: 'Technical Skills Program',
                desc: 'Learn programming and development',
                duration: 'Project-based'
              },
              {
                title: 'MBA & Business Innovation',
                desc: 'Technology for business leaders',
                duration: 'Executive format'
              },
              {
                title: 'Career Readiness Program',
                desc: 'Job market preparation',
                duration: 'Intensive focus'
              },
              {
                title: 'Industry Project Bootcamp',
                desc: 'Build complete portfolio',
                duration: 'Immersive experience'
              },
            ].map((program) => (
              <Card key={program.title}>
                <div className="h-12 w-12 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-lg flex items-center justify-center mb-4">
                  <GraduationCap className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-dark-900 text-lg mb-2">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.desc}</p>
                <p className="text-sm text-accent-cyan font-medium">{program.duration}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button href="/programs" size="lg">
              Explore All Programs <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Student Success"
            title="What Learners Say"
            centered
            light
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Sample testimonial placeholder - This program transformed my understanding of technology and business. The hands-on projects were invaluable.",
                name: "[Learner Name]",
                role: "Placeholder - College Student"
              },
              {
                quote: "Sample testimonial placeholder - The mentorship and project-based learning approach helped me transition into a tech career successfully.",
                name: "[Professional Name]",
                role: "Placeholder - Career Switcher"
              },
              {
                quote: "Sample testimonial placeholder - As an MBA student, learning AI and technical skills gave me a competitive edge in the job market.",
                name: "[Student Name]",
                role: "Placeholder - MBA Student"
              },
            ].map((testimonial, i) => (
              <Card key={i}>
                <div className="flex items-center space-x-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue"></div>
                  <div>
                    <p className="font-semibold text-dark-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            Note: Testimonials are placeholders and will be replaced with actual student feedback
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 section-padding">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Common Questions"
            title="Frequently Asked Questions"
            centered
            light
          />

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "Who can join this program?",
                a: "Our programs are designed for school students (14+), college students, MBA students, job seekers, entrepreneurs, and working professionals who want to develop AI, technology, and business skills."
              },
              {
                q: "Is this only for school students?",
                a: "No. FutureEdge Academy serves learners across all stages - from school students to working professionals and entrepreneurs."
              },
              {
                q: "Do I need coding experience?",
                a: "No prior coding experience is required. Our programs start from the foundations and build up progressively."
              },
              {
                q: "Is this useful for MBA students?",
                a: "Yes! MBA students gain valuable technical and AI skills that complement their business education and enhance career prospects."
              },
              {
                q: "Will students build real projects?",
                a: "Absolutely. Project-based learning is at the core of our approach. Learners build portfolio-worthy applications."
              },
              {
                q: "Is mentorship included?",
                a: "Yes. Learners receive guidance from industry professionals on projects, portfolios, and career direction."
              },
              {
                q: "Will learners get portfolio support?",
                a: "Yes. We guide learners in building and showcasing professional portfolios that demonstrate their skills."
              },
              {
                q: "Are classes online or offline?",
                a: "All programs are delivered online, providing flexible access to learners globally."
              },
            ].map((faq, i) => (
              <details key={i} className="glass-card-light p-6 group">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="font-semibold text-dark-900">{faq.q}</h3>
                  <ChevronRight className="text-accent-cyan group-open:rotate-90 transition-transform" />
                </summary>
                <p className="text-gray-600 mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Build your future with practical AI, tech, and business skills
            </h2>
            <p className="text-xl text-gray-300">
              Join FutureEdge Academy and start your journey towards becoming a future-ready professional
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" size="lg">
                Enroll Now <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                <MessageSquare className="mr-2" size={20} /> Talk to a Mentor
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Level Card Component
function LevelCard({ number, title, subtitle, topics, color }) {
  const colors = {
    cyan: 'from-accent-cyan/20 to-accent-cyan/5',
    blue: 'from-accent-blue/20 to-accent-blue/5',
    purple: 'from-accent-purple/20 to-accent-purple/5',
    teal: 'from-accent-teal/20 to-accent-teal/5',
  }

  const borderColors = {
    cyan: 'border-accent-cyan/30',
    blue: 'border-accent-blue/30',
    purple: 'border-accent-purple/30',
    teal: 'border-accent-teal/30',
  }

  return (
    <div className={`glass-card border ${borderColors[color]} bg-gradient-to-br ${colors[color]} p-8`}>
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        <div className="text-6xl font-bold opacity-30">{number}</div>
        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-300">{subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {topics.map((topic) => (
              <div key={topic} className="flex items-start space-x-2">
                <CheckCircle className="text-accent-cyan flex-shrink-0 mt-1" size={16} />
                <span className="text-sm text-gray-300">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
