# AIMA Next.js Website

This is a Next.js conversion of the AIMA (All India Management Association) HTML website, using TypeScript and Tailwind CSS.

## Features

- ✅ Modern Next.js 15 with App Router
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ Responsive design
- ✅ Optimized images with Next.js Image component
- ✅ Custom fonts (Playfair Display & Inter)
- ✅ Component-based architecture

## Project Structure

```
aima-nextjs/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── HeroSection.tsx     # Hero section
│   ├── EventsSection.tsx   # Events grid
│   ├── UpcomingEvents.tsx  # Upcoming events
│   ├── EducationSection.tsx # Education programs
│   ├── ResearchReports.tsx # Research section
│   ├── LeadershipDevelopment.tsx
│   ├── ExperientialLearning.tsx
│   ├── CustomisedSolutions.tsx
│   ├── ContactSection.tsx  # Contact form
│   ├── SocialFeed.tsx      # Social media feeds
│   └── Footer.tsx          # Footer
├── public/
│   └── assets/            # Images and icons
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Install dependencies:**

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. **Add your images:**

Place all your images from the HTML version into the `public/assets/` folder:
- AIMA-logo.png
- footer-logo.png
- hero-bg.png
- Event1.png, Event2.png, Event3.png, Event4.jpg
- upcoming_event.jpg
- Academic_pro.jpg, certificate.jpg, reasearch.jpg
- Leadership_Deve.jpg
- learn1.jpg, leaen2.jpg, learn3.jpg
- solu_bg.jpg, solu1.jpg, solu2.jpg, solu3.jpg, solu4.jpg
- icon.svg

3. **Run the development server:**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000)

## Building for Production

```bash
npm run build
npm start
```

## Key Differences from HTML Version

### Images
- Uses Next.js `Image` component for optimized loading
- Images are served from `/public/assets/`
- Automatic image optimization and lazy loading

### Fonts
- Google Fonts (Playfair Display & Inter) loaded via Next.js font optimization
- Reduced layout shift with font loading

### State Management
- Mobile menu uses React state instead of vanilla JavaScript
- Contact form uses controlled components

### Styling
- Tailwind CSS configured in `tailwind.config.ts`
- Custom colors (gold, navy) defined in config
- Custom font families defined

## Customization

### Colors
Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  gold: '#E6B44A',
  navy: '#0B4DA2',
}
```

### Fonts
Modify font families in `app/layout.tsx` and `tailwind.config.ts`

### Components
Each section is a separate component in `/components` for easy maintenance and reusability

## Technologies Used

- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Font Awesome** - Icons
- **Google Fonts** - Typography

## License

All rights reserved © AIMA 2025
