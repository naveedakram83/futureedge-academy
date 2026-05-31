export function SectionHeader({ title, subtitle, centered = false, light = false }) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : ''}`}>
      {subtitle && (
        <p className={`text-sm font-semibold uppercase tracking-wider mb-3 ${
          light ? 'text-accent-cyan' : 'text-accent-cyan'
        }`}>
          {subtitle}
        </p>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold ${
        light ? 'text-dark-900' : 'text-white'
      }`}>
        {title}
      </h2>
    </div>
  )
}

export function Card({ children, className = '', hover = true, glow = false }) {
  return (
    <div className={`
      glass-card-light p-6 md:p-8
      ${hover ? 'hover:scale-105 hover:shadow-xl transition-all duration-300' : ''}
      ${glow ? 'glow-box' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}

export function DarkCard({ children, className = '', hover = true }) {
  return (
    <div className={`
      glass-card p-6 md:p-8
      ${hover ? 'hover:scale-105 hover:shadow-xl hover:shadow-accent-cyan/20 transition-all duration-300' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}

export function Button({ children, variant = 'primary', size = 'md', href, onClick, className = '' }) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300'
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent-cyan to-accent-blue text-white hover:shadow-lg hover:shadow-accent-cyan/50 hover:scale-105',
    secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm',
    outline: 'border-2 border-accent-cyan text-accent-cyan hover:bg-accent-cyan hover:text-white',
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export function Badge({ children, color = 'cyan' }) {
  const colors = {
    cyan: 'bg-accent-cyan/20 text-accent-cyan border-accent-cyan/30',
    blue: 'bg-accent-blue/20 text-accent-blue border-accent-blue/30',
    purple: 'bg-accent-purple/20 text-accent-purple border-accent-purple/30',
    teal: 'bg-accent-teal/20 text-accent-teal border-accent-teal/30',
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  )
}

export function IconBox({ icon: Icon, color = 'cyan', size = 'md' }) {
  const colors = {
    cyan: 'bg-accent-cyan/10 text-accent-cyan',
    blue: 'bg-accent-blue/10 text-accent-blue',
    purple: 'bg-accent-purple/10 text-accent-purple',
    teal: 'bg-accent-teal/10 text-accent-teal',
  }

  const sizes = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  }

  return (
    <div className={`${sizes[size]} rounded-lg ${colors[color]} flex items-center justify-center`}>
      <Icon size={size === 'lg' ? 32 : size === 'md' ? 24 : 20} />
    </div>
  )
}
