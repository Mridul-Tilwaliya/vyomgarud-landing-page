# VyomGarud Landing Page

A modern, responsive landing page for VyomGarud - a UAV/drone systems company with a military-grade, professional identity. Built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Dark, futuristic aesthetic with military-grade professional identity
- **Fully Responsive**: Optimized for all device sizes (mobile, tablet, desktop)
- **Smooth Animations**: Subtle animations powered by Framer Motion
- **Performance Optimized**: Built with Next.js 16 for optimal performance
- **Type Safe**: Full TypeScript support for better development experience

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Poppins (Google Fonts)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Mridul-Tilwaliya/vyomgarud-landing-page.git
cd vyomgarud-landing-page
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

## 🏗️ Project Structure

```
vyomgarud-landing-page/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and Tailwind config
├── components/
│   ├── Navbar.tsx          # Navigation bar component
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About/Mission section
│   ├── Capabilities.tsx    # Capabilities/Products section
│   ├── Highlights.tsx      # Feature highlights
│   ├── Contact.tsx         # Contact form section
│   └── Footer.tsx          # Footer component
└── public/                 # Static assets
```

## 🎨 Design Notes

### Color Palette
- **Charcoal Dark**: `#0f0f0f` - Primary background
- **Charcoal**: `#1a1a1a` - Secondary background
- **Charcoal Light**: `#2a2a2a` - Card backgrounds
- **Orange**: `#ff7b00` - Primary accent color (CTA, highlights)
- **Orange Dark**: `#e66a00` - Hover states
- **White**: `#ffffff` - Primary text color

### Typography
- **Font Family**: Poppins (weights: 300, 400, 500, 600, 700)
- **Headings**: Bold, large scale for impact
- **Body Text**: Light weight for readability

### Design Principles
- **Minimalism**: Clean, uncluttered interface
- **Contrast**: High contrast for readability
- **Spacing**: Generous whitespace for breathing room
- **Hierarchy**: Clear visual hierarchy through typography and spacing
- **Motion**: Subtle animations that enhance UX without being distracting

## 📱 Sections

1. **Hero Section**: Company name, tagline, and primary CTA
2. **About Section**: Mission statement and company overview
3. **Capabilities Section**: 4 product/service cards with icons
4. **Highlights Section**: 3 key feature highlights
5. **Contact Section**: Contact form and information
6. **Footer**: Quick links and company information

## 🎯 Key Features

- **Responsive Navigation**: Sticky navbar with mobile menu
- **Smooth Scrolling**: Anchor links with smooth scroll behavior
- **Form Handling**: Contact form with validation (frontend)
- **Animation on Scroll**: Elements animate into view as user scrolls
- **Hover Effects**: Interactive hover states on buttons and cards
- **Accessibility**: Semantic HTML and ARIA labels

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Other Platforms
Build the production version:
```bash
npm run build
npm start
```

## 📝 Customization

### Updating Content
- Edit component files in `components/` directory
- Update text, links, and contact information directly in components

### Changing Colors
- Modify color values in `app/globals.css` under `@theme` block
- Update CSS variables in `:root` for consistency

### Adding Sections
- Create new component in `components/` directory
- Import and add to `app/page.tsx`

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
