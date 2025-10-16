# Nishanth Kalluri - Portfolio

Production-ready portfolio built with Next.js 15, TypeScript, MongoDB, Prisma, and NextAuth.

## Quick Start

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and configure
3. Set up MongoDB Atlas and add DATABASE_URL
4. Generate Prisma client: `npx prisma generate`
5. Push schema: `npx prisma db push`
6. Seed database: `npm run seed`
7. Run dev server: `npm run dev`

## Features

- Blog with MDX, search, tags, pagination
- Project showcase with detail pages
- Experience timeline
- Contact form with server actions
- Admin dashboard (CRUD for all content)
- Dark mode
- Full SEO (metadata, sitemap, robots.txt, RSS)
- NextAuth with GitHub OAuth + magic links

## Tech Stack

Next.js 15  TypeScript  MongoDB  Prisma  NextAuth  Tailwind  shadcn/ui  Vercel

## Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run seed` - Seed database
- `npx prisma studio` - Database GUI

See full documentation in source files.
