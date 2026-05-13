# Link Manager

A minimalist link-in-bio SaaS platform for creators, freelancers, and businesses. Built with Next.js 15, TypeScript, Prisma, and PostgreSQL.

![Link Manager](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![Prisma](https://img.shields.io/badge/Prisma-5.19-2D3748)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- 🚀 **Lightning Fast Setup** - Create your page in under 2 minutes
- 🎨 **Beautiful Themes** - Customize colors, fonts, button styles, and backgrounds
- 📊 **Simple Analytics** - Track clicks and monitor link performance
- 🔒 **Privacy First** - Your data stays yours
- 📱 **Mobile Responsive** - Perfect on all devices
- 🎯 **Drag & Drop** - Reorder links with ease
- ⚡ **Real-time Preview** - See changes instantly
- 🔐 **Secure Authentication** - Built with NextAuth.js

## Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful UI components
- **Framer Motion** - Smooth animations
- **Recharts** - Analytics charts
- **dnd-kit** - Drag and drop functionality

### Backend
- **Next.js API Routes** - Serverless API
- **Prisma** - Type-safe ORM
- **PostgreSQL** - Reliable database
- **NextAuth.js** - Authentication
- **bcryptjs** - Password hashing
- **Zod** - Schema validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/link-manager.git
cd link-manager
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/linkmanager?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# App Config
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Generate a secure secret for `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

4. **Set up the database**

```bash
# Push schema to database
npm run db:push

# Seed with demo data
npm run db:seed
```

5. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

After seeding, you can log in with:
- **Email**: demo@linkmanager.app
- **Password**: demo123
- **Public Page**: http://localhost:3000/demo

## Project Structure

```
link-manager/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed script
├── public/
│   └── robots.txt             # SEO robots file
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── links/         # Link management
│   │   │   ├── user/          # User profile & theme
│   │   │   └── analytics/     # Analytics endpoints
│   │   ├── dashboard/         # Dashboard pages
│   │   │   ├── analytics/     # Analytics page
│   │   │   ├── settings/      # Settings page
│   │   │   └── page.tsx       # Main dashboard
│   │   ├── [username]/        # Public profile pages
│   │   ├── login/             # Login page
│   │   ├── register/          # Registration page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   └── theme-provider.tsx
│   └── lib/
│       ├── auth.ts            # NextAuth configuration
│       ├── prisma.ts          # Prisma client
│       ├── utils.ts           # Utility functions
│       └── constants.ts       # App constants
├── .env.example               # Environment variables template
├── next.config.js             # Next.js configuration
├── tailwind.config.ts         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:push      # Push schema to database
npm run db:seed      # Seed database with demo data
npm run db:studio    # Open Prisma Studio
```

## Features Breakdown

### 1. Authentication
- Email/password registration and login
- Secure password hashing with bcrypt
- JWT-based sessions
- Protected routes with middleware

### 2. Dashboard
- Overview with stats (total links, clicks, active links)
- Drag-and-drop link reordering
- Add/edit/delete links
- Toggle link visibility
- Real-time click tracking

### 3. Link Management
- Unlimited links (Pro plan)
- Custom icons from Lucide Icons
- Custom button colors
- URL validation
- Active/inactive toggle

### 4. Analytics
- Total clicks overview
- Clicks over time chart (30 days)
- Per-link performance
- Last click timestamp
- Privacy-focused (hashed IPs)

### 5. Theme Customization
- Light/dark mode
- Custom accent colors
- Button radius options (small, medium, large, full)
- Font family selection (Inter, Mono, Serif)
- Background customization

### 6. Public Profile
- Clean, minimalist design
- Responsive layout
- Custom branding
- Click tracking
- SEO optimized

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Database Options

- **Neon** - Serverless PostgreSQL (recommended)
- **Supabase** - Open-source Firebase alternative
- **Railway** - Simple deployment platform
- **PlanetScale** - MySQL-compatible serverless database

## Pricing Plans

### Free Plan
- Up to 10 links
- Basic themes
- Basic analytics
- Custom username

### Pro Plan ($5/month)
- Unlimited links
- Custom themes
- Advanced analytics
- Custom background
- Priority support

## Roadmap v2.0

- [ ] Custom domains
- [ ] QR code generation
- [ ] Advanced drag-and-drop editor
- [ ] AI-powered bio generation
- [ ] Template marketplace
- [ ] PWA support
- [ ] Multi-language support
- [ ] Affiliate/referral system
- [ ] Email notifications
- [ ] Link scheduling
- [ ] A/B testing
- [ ] Integration with social platforms

## Monetization Ideas

1. **Subscription Plans** - Free and Pro tiers
2. **Custom Domains** - Premium feature ($10/year)
3. **White Label** - Remove branding ($20/month)
4. **Analytics Pro** - Advanced insights ($15/month)
5. **API Access** - For developers ($30/month)
6. **Affiliate Program** - 20% recurring commission

## Marketing Strategy

1. **Product Hunt Launch** - Build community
2. **SEO Optimization** - Rank for "linktree alternative"
3. **Content Marketing** - Blog about creator economy
4. **Social Media** - Share success stories
5. **Influencer Partnerships** - Offer free Pro accounts
6. **Reddit/HackerNews** - Engage with communities
7. **Email Marketing** - Newsletter for creators

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, email support@linkmanager.app or join our Discord community.

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [Prisma](https://www.prisma.io/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

---

Built with ❤️ by the Link Manager team
