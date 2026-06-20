# APEX LEASING - Premium Performance Car Leasing Website

A cinematic, luxury car leasing concierge website built with modern web technologies.

## 🚀 Project Overview

APEX LEASING is a premium vehicle sourcing and leasing platform that connects customers with luxury and performance vehicles. The website features:

- **Cinematic landing page** with smooth scroll animations
- **Vehicle sourcing request system** - customers tell us what they want, we find the best lease
- **Premium lease application** form with dedicated support
- **Responsive design** optimized for mobile, tablet, and desktop
- **High-end animations** using Framer Motion and GSAP
- **Luxury brand aesthetic** with dark theme, electric blue accents, and glassmorphism effects

## 💻 Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **GSAP** - Advanced animations (if needed)

## 📁 Project Structure

```
apex/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── globals.css             # Global styles
│   ├── page.tsx                # Home page
│   ├── find-my-car/
│   │   └── page.tsx            # Vehicle sourcing page
│   └── apply/
│       └── page.tsx            # Lease application page
├── components/
│   ├── Navbar.tsx              # Navigation bar
│   ├── Footer.tsx              # Footer
│   ├── Button.tsx              # Reusable button
│   ├── GlassCard.tsx           # Glassmorphism card
│   ├── ScrollProgress.tsx      # Progress bar
│   ├── SectionNumber.tsx       # Section indicators
│   ├── HeroSection.tsx         # Hero section
│   ├── AboutSection.tsx        # About section
│   ├── SourcingSection.tsx     # Vehicle sourcing section
│   ├── HowItWorksSection.tsx   # Process steps
│   ├── WhyApexSection.tsx      # Brand differentiators
│   ├── FinalCTA.tsx            # Final call-to-action
│   ├── VehicleRequestForm.tsx  # Vehicle sourcing form
│   ├── ApplyForm.tsx           # Lease application form
│   ├── PopularRequests.tsx     # Popular vehicles grid
│   └── AnimatedCarImage.tsx    # Car image animations
├── public/
│   └── images/                 # Image assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🏃 Getting Started

### Prerequisites
- Node.js 18+ or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📄 Pages

### Home Page (`/`)
The main landing page featuring:
- Cinematic hero section with car imagery
- About/brand positioning section
- Vehicle sourcing explanation
- "How It Works" process breakdown
- Why choose Apex section
- Final CTA section
- Footer with links

### Find My Car Page (`/find-my-car`)
Vehicle sourcing request form with fields for:
- Personal information (name, phone, email, ZIP)
- Vehicle preferences (make, model, color)
- Budget information (monthly payment, down payment)
- Lease terms (term length, mileage, timeline)
- Additional requirements and notes

Also features:
- Popular vehicle request cards
- How sourcing works section
- Important disclaimers

### Apply Page (`/apply`)
Lease application form with:
- Personal and contact information
- Credit and employment details
- Vehicle and budget information
- Lease preferences
- Trust indicators and disclaimers

## 🎨 Design System

### Colors
- **Background**: `#030507` (Apex Black)
- **Dark Section**: `#05070A` (Apex Dark)
- **Accent**: `#007BFF` (Electric Blue)
- **Muted Blue**: `#1E6FFF`
- **Text White**: `#F5F7FA`
- **Text Gray**: `#9AA4B2`

### Typography
- Font Family: Inter (imported from Google Fonts)
- Heavy letter spacing for luxury feel
- Uppercase headings

### Effects
- **Glassmorphism**: Semi-transparent cards with blur effect
- **Smooth Animations**: Fade, slide, and scale transitions
- **Scroll Triggers**: Elements animate on viewport entry
- **Hover Effects**: Interactive button glows and transitions

## 🔧 Backend Integration

Forms currently log to console. To connect to a backend:

### For VehicleRequestForm and ApplyForm:
The `handleSubmit` functions have TODO comments where you can integrate with:
- **Supabase** - Database and auth
- **Airtable** - Spreadsheet-based database
- **CRM Systems** - Salesforce, HubSpot, Pipedrive
- **Email Services** - SendGrid, Mailgun
- **SMS Services** - Twilio, MessageBird
- **Webhooks** - Custom backend endpoints

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

Navigation collapses to a mobile menu on small screens, and form layouts adapt for touch input.

## ♿ Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Reduced motion preferences respected
- Proper color contrast ratios

## 🚀 Performance

- Next.js Image optimization (if using real images)
- Lazy loading for below-fold content
- CSS minification via Tailwind
- Code splitting for routes
- Smooth 60fps animations

## 📝 Forms & Validation

Both forms support:
- Client-side state management
- Form validation feedback
- Success state display
- Easy backend integration

### Backend Integration Pattern

```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  // TODO: Connect to backend
  console.log('Form Data:', formData)
  // Example:
  // await fetch('/api/submit-form', {
  //   method: 'POST',
  //   body: JSON.stringify(formData),
  // })
}
```

## 🎬 Animations

- Scroll progress indicator
- Staggered section reveals
- Car image parallax effects
- Button hover glows
- Form transitions

## 📧 Contact & Support

For real business inquiries, update the contact links in:
- `components/Navbar.tsx`
- `components/Footer.tsx`
- `app/apply/page.tsx`

## 📜 License

This project is proprietary and confidential for APEX LEASING.

## 🤝 Contributing

This is a commercial project. Please follow the established patterns:
- Use TypeScript for all new components
- Follow the existing directory structure
- Use Tailwind CSS for styling
- Implement Framer Motion for animations
- Keep components focused and reusable

---

**Built with ❤️ for APEX LEASING**
