# ⚡ Quick Start Commands

## First Time Setup

\`\`\`bash
# 1. Install dependencies (already done)
npm install

# 2. Configure .env file
# - Add MongoDB connection string
# - Add GitHub OAuth credentials
# - Add your email to ADMIN_EMAILS

# 3. Initialize database
npx prisma generate
npx prisma db push
npm run seed

# 4. Start development server
npm run dev
\`\`\`

## Daily Development

\`\`\`bash
npm run dev              # Start dev server at http://localhost:3000
npx prisma studio        # Open database GUI at http://localhost:5555
\`\`\`

## Database Management

\`\`\`bash
npx prisma studio        # Visual database editor
npx prisma generate      # Regenerate Prisma client
npx prisma db push       # Push schema changes to DB
npm run seed             # Add sample data
\`\`\`

## Code Quality

\`\`\`bash
npm run lint             # Check code quality
npm run format           # Format code with Prettier
\`\`\`

## Production

\`\`\`bash
npm run build            # Build for production
npm start                # Run production build
\`\`\`

## Key URLs

- **Home**: http://localhost:3000
- **Admin**: http://localhost:3000/admin
- **Blog**: http://localhost:3000/blog
- **Projects**: http://localhost:3000/projects
- **Sign In**: http://localhost:3000/auth/signin
- **Prisma Studio**: http://localhost:5555

## Environment Variables

Required in `.env`:
- `DATABASE_URL` - MongoDB connection string
- `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`
- `ADMIN_EMAILS` - Your email for admin access

Optional:
- `GITHUB_ID` - GitHub OAuth client ID
- `GITHUB_SECRET` - GitHub OAuth client secret

## File Locations to Edit

**Personal Info:**
- `src/app/page.tsx` - Home page hero
- `src/app/about/page.tsx` - Full bio
- `src/components/footer.tsx` - Social links
- `public/resume.pdf` - Your resume

**Configuration:**
- `.env` - Environment variables
- `src/app/layout.tsx` - Site metadata

## Deployment Checklist

- [ ] Push code to GitHub
- [ ] Import project in Vercel
- [ ] Add environment variables in Vercel
- [ ] Update NEXTAUTH_URL to production URL
- [ ] Update GitHub OAuth callback URL
- [ ] Deploy!
- [ ] Sign in and add your content

## Common Tasks

**Add blog post:**
1. Go to `/admin`
2. Click "Posts" → "New Post"
3. Write content in Markdown
4. Publish!

**Add project:**
1. Go to `/admin`
2. Click "Projects" → "New Project"
3. Fill in details
4. Save!

**View messages:**
1. Go to `/admin`
2. Click "Messages"
3. Mark as handled

## Getting Help

- Check `SETUP.md` for detailed instructions
- Check `BUILD_SUMMARY.md` for architecture overview
- Check `README.md` for project description

## Useful Links

- MongoDB Atlas: https://cloud.mongodb.com
- GitHub OAuth: https://github.com/settings/developers
- Vercel: https://vercel.com
- Unsplash (images): https://unsplash.com

---

**Pro tip:** Keep this file open in a split pane while developing!
