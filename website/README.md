# FutureEdge Academy Website

A modern, premium website for FutureEdge Academy built with Next.js 14, Tailwind CSS, and featuring glassmorphism design.

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17 or later
- npm or yarn package manager

### Installation

1. Navigate to the website directory:
```bash
cd website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
website/
├── app/                          # Next.js App Router pages
│   ├── about/                    # About page
│   ├── career-outcomes/          # Career outcomes page
│   ├── contact/                  # Contact form page
│   ├── learning-pathway/         # 4-level pathway page
│   ├── mentors/                  # Mentors page
│   ├── programs/                 # Programs listing page
│   ├── projects/                 # Projects showcase page
│   ├── page.js                   # Home page
│   ├── layout.js                 # Root layout with navbar/footer
│   └── globals.css               # Global styles & custom utilities
├── components/                   # Reusable React components
│   ├── Footer.js                 # Site footer
│   ├── Navbar.js                 # Navigation with scroll effects
│   └── UIComponents.js           # UI component library
├── public/                       # Static assets
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
└── next.config.js                # Next.js configuration
```

## 🎨 Design System

### Color Palette

**Dark Backgrounds:**
- `dark-900`: #0a0e27 (Primary dark)
- `dark-800`: #141b34
- `dark-700`: #1e2849

**Accent Colors:**
- `cyan`: #06b6d4 (Primary accent)
- `teal`: #14b8a6
- `purple`: #a855f7
- `blue`: #3b82f6

### Components

**SectionHeader**
```jsx
<SectionHeader 
  subtitle="Optional subtitle"
  title="Main Title"
  centered={true}
  light={false}
/>
```

**Card (Light Glass)**
```jsx
<Card hover={true}>
  {/* Content */}
</Card>
```

**DarkCard (Dark Glass)**
```jsx
<DarkCard>
  {/* Content */}
</DarkCard>
```

**Button**
```jsx
<Button href="/path" variant="primary" size="lg">
  Click Me
</Button>
```
Variants: `primary`, `outline`, `text`
Sizes: `sm`, `md`, `lg`

**Badge**
```jsx
<Badge color="cyan">Label</Badge>
```
Colors: `cyan`, `blue`, `purple`, `teal`

**IconBox**
```jsx
<IconBox color="cyan" size="md">
  <Icon size={24} />
</IconBox>
```

### Custom Utilities

**Glass Effects:**
- `glass-card`: Glassmorphism card effect
- `glass-card-light`: Light version for white backgrounds
- `glass-card-dark`: Dark version for dark backgrounds

**Gradient Text:**
- `gradient-text`: Cyan-to-blue gradient text

**Container:**
- `container-custom`: Max-width container with responsive padding
- `section-padding`: Consistent section padding (py-20)

**Animations:**
- `animate-float`: Floating animation
- `animate-glow`: Pulsing glow effect
- `animate-slide-up`: Slide up entrance
- `animate-fade-in`: Fade in effect

## 🛠️ Customization

### Updating Content

1. **Navigation Links**: Edit `components/Navbar.js`
2. **Footer**: Edit `components/Footer.js`
3. **Home Page**: Edit `app/page.js`
4. **Other Pages**: Edit respective files in `app/` directory

### Updating Colors

Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      'dark-900': '#0a0e27',
      'accent-cyan': '#06b6d4',
      // ... other colors
    }
  }
}
```

### Adding New Pages

1. Create a new folder in `app/`: `app/new-page/`
2. Add `page.js` inside: `app/new-page/page.js`
3. Export a React component
4. Add navigation link in `Navbar.js`

Example:
```jsx
// app/new-page/page.js
export const metadata = {
  title: 'New Page - FutureEdge Academy',
  description: 'Description here',
}

export default function NewPage() {
  return (
    <div>
      <h1>New Page</h1>
    </div>
  )
}
```

## 📦 Build & Deployment

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Start Production Server

```bash
npm run start
```

Runs the built application on port 3000.

### Deployment Options

#### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

#### Other Platforms

- **Netlify**: Connect GitHub repo and deploy
- **AWS Amplify**: Use Next.js preset
- **Digital Ocean**: Use App Platform with Node.js
- **Custom Server**: Use `npm run start` after `npm run build`

### Environment Variables

Create `.env.local` for environment variables:
```env
NEXT_PUBLIC_CONTACT_EMAIL=info@futureedgeacademy.com
NEXT_PUBLIC_PHONE=+971806027188
```

Access in code:
```js
process.env.NEXT_PUBLIC_CONTACT_EMAIL
```

## 🔧 Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All components adapt automatically using Tailwind's responsive utilities:
```jsx
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>
```

## ✨ Key Features

- **Modern Design**: Glassmorphism, gradients, animations
- **Fully Responsive**: Works on all devices
- **SEO Optimized**: Metadata for every page
- **Fast Performance**: Next.js optimization
- **Accessible**: Semantic HTML and ARIA labels
- **Type-Safe**: PropTypes for components

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Use different port
PORT=3001 npm run dev
```

**Styles not updating:**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

**Build errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

© 2024 FutureEdge Academy. All rights reserved.

## 📞 Support

For questions or issues:
- Email: info@futureedgeacademy.com
- Phone: +971 80 60 27188
- WhatsApp: [Chat with us](https://wa.me/971806027188)

---

**Built with ❤️ using Next.js, Tailwind CSS, and modern web technologies**
