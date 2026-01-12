# CLAUDE.md - AI Assistant Guide for Pouch Landing Page

**Last Updated**: 2026-01-12

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Codebase Structure](#codebase-structure)
4. [Development Workflow](#development-workflow)
5. [Key Conventions](#key-conventions)
6. [Component Patterns](#component-patterns)
7. [Styling Guidelines](#styling-guidelines)
8. [Form Handling & Validation](#form-handling--validation)
9. [Common Tasks](#common-tasks)
10. [Important Constraints](#important-constraints)

---

## Project Overview

**Pouch** is a maternal financial planning application landing page. This is a **marketing website**, not a functional application - it showcases features through interactive mockups to attract waitlist signups.

### Key Purpose
- Demonstrate maternal leave financial planning features
- Collect waitlist signups via email
- Build trust through privacy-first, security-focused messaging
- Showcase interactive cost calculators and timeline planning tools

### Critical Understanding
- All calculators use **hardcoded mock data** - they are demonstrations, not functional tools
- No backend except **Formspark** for email collection
- No authentication or user accounts
- No persistent data storage
- The app claims "local-first" architecture but this only applies to the theoretical future product

---

## Tech Stack

### Core Framework
- **React** 18.3.1 (functional components only)
- **TypeScript** (strict typing throughout)
- **Vite** 6.3.5 (build tool with HMR)
- **React Router** 7.1.1 (client-side routing)

### UI & Styling
- **Tailwind CSS** 4.1.12 (utility-first CSS via Vite plugin)
- **Radix UI** (48 accessible components - accordion, dialog, dropdown, etc.)
- **shadcn/ui** (pre-built component library built on Radix)
- **Emotion** 11.14.0 (CSS-in-JS for Material UI components)
- **Material UI** 7.3.5 (primarily for icons via `@mui/icons-material`)
- **Lucide React** 0.487.0 (icon library)

### Features & Utilities
- **Recharts** 2.15.2 (charting library for financial visualizations)
- **react-hook-form** 7.55.0 (imported but not actively used)
- **Sonner** 2.0.3 (toast notifications)
- **Motion** 12.23.24 (animation library)
- **date-fns** 3.6.0 (date utilities)
- **next-themes** 0.4.6 (theme switching support)

### Development Tools
- **@vitejs/plugin-react** 4.7.0
- **@tailwindcss/vite** 4.1.12
- **PostCSS** (configured via postcss.config.mjs)

---

## Codebase Structure

```
pouch-landing-page/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── ui/                    # 48 shadcn/ui components (Button, Card, Dialog, etc.)
│   │   │   ├── features/              # 4 main feature demonstration components
│   │   │   │   ├── MaternityCalculator.tsx       (96 lines)
│   │   │   │   ├── BabyCostProjector.tsx         (135 lines)
│   │   │   │   ├── ReturnToWork.tsx              (112 lines)
│   │   │   │   └── IncomeNavigator.tsx           (136 lines)
│   │   │   ├── figma/                 # Figma-specific utilities (ImageWithFallback)
│   │   │   ├── App.tsx                # Main landing page component
│   │   │   ├── Hero.tsx               # Hero section with phone mockup (143 lines)
│   │   │   ├── Navbar.tsx             # Fixed navigation header (31 lines)
│   │   │   ├── Footer.tsx             # Footer with newsletter signup (77 lines)
│   │   │   ├── WaitlistDialog.tsx     # Modal for waitlist signup (127 lines)
│   │   │   ├── SecurityCommitment.tsx # Security messaging section (67 lines)
│   │   │   ├── TrustBar.tsx           # Trust indicators (29 lines)
│   │   │   ├── PhoneMockup.tsx        # Reusable phone frame component (21 lines)
│   │   │   └── Kangaroo.tsx           # Custom SVG logo (34 lines)
│   │   ├── pages/
│   │   │   ├── PrivacyPolicyPage.tsx  # Privacy policy with Navbar & Footer
│   │   │   └── TermsOfServicePage.tsx # Terms of service with Navbar & Footer
│   │   └── utils/
│   │       └── validation.ts          # Email validation logic (175 lines)
│   ├── styles/
│   │   ├── index.css                  # Main stylesheet (imports all other styles)
│   │   ├── tailwind.css               # Tailwind v4 configuration
│   │   ├── theme.css                  # CSS custom properties (design tokens)
│   │   └── fonts.css                  # Font imports (Inter from Google Fonts)
│   └── main.tsx                        # React entry point with routing setup
├── public/
│   ├── favicon.svg                     # Site favicon
│   └── _redirects                      # Netlify/Vercel SPA routing config
├── guidelines/
│   └── Guidelines.md                   # AI guidelines template (for future use)
├── index.html                          # HTML entry point
├── package.json                        # Dependencies and scripts
├── vite.config.ts                      # Vite configuration
├── postcss.config.mjs                  # PostCSS configuration
├── vercel.json                         # Vercel deployment configuration
├── .env.example                        # Environment variables template
├── ATTRIBUTIONS.md                     # shadcn/ui & Unsplash attribution
└── README.md                           # Basic setup instructions
```

### Important Path Alias
- **`@/`** resolves to **`./src`** (configured in vite.config.ts)
- Example: `import { Button } from '@/app/components/ui/button'`

---

## Development Workflow

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
# Starts Vite dev server with HMR at http://localhost:5173
```

### Production Build
```bash
npm run build
# Outputs to dist/ directory
```

### Environment Variables
Create a `.env` file based on `.env.example`:
```bash
VITE_FORMSPARK_FORM_ID=your_formspark_form_id_here
```
Access in code via: `import.meta.env.VITE_FORMSPARK_FORM_ID`

### Deployment
- **Primary**: Vercel (configured via vercel.json)
- **Secondary**: Netlify (configured via public/_redirects)
- Both use SPA routing: all routes rewrite to `/index.html`

---

## Key Conventions

### Naming Conventions
- **Components**: PascalCase (e.g., `WaitlistDialog.tsx`, `MaternityCalculator.tsx`)
- **Files**: PascalCase for components, camelCase for utilities (e.g., `validation.ts`)
- **CSS Variables**: kebab-case with `--` prefix (e.g., `--primary`, `--chart-1`)
- **Functions**: camelCase (e.g., `validateEmail`, `handleSubmit`)

### File Organization
- **One component per file** (component name matches filename)
- **Co-locate related components** (e.g., features/ for feature demos)
- **Shared UI components** in `components/ui/`
- **Utilities** in separate `utils/` directory
- **Pages** for route-level components in `pages/`

### Import Order (Recommended)
1. React and external libraries
2. Internal components (from `@/app/components`)
3. Utilities (from `@/app/utils`)
4. Types and interfaces
5. Styles (if any)

Example:
```tsx
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/app/components/ui/button'
import { Dialog } from '@/app/components/ui/dialog'
import { validateEmail } from '@/app/utils/validation'
```

### TypeScript Usage
- **Always define prop interfaces** for components
- **Use explicit return types** for complex functions
- **Leverage type inference** where obvious (e.g., useState)
- **Avoid `any`** - use `unknown` or specific types

---

## Component Patterns

### Functional Components Only
All components use modern React functional components with hooks.

```tsx
// ✅ Good
export function WaitlistDialog({ open, onOpenChange }: WaitlistDialogProps) {
  const [email, setEmail] = useState('')
  // component logic
}

// ❌ Avoid
export class WaitlistDialog extends React.Component { ... }
```

### Props Interface Pattern
Always define interfaces for component props:

```tsx
interface WaitlistDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialEmail?: string  // optional props with ?
}

export function WaitlistDialog({
  open,
  onOpenChange,
  initialEmail = ''
}: WaitlistDialogProps) {
  // component implementation
}
```

### State Management Approach
- **No global state management** (no Redux, Zustand, etc.)
- **Component-level state** using React hooks
- **Props drilling** for parent-child communication (acceptable given small component tree)

Common state patterns:
```tsx
// Form inputs
const [email, setEmail] = useState('')

// Loading states
const [loading, setLoading] = useState(false)

// Success/error states
const [success, setSuccess] = useState(false)
const [error, setError] = useState<string | null>(null)

// Dialog/modal states
const [open, setOpen] = useState(false)
```

### Event Handler Pattern
```tsx
// ✅ Descriptive names
const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setEmail(e.target.value)
}

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  // submission logic
}

// Pass to components
<input onChange={handleEmailChange} />
<form onSubmit={handleSubmit}>
```

### Composition Pattern
Components accept `children` for flexible composition:

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Join Waitlist</DialogTitle>
    </DialogHeader>
    {/* Dialog body */}
  </DialogContent>
</Dialog>
```

---

## Styling Guidelines

### Tailwind CSS v4
This project uses **Tailwind CSS v4** via the Vite plugin. All styling should use Tailwind utility classes.

### Color Palette
```tsx
// Brand colors (used in components)
- Primary: #FF6B6B (coral/red) - brand accent
- Accent 1: #95E1D3 (teal/green)
- Accent 2: #FFD166 (yellow/gold)
- Accent 3: #F38181 (light pink)
- Neutral: #4A4A4A (dark gray), #FAF3E0 (cream/beige)

// CSS variables (from theme.css)
- var(--primary)
- var(--secondary)
- var(--accent)
- var(--destructive)
- var(--muted)
- var(--border)
```

### Typography
```tsx
// Fonts
- Headings: font-serif (serif font for brand identity)
- Body: font-sans (Inter from Google Fonts)

// Weights
- font-normal (400)
- font-medium (500)
- font-semibold (600)
- font-bold (700)

// Special classes
- tracking-tight (for brand consistency)
```

### Layout Patterns
```tsx
// Flexbox (preferred for alignment)
flex items-center justify-between
flex flex-col md:flex-row gap-4

// Grid (for multi-column layouts)
grid grid-cols-2 md:grid-cols-4 gap-6
grid gap-8 md:grid-cols-3

// Containers
max-w-6xl mx-auto px-6
max-w-7xl mx-auto py-24
```

### Responsive Design (Mobile-First)
```tsx
// Hidden on mobile, visible on desktop
hidden md:flex
hidden md:block

// Different layouts per breakpoint
flex-col md:flex-row
grid-cols-2 md:grid-cols-4

// Conditional sizing
px-4 md:px-6
py-16 md:py-24
text-2xl md:text-4xl
```

### Interactive States
```tsx
// Hover
hover:bg-primary hover:text-white
hover:scale-105 transition-transform

// Focus (for accessibility)
focus-visible:ring-2 focus-visible:ring-primary

// Disabled
disabled:opacity-50 disabled:pointer-events-none

// Active/pressed
active:scale-95
```

### Common Spacing
```tsx
// Padding
p-4, p-5, p-8 (internal spacing)
px-6, py-24 (asymmetric spacing)

// Margin
mb-8, mt-16 (vertical rhythm)

// Gap (for flex/grid)
gap-4, gap-6, gap-8
```

### Border Radius
```tsx
rounded-full       // Pills and circular elements
rounded-2xl        // Cards
rounded-3xl        // Large containers
rounded-[2.5rem]   // Phone mockup (custom value)
```

### Shadows & Effects
```tsx
shadow-xl                      // Standard shadow
shadow-[#FF6B6B]/20           // Colored shadow (brand)
mix-blend-multiply            // Blend mode for overlays
filter blur-[80px]            // Background blur effect
```

### Animation Classes
```tsx
transition-all                 // Smooth transitions
transition-colors              // Color transitions only
transition-transform           // Transform transitions
animate-blob                   // Custom blob animation (Hero)
animation-delay-2000           // Staggered animations
```

### Design Tokens (CSS Variables)
Located in `src/styles/theme.css`:
```css
:root {
  --font-size: 16px;
  --background: #ffffff;
  --foreground: oklch(0.145 0 0);
  --primary: #030213;
  --radius: 0.625rem;
  --chart-1: oklch(0.646 0.222 41.116);
  /* ... and more */
}

.dark {
  /* Dark mode overrides */
}
```

Use via Tailwind or inline styles:
```tsx
<div className="bg-[var(--background)] text-[var(--foreground)]" />
```

---

## Form Handling & Validation

### Email Validation System
The project has comprehensive email validation in `src/app/utils/validation.ts` (175 lines).

#### Key Functions
```typescript
validateEmail(email: string): {
  isValid: boolean
  error?: string
}
```

#### What's Blocked
1. **Fake/placeholder local parts** (75+ patterns):
   - test*, fake*, temp*, spam*, example*, demo*
   - admin*, root*, user*, username*
   - Keyboard patterns: qwerty*, asdf*
   - Single characters: a@, x@, 1@
   - Repeated patterns: aaa@, xxx@

2. **Disposable email domains** (50+ domains):
   - Mailinator, Guerrilla Mail, TempMail, ThrowawayMail
   - All RFC 2606 reserved domains (example.com, test.com)
   - Common fake domains (fake.com, sample.com, domain.com)

3. **Invalid formats**:
   - Missing @ symbol
   - Multiple @ symbols
   - Empty local part or domain
   - Domains without TLD

#### Usage Pattern
```tsx
import { validateEmail } from '@/app/utils/validation'

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  const validation = validateEmail(email)
  if (!validation.isValid) {
    setError(validation.error)
    toast.error(validation.error)
    return
  }

  // Proceed with submission
}
```

### Form Submission (Formspark)
Waitlist and newsletter forms submit to Formspark:

```tsx
const response = await fetch(
  `https://submit-form.com/${import.meta.env.VITE_FORMSPARK_FORM_ID}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  }
)

if (response.ok) {
  toast.success('Successfully joined the waitlist!')
  setSuccess(true)
  setEmail('')
} else {
  toast.error('Something went wrong. Please try again.')
}
```

### Form State Management Pattern
```tsx
const [email, setEmail] = useState('')
const [loading, setLoading] = useState(false)
const [success, setSuccess] = useState(false)
const [error, setError] = useState<string | null>(null)

// Reset form after success
useEffect(() => {
  if (success) {
    const timer = setTimeout(() => {
      setSuccess(false)
      onOpenChange(false)  // Close dialog if applicable
    }, 2000)
    return () => clearTimeout(timer)
  }
}, [success])
```

---

## Common Tasks

### Adding a New Component

1. **Create component file** in appropriate directory:
```tsx
// src/app/components/NewComponent.tsx
interface NewComponentProps {
  title: string
  onAction?: () => void
}

export function NewComponent({ title, onAction }: NewComponentProps) {
  return (
    <div className="p-6 rounded-2xl bg-white">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      {onAction && (
        <button onClick={onAction} className="...">
          Click me
        </button>
      )}
    </div>
  )
}
```

2. **Import and use** in parent component:
```tsx
import { NewComponent } from '@/app/components/NewComponent'

export function App() {
  return <NewComponent title="Hello" onAction={() => alert('Clicked!')} />
}
```

### Adding a New Route

1. **Create page component** in `src/app/pages/`:
```tsx
// src/app/pages/NewPage.tsx
import { Navbar } from '@/app/components/Navbar'
import { Footer } from '@/app/components/Footer'

export function NewPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h1 className="text-4xl font-bold mb-8">New Page</h1>
          {/* Page content */}
        </div>
      </main>
      <Footer />
    </div>
  )
}
```

2. **Add route** in `src/main.tsx`:
```tsx
import { NewPage } from './app/pages/NewPage.tsx'

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="/terms" element={<TermsOfServicePage />} />
      <Route path="/new-page" element={<NewPage />} />  {/* Add this */}
    </Routes>
  </BrowserRouter>
)
```

### Using shadcn/ui Components

All 48 shadcn/ui components are available in `src/app/components/ui/`. Import and use:

```tsx
import { Button } from '@/app/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/app/components/ui/dialog'

// Usage
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Content goes here</p>
    <Button variant="default">Click me</Button>
  </CardContent>
</Card>
```

Common components:
- **Button**: default, destructive, outline, secondary, ghost, link variants
- **Card**: CardHeader, CardTitle, CardDescription, CardContent, CardFooter
- **Dialog**: DialogContent, DialogHeader, DialogTitle, DialogDescription
- **Input**: Standard input with validation support
- **Select**: SelectTrigger, SelectContent, SelectItem
- **Checkbox**, **Switch**, **Slider**, **RadioGroup**
- **Accordion**, **Tabs**, **Collapsible**
- **Tooltip**, **Popover**, **HoverCard**
- **Alert**, **Badge**, **Skeleton**, **Progress**

### Adding Toast Notifications

Use Sonner for toast notifications:

```tsx
import { toast } from 'sonner'

// Success
toast.success('Operation completed successfully!')

// Error
toast.error('Something went wrong.')

// Info
toast.info('Here is some information.')

// Warning
toast.warning('Be careful!')

// Custom
toast('Custom message', {
  description: 'Additional details here',
  action: {
    label: 'Undo',
    onClick: () => console.log('Undo clicked')
  }
})
```

### Creating Charts with Recharts

Follow the pattern from MaternityCalculator.tsx:

```tsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Month 1', income: 4000, expenses: 2400 },
  { name: 'Month 2', income: 3000, expenses: 2210 },
  // ...
]

<ResponsiveContainer width="100%" height={300}>
  <BarChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="income" fill="#95E1D3" />
    <Bar dataKey="expenses" fill="#F38181" />
  </BarChart>
</ResponsiveContainer>
```

### Handling Loading States

```tsx
const [loading, setLoading] = useState(false)

const handleAction = async () => {
  setLoading(true)
  try {
    // Async operation
    await fetch(...)
  } catch (error) {
    console.error(error)
  } finally {
    setLoading(false)
  }
}

<Button disabled={loading}>
  {loading ? 'Loading...' : 'Submit'}
</Button>
```

---

## Important Constraints

### What This Project IS
✅ A **marketing landing page** for a maternal financial planning app
✅ Designed to collect **waitlist signups**
✅ Showcases features through **interactive mockups**
✅ Built with **modern React best practices**
✅ **Responsive** and **accessible** (via Radix UI)
✅ **Type-safe** with TypeScript throughout

### What This Project IS NOT
❌ A **functional financial planning application**
❌ Connected to a **real backend** (except Formspark for emails)
❌ Storing or processing **user financial data**
❌ Implementing **authentication or user accounts**
❌ Using **real-time calculations** (all data is hardcoded)
❌ Supporting **offline functionality** (despite messaging claims)

### Critical Implementation Notes

1. **All calculators are mock demonstrations**
   - Data in MaternityCalculator, BabyCostProjector, ReturnToWork, and IncomeNavigator is hardcoded
   - Sliders and inputs do not actually calculate real financial projections
   - Charts display example data only

2. **No backend integration** (except Formspark)
   - No database, no API beyond form submission
   - All state resets on page refresh
   - No data persistence

3. **Email validation is strict**
   - 75+ blocked local parts (test*, fake*, etc.)
   - 50+ blocked domains (disposable email services)
   - This is intentional to ensure quality waitlist signups

4. **Mobile-first but desktop-optimized**
   - Layout is responsive but showcases best on desktop
   - Phone mockups are central to the design language
   - Navigation collapses on mobile

5. **Design consistency is critical**
   - Brand colors must be maintained (#FF6B6B primary)
   - Rounded corners are part of brand identity (rounded-2xl, rounded-3xl)
   - Serif fonts for headings, sans-serif for body
   - Consistent spacing scale (4, 6, 8, 16, 24)

6. **Accessibility is built-in**
   - Radix UI provides ARIA attributes
   - Keyboard navigation works out of the box
   - Don't remove focus-visible ring utilities

7. **Figma origin**
   - This was created from a Figma Make file (see package.json name)
   - Design tokens in theme.css map to Figma variables
   - Attributions required for shadcn/ui and Unsplash (see ATTRIBUTIONS.md)

8. **Environment variables required**
   - `VITE_FORMSPARK_FORM_ID` must be set for forms to work
   - Without it, form submissions will fail silently

9. **SPA routing configuration**
   - Vercel and Netlify configurations rewrite all routes to /index.html
   - This enables client-side routing but requires proper setup on hosting platform

10. **Attribution requirements**
    - shadcn/ui components are MIT licensed
    - Unsplash images must be attributed
    - See ATTRIBUTIONS.md for details

---

## Quick Reference

### Key Files to Check First
- **App.tsx**: Main landing page structure
- **WaitlistDialog.tsx**: Form submission logic
- **validation.ts**: Email validation rules
- **theme.css**: Design tokens and color system
- **main.tsx**: Routing configuration

### Key Commands
```bash
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Production build
```

### Key Environment Variables
```bash
VITE_FORMSPARK_FORM_ID=your_form_id
```

### Key Directories
- **src/app/components/**: All components
- **src/app/components/ui/**: shadcn/ui component library
- **src/app/components/features/**: Feature demonstration components
- **src/app/pages/**: Route-level page components
- **src/styles/**: All stylesheets

### Key External Services
- **Formspark**: Form submission backend
- **Google Fonts**: Inter font family
- **Unsplash**: Image assets (see ATTRIBUTIONS.md)

### Key Technologies
- **Vite**: Build tool
- **React Router**: Client-side routing
- **Tailwind CSS v4**: Styling
- **Radix UI**: Accessible component primitives
- **Recharts**: Chart visualizations
- **Sonner**: Toast notifications

---

## Need Help?

### Documentation Links
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [React Router Documentation](https://reactrouter.com)
- [Recharts Documentation](https://recharts.org)

### Common Patterns
Refer to existing components:
- **Form handling**: WaitlistDialog.tsx, Footer.tsx
- **Charts**: MaternityCalculator.tsx
- **Interactive inputs**: BabyCostProjector.tsx
- **Modals**: WaitlistDialog.tsx
- **Routing pages**: PrivacyPolicyPage.tsx, TermsOfServicePage.tsx
- **Responsive layouts**: Hero.tsx, App.tsx

---

**Last Updated**: 2026-01-12
**Version**: 0.0.1
**Maintained by**: Navakshin Labs LLP

For questions or issues, refer to the git commit history or recent changes in the repository.
