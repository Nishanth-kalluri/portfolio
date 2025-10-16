# 🚀 Portfolio Setup Guide

Complete setup instructions for your production-ready portfolio.

## 📋 What You Have

A full-stack portfolio web application with:
- ✅ Next.js 15 (App Router) + TypeScript
- ✅ MongoDB + Prisma ORM
- ✅ NextAuth (GitHub OAuth + Email)
- ✅ shadcn/ui + Tailwind CSS + Dark Mode
- ✅ Blog with MDX, search, tags, pagination
- ✅ Projects showcase
- ✅ Experience timeline
- ✅ Contact form
- ✅ Admin dashboard (CRUD for all content)
- ✅ SEO (metadata, sitemap, robots.txt)
- ✅ Fully responsive design

## 🎯 Setup Steps

### 1. MongoDB Atlas (Required)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a FREE cluster (M0 Sandbox)
3. Create a database user:
   - Database Access → Add New Database User
   - Username: `portfolio_user`
   - Password: Generate a strong password
   - Role: `readWriteAnyDatabase`

4. Whitelist IP:
   - Network Access → Add IP Address
   - For development: `0.0.0.0/0` (allow all)
   - For production: Add your Vercel IPs

5. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your actual password
   - Replace `<dbname>` with `portfolio`

Example:
\`\`\`
mongodb+srv://portfolio_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
\`\`\`

### 2. Update Environment Variables

Edit `.env`:

\`\`\`env
# Paste your MongoDB connection string
DATABASE_URL="mongodb+srv://portfolio_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority"

# Generate a secret (run: openssl rand -base64 32)
NEXTAUTH_SECRET="your-generated-secret-here"

# Your email for admin access
ADMIN_EMAILS="your.email@gmail.com"
\`\`\`

### 3. GitHub OAuth (Optional but Recommended)

1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Click "New OAuth App"
3. Fill in:
   - Application name: `My Portfolio`
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Click "Register application"
5. Copy Client ID and generate Client Secret
6. Add to `.env`:

\`\`\`env
GITHUB_ID="your_client_id"
GITHUB_SECRET="your_client_secret"
\`\`\`

### 4. Initialize Database

\`\`\`bash
# Generate Prisma client
npx prisma generate

# Push schema to MongoDB
npx prisma db push

# Seed with sample data
npm run seed
\`\`\`

This creates:
- Admin user (using your email from ADMIN_EMAILS)
- 3 sample blog posts
- 3 sample projects
- 3 experience entries

### 5. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000

### 6. Access Admin Panel

1. Click "Sign In" (or go to `/auth/signin`)
2. Sign in with GitHub (or your configured email)
3. You'll be automatically upgraded to admin
4. Go to `/admin` to access the dashboard

## 🎨 Customization

### Update Personal Information

#### src/app/page.tsx
Change the hero section:
- Your name
- Title/tagline
- Elevator pitch

#### src/components/header.tsx
- Update the site name/logo

#### src/components/footer.tsx
- Update social links
- Change bio text

#### src/app/about/page.tsx
- Update full bio
- Modify skills list
- Change fun facts

#### src/app/layout.tsx
- Update metadata (title, description, OG image)

### Add Your Resume

Place your PDF resume at: `public/resume.pdf`

### Update Social Links

Search for and replace these placeholders:
- GitHub: `Nishanth-kalluri`
- LinkedIn: `nishanth-kalluri`
- Twitter: `nishanth_kalluri`
- Email: `nishanth@example.com`

## 📝 Adding Content

### Via Admin Dashboard (Recommended)

1. Go to `/admin`
2. Navigate to Posts, Projects, or Experience
3. Click "New" to create content
4. For blog posts:
   - Write in Markdown
   - Add tags for filtering
   - Add cover image URL (use Unsplash)
   - Toggle publish when ready

### Blog Post Markdown Example

\`\`\`markdown
# Your Post Title

## Introduction

Your introduction paragraph...

## Code Example

\`\`\`javascript
console.log("Hello, world!");
\`\`\`

## Conclusion

Wrap it up here.
\`\`\`

## 🚢 Deploy to Vercel

### 1. Push to GitHub

\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
\`\`\`

### 2. Deploy on Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Add environment variables:
   - `DATABASE_URL` (your MongoDB connection string)
   - `NEXTAUTH_URL` (your production URL, e.g., `https://your-portfolio.vercel.app`)
   - `NEXTAUTH_SECRET` (generate a NEW one for production)
   - `GITHUB_ID` (your GitHub OAuth client ID)
   - `GITHUB_SECRET` (your GitHub OAuth client secret)
   - `ADMIN_EMAILS` (your email)

5. Click "Deploy"

### 3. Update GitHub OAuth for Production

1. Go to your GitHub OAuth App settings
2. Update Homepage URL: `https://your-portfolio.vercel.app`
3. Update Callback URL: `https://your-portfolio.vercel.app/api/auth/callback/github`

### 4. After Deployment

Your portfolio is live! 🎉

- Visit `/admin` to sign in and add your real content
- Delete sample posts/projects
- Add your actual work experience and projects

## 🛠️ Common Commands

\`\`\`bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Run production build

# Database
npx prisma studio        # Open database GUI
npx prisma generate      # Generate Prisma client
npx prisma db push       # Push schema changes
npm run seed             # Seed database

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format with Prettier
\`\`\`

## 🐛 Troubleshooting

### "Can't connect to MongoDB"
- Check your connection string
- Verify IP is whitelisted (0.0.0.0/0 for development)
- Confirm database user has correct permissions

### "Not authorized" on /admin
- Make sure your email is in ADMIN_EMAILS
- Sign out and sign in again
- Check database: user role should be "admin"

### OAuth not working
- Verify callback URL matches exactly
- Check CLIENT_ID and CLIENT_SECRET
- Make sure NEXTAUTH_URL is correct

### Build errors
\`\`\`bash
rm -rf .next node_modules
npm install
npx prisma generate
npm run build
\`\`\`

## 📚 Next Steps

1. ✅ Deploy to production
2. ✅ Add your real content
3. ✅ Set up custom domain (optional)
4. ✅ Enable Vercel Analytics
5. ✅ Share your portfolio!

## 💡 Tips

- Use [Unsplash](https://unsplash.com) for free cover images
- Write blog posts regularly to improve SEO
- Share your posts on social media
- Keep your projects updated
- Respond to contact form messages promptly

## 🎯 Features to Add (Optional)

- Newsletter signup
- Comments on blog posts
- View counter for posts
- Dark/light mode toggle in admin
- Image upload for covers (use Cloudinary/S3)
- Search across all content (Algolia)
- Analytics dashboard in admin

---

**Need help?** Check the main README.md or create an issue.

Good luck with your portfolio! 🚀
