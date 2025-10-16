# Nishanth Kalluri — Portfolio

A minimal, elegant personal portfolio built with Next.js App Router. Static-first, content-driven, zero runtime dependencies.

## 🎯 Philosophy

- **Ultra-minimal dependencies**: Only Next.js, React, MDX, and gray-matter
- **Static by default**: No client state, no runtime data fetching
- **Content as code**: All content lives in version control as MDX files
- **Fast & accessible**: Server components, semantic HTML, mobile-first design
- **SEO-optimized**: Metadata API, sitemap, robots.txt, Open Graph tags

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Content**: MDX with [gray-matter](https://github.com/jonschlinkert/gray-matter)
- **Styling**: Pure CSS with CSS variables (no Tailwind)
- **Deployment**: [Vercel](https://vercel.com) (zero config)

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx              # Root layout with header/footer
│   ├── page.tsx                # Home page (hero + featured content)
│   ├── globals.css             # Global styles + CSS variables
│   ├── about/page.tsx          # About page
│   ├── contact/page.tsx        # Contact page
│   ├── experience/page.tsx     # Work experience timeline
│   ├── blog/
│   │   ├── page.tsx            # Blog list (with tag filtering)
│   │   └── [slug]/page.tsx     # Individual blog post
│   ├── projects/
│   │   ├── page.tsx            # Projects grid
│   │   └── [slug]/page.tsx     # Individual project
│   ├── sitemap.ts              # Dynamic sitemap generation
│   └── robots.ts               # Robots.txt configuration
├── components/
│   ├── header.tsx              # Site header with navigation
│   ├── footer.tsx              # Site footer with socials
│   ├── card.tsx                # Reusable card component
│   └── mdx.tsx                 # MDX component mappings
├── content/
│   ├── site.ts                 # Site metadata (name, title, socials)
│   ├── experience.ts           # Work experience data
│   ├── posts/*.mdx             # Blog posts
│   └── projects/*.mdx          # Project write-ups
├── lib/
│   └── content.ts              # MDX parsing utilities
├── mdx-components.tsx          # MDX component registry
├── next.config.mjs             # Next.js + MDX configuration
├── package.json
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Nishanth-kalluri/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio.

### Build for Production

```bash
npm run build
npm start
```

## ✍️ Adding Content

### Adding a Blog Post

Create a new `.mdx` file in `content/posts/`:

```mdx
---
title: "Your Post Title"
slug: "your-post-slug"
date: "2025-01-20"
tags: ["nextjs", "react", "typescript"]
excerpt: "A short description that appears in the post list."
---

Your content here! You can use **markdown** and MDX.

## Headings work great

- Lists too
- Just like regular markdown

\`\`\`typescript
// Code blocks with syntax highlighting
const hello = "world"
\`\`\`
```

**Important**: The `slug` field should match your filename (without `.mdx`).

### Adding a Project

Create a new `.mdx` file in `content/projects/`:

```mdx
---
title: "Project Name"
slug: "project-slug"
year: 2025
featured: true
tags: ["nextjs", "postgres", "ai"]
repoUrl: "https://github.com/you/project"
liveUrl: "https://project.com"
excerpt: "Brief project description for the card."
---

## Overview

Detailed project write-up goes here...

### Technical Deep Dive

Architecture, challenges, solutions...
```

Set `featured: true` to show the project on the homepage.

### Updating Personal Info

Edit `content/site.ts`:

```typescript
export const site = {
  name: "Your Name",
  title: "Your Title/Tagline",
  description: "Brief bio or value proposition",
  url: "https://yoursite.com",
  email: "you@example.com",
  socials: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourprofile",
    x: "https://x.com/yourhandle"
  }
}
```

### Updating Work Experience

Edit `content/experience.ts`:

```typescript
export const experience: ExperienceItem[] = [
  {
    company: "Company Name",
    role: "Your Role",
    startDate: "2023-06",
    endDate: "Present",
    location: "Location",
    bullets: [
      "Achievement or responsibility 1",
      "Achievement or responsibility 2",
      "Achievement or responsibility 3"
    ]
  },
  // Add more roles...
]
```

## 🎨 Customizing Styles

All styles live in `app/globals.css`. Customize the design system using CSS variables:

```css
:root {
  --fg: #171717;           /* Foreground (text) color */
  --bg: #fafafa;           /* Background color */
  --muted: #737373;        /* Muted text color */
  --border: #e5e5e5;       /* Border color */
  --accent: #0070f3;       /* Accent/link color */
  --radius: 8px;           /* Border radius */
}
```

Dark mode is automatic via `prefers-color-scheme`. Adjust dark mode colors in the `@media (prefers-color-scheme: dark)` block.

## 📊 SEO & Metadata

### Automatic Features

✅ **Sitemap**: Auto-generated at `/sitemap.xml`  
✅ **Robots.txt**: Auto-generated at `/robots.txt`  
✅ **Open Graph**: Configured in `app/layout.tsx`  
✅ **Per-page metadata**: Each page sets custom title/description

### Customizing SEO

Update the base URL in:

1. `content/site.ts` (`url` field)
2. `app/robots.ts` (`sitemap` URL)

Open Graph images: Add `public/og.jpg` for social media previews.

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy (zero configuration needed!)

### Other Platforms

Works on any platform supporting Next.js:

- **Netlify**: Use Next.js plugin
- **Cloudflare Pages**: Supports Next.js
- **Self-hosted**: Use `npm run build && npm start`

### Environment Variables

None required! This portfolio runs entirely on static content.

## 🔧 Maintenance

### Update Dependencies

```bash
npm update
```

### Lint & Format

```bash
npm run lint
```

### Clean Build

```bash
rm -rf .next
npm run build
```

## 📝 Content Workflow

1. **Write** → Create/edit MDX files in `content/`
2. **Preview** → Run `npm run dev` to see changes locally
3. **Commit** → Push to your Git repository
4. **Deploy** → Vercel automatically redeploys (or trigger manually)

That's it! No database migrations, no CMS, no build scripts.

## 🎯 Performance

Out of the box, this portfolio achieves:

- ✅ **100 Lighthouse Score** (with proper images)
- ✅ **Static HTML** (no client-side JS for content)
- ✅ **Fast builds** (< 10 seconds for typical portfolios)
- ✅ **Edge-ready** (works on Vercel Edge Network)

## 🤝 Contributing

Found a bug or want to suggest an improvement?

1. Open an issue describing the problem
2. Fork the repo and make your changes
3. Submit a pull request

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🙋 Questions?

Reach out:

- **Email**: [kallurinishanth0@gmail.com](mailto:kallurinishanth0@gmail.com)
- **GitHub**: [@Nishanth-kalluri](https://github.com/Nishanth-kalluri)
- **LinkedIn**: [nishanth-kalluri](https://linkedin.com/in/nishanth-kalluri)

---

**Built with ❤️ using Next.js**
