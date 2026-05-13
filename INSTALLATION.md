# 🚀 Installation & Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **PostgreSQL** 14.x or higher ([Download](https://www.postgresql.org/download/))
- **npm** or **yarn** package manager

## Step-by-Step Installation

### 1. Navigate to Project Directory

```bash
cd C:\script\link-manager
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 15
- React 19
- Prisma
- NextAuth.js
- Tailwind CSS
- shadcn/ui components
- And all other dependencies

**Expected time:** 2-3 minutes

### 3. Set Up PostgreSQL Database

#### Option A: Local PostgreSQL

1. Create a new database:
```sql
CREATE DATABASE linkmanager;
```

2. Note your connection details:
   - Host: `localhost`
   - Port: `5432` (default)
   - Username: your PostgreSQL username
   - Password: your PostgreSQL password
   - Database: `linkmanager`

#### Option B: Cloud Database (Recommended for Production)

**Neon (Free Tier Available)**
1. Go to [neon.tech](https://neon.tech)
2. Sign up and create a new project
3. Copy the connection string

**Supabase (Free Tier Available)**
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string (use "Connection pooling" for production)

### 4. Configure Environment Variables

1. Copy the example environment file:
```bash
copy .env.example .env
```

2. Open `.env` and update the values:

```env
# Database - Update with your PostgreSQL connection string
DATABASE_URL="postgresql://username:password@localhost:5432/linkmanager?schema=public"

# NextAuth - Generate a secure secret
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-here"

# App Config
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

3. Generate a secure `NEXTAUTH_SECRET`:

**On Windows (PowerShell):**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**On Mac/Linux:**
```bash
openssl rand -base64 32
```

Copy the generated string and paste it as your `NEXTAUTH_SECRET`.

### 5. Initialize Database

Push the Prisma schema to your database:

```bash
npm run db:push
```

This will create all necessary tables:
- User
- Account
- Session
- VerificationToken
- Link
- ClickEvent

**Expected output:**
```
✔ Generated Prisma Client
✔ Database synchronized
```

### 6. Seed Demo Data (Optional but Recommended)

```bash
npm run db:seed
```

This creates:
- Demo user account
- 6 sample links
- Analytics data for the last 30 days

**Demo credentials:**
- Email: `demo@linkmanager.app`
- Password: `demo123`
- Public page: `http://localhost:3000/demo`

### 7. Start Development Server

```bash
npm run dev
```

**Expected output:**
```
▲ Next.js 15.0.2
- Local:        http://localhost:3000
- Ready in 2.5s
```

### 8. Open in Browser

Visit [http://localhost:3000](http://localhost:3000)

You should see the Link Manager landing page!

## 🎉 First Steps

### Try the Demo Account

1. Go to [http://localhost:3000/login](http://localhost:3000/login)
2. Login with demo credentials:
   - Email: `demo@linkmanager.app`
   - Password: `demo123`
3. Explore the dashboard
4. View the public page: [http://localhost:3000/demo](http://localhost:3000/demo)

### Create Your Own Account

1. Go to [http://localhost:3000/register](http://localhost:3000/register)
2. Fill in your details:
   - Full Name
   - Username (will be your public URL)
   - Email
   - Password (minimum 6 characters)
3. Click "Create account"
4. Login with your new credentials
5. Start adding links!

## 📊 Verify Installation

### Check Database Connection

Open Prisma Studio to view your database:

```bash
npm run db:studio
```

This opens a web interface at `http://localhost:5555` where you can:
- View all tables
- Browse data
- Edit records
- Test queries

### Run Build Test

Ensure everything compiles correctly:

```bash
npm run build
```

If successful, you'll see:
```
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages
```

## 🔧 Troubleshooting

### Issue: Database Connection Error

**Error:** `Can't reach database server`

**Solution:**
1. Verify PostgreSQL is running
2. Check your `DATABASE_URL` in `.env`
3. Test connection:
   ```bash
   npm run db:push
   ```

### Issue: Port 3000 Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**
1. Stop the process using port 3000
2. Or run on a different port:
   ```bash
   npm run dev -- -p 3001
   ```

### Issue: Module Not Found

**Error:** `Cannot find module 'xyz'`

**Solution:**
1. Delete `node_modules` and reinstall:
   ```bash
   rmdir /s /q node_modules
   npm install
   ```

### Issue: Prisma Client Not Generated

**Error:** `@prisma/client did not initialize yet`

**Solution:**
```bash
npx prisma generate
```

### Issue: NextAuth Configuration Error

**Error:** `[next-auth][error][NO_SECRET]`

**Solution:**
1. Ensure `NEXTAUTH_SECRET` is set in `.env`
2. Generate a new secret (see step 4)
3. Restart the dev server

## 📱 Testing on Mobile

To test on your phone:

1. Find your computer's local IP:
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., `192.168.1.100`)

2. Update `.env`:
   ```env
   NEXTAUTH_URL="http://192.168.1.100:3000"
   NEXT_PUBLIC_APP_URL="http://192.168.1.100:3000"
   ```

3. Restart the server

4. On your phone, visit: `http://192.168.1.100:3000`

## 🚀 Production Deployment

### Deploy to Vercel

1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/link-manager.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (your Vercel domain)
   - `NEXT_PUBLIC_APP_URL` (your Vercel domain)
6. Click "Deploy"

### Database for Production

Use a managed PostgreSQL service:
- **Neon** - Serverless, free tier available
- **Supabase** - Free tier with 500MB storage
- **Railway** - $5/month
- **Render** - Free tier available

## 📚 Next Steps

1. **Customize the Landing Page** - Edit `src/app/page.tsx`
2. **Add Your Branding** - Update colors in `tailwind.config.ts`
3. **Configure Email** - Set up email provider for password reset
4. **Add Payment** - Integrate Stripe for Pro plan
5. **Custom Domain** - Point your domain to Vercel
6. **Analytics** - Add Google Analytics or Plausible
7. **Monitoring** - Set up error tracking with Sentry

## 🆘 Getting Help

- **Documentation:** Check `README.md` and `STRUCTURE.md`
- **Database Issues:** Run `npm run db:studio` to inspect data
- **Build Errors:** Check the console output carefully
- **Community:** Join our Discord or open a GitHub issue

## ✅ Installation Checklist

- [ ] Node.js 18+ installed
- [ ] PostgreSQL running
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file configured
- [ ] Database schema pushed (`npm run db:push`)
- [ ] Demo data seeded (`npm run db:seed`)
- [ ] Dev server running (`npm run dev`)
- [ ] Landing page loads at `http://localhost:3000`
- [ ] Can login with demo account
- [ ] Can create new account
- [ ] Can add and manage links
- [ ] Public profile page works
- [ ] Analytics page displays data

## 🎊 Success!

If you've completed all steps, you now have a fully functional link-in-bio SaaS platform running locally!

**What you can do now:**
- Create your personal link page
- Customize the theme
- Add your social media links
- Track clicks and analytics
- Share your page with the world

**Ready for production?**
- Deploy to Vercel
- Set up a custom domain
- Configure email service
- Add payment processing
- Launch and grow! 🚀

---

**Need help?** Open an issue or reach out to the community!
