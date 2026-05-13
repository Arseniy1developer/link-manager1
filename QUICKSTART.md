# Link Manager - Quick Start Guide

Welcome to Link Manager! This guide will help you get your link-in-bio page up and running in minutes.

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Database

1. Create a PostgreSQL database (locally or use a service like Neon/Supabase)

2. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

3. Update your `.env` file with your database URL:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/linkmanager"
NEXTAUTH_SECRET="run: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
```

4. Push the database schema:
```bash
npm run db:push
```

5. Seed with demo data:
```bash
npm run db:seed
```

### Step 3: Run the App

```bash
npm run dev
```

Visit http://localhost:3000

### Step 4: Try the Demo

Login with:
- Email: `demo@linkmanager.app`
- Password: `demo123`

View the public page: http://localhost:3000/demo

## 📝 Create Your First Account

1. Go to http://localhost:3000/register
2. Fill in your details
3. Choose a unique username (this will be your public URL)
4. Sign up and start adding links!

## 🎨 Customize Your Page

1. Go to Dashboard → Settings
2. Update your profile (name, bio, avatar)
3. Customize theme (colors, fonts, button styles)
4. Save and preview your page

## 🔗 Add Your Links

1. In Dashboard, click "Add Link"
2. Enter title and URL
3. Choose an icon (optional)
4. Drag to reorder
5. Toggle visibility on/off

## 📊 View Analytics

1. Go to Dashboard → Analytics
2. See total clicks
3. View clicks over time
4. Check per-link performance

## 🌐 Share Your Page

Your public page URL: `http://localhost:3000/your-username`

Share this link on:
- Instagram bio
- TikTok bio
- Twitter bio
- Email signature
- Business cards

## 🚢 Deploy to Production

### Option 1: Vercel (Easiest)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Option 2: Other Platforms

Works with:
- Railway
- Render
- Fly.io
- DigitalOcean App Platform

## 🗄️ Database Options

### Development
- Local PostgreSQL
- Docker PostgreSQL

### Production
- **Neon** (recommended) - Free tier available
- **Supabase** - Free tier available
- **Railway** - $5/month
- **PlanetScale** - Free tier available

## 🔧 Common Issues

### Database Connection Error
- Check your DATABASE_URL is correct
- Ensure PostgreSQL is running
- Verify database exists

### NextAuth Error
- Generate a new NEXTAUTH_SECRET: `openssl rand -base64 32`
- Check NEXTAUTH_URL matches your domain

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Run `npm run build` to check for errors

## 📚 Next Steps

1. Read the full README.md
2. Explore the codebase
3. Customize the landing page
4. Add your own features
5. Deploy to production

## 💡 Tips

- Use the demo account to test features
- Check Prisma Studio to view database: `npm run db:studio`
- Use the drag-and-drop to reorder links
- Toggle links on/off without deleting them
- Check analytics regularly to see what's working

## 🆘 Need Help?

- Check the README.md for detailed documentation
- Review the code comments
- Open an issue on GitHub
- Join our Discord community

Happy linking! 🎉
