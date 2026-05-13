# Link Manager - Project Structure

## 📁 Directory Overview

```
link-manager/
├── prisma/                    # Database
│   ├── schema.prisma         # Database schema definition
│   └── seed.ts               # Demo data seeding script
│
├── public/                    # Static assets
│   └── robots.txt            # SEO robots configuration
│
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── api/              # API Routes
│   │   │   ├── auth/
│   │   │   │   ├── [...nextauth]/
│   │   │   │   │   └── route.ts      # NextAuth handler
│   │   │   │   └── register/
│   │   │   │       └── route.ts      # User registration
│   │   │   ├── links/
│   │   │   │   ├── route.ts          # GET all links, POST new link
│   │   │   │   ├── [id]/
│   │   │   │   │   └── route.ts      # PATCH/DELETE specific link
│   │   │   │   └── reorder/
│   │   │   │       └── route.ts      # POST reorder links
│   │   │   ├── user/
│   │   │   │   ├── profile/
│   │   │   │   │   └── route.ts      # GET/PATCH user profile
│   │   │   │   └── theme/
│   │   │   │       └── route.ts      # PATCH theme settings
│   │   │   └── analytics/
│   │   │       ├── route.ts          # GET analytics data
│   │   │       └── click/
│   │   │           └── route.ts      # POST track click
│   │   │
│   │   ├── dashboard/        # Protected dashboard pages
│   │   │   ├── page.tsx              # Main dashboard
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx          # Analytics page
│   │   │   └── settings/
│   │   │       └── page.tsx          # Settings page
│   │   │
│   │   ├── [username]/       # Dynamic public profile
│   │   │   └── page.tsx              # Public profile page
│   │   │
│   │   ├── login/
│   │   │   └── page.tsx              # Login page
│   │   ├── register/
│   │   │   └── page.tsx              # Registration page
│   │   │
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Landing page
│   │   ├── sitemap.ts                # Dynamic sitemap
│   │   └── globals.css               # Global styles
│   │
│   ├── components/           # React components
│   │   ├── ui/               # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── switch.tsx
│   │   │   └── avatar.tsx
│   │   └── theme-provider.tsx        # Theme context provider
│   │
│   ├── lib/                  # Utilities and configurations
│   │   ├── auth.ts                   # NextAuth configuration
│   │   ├── prisma.ts                 # Prisma client singleton
│   │   ├── utils.ts                  # Utility functions
│   │   └── constants.ts              # App constants
│   │
│   ├── types/                # TypeScript type definitions
│   │   └── next-auth.d.ts            # NextAuth type extensions
│   │
│   └── middleware.ts         # Next.js middleware (auth protection)
│
├── .env.example              # Environment variables template
├── .gitignore               # Git ignore rules
├── .editorconfig            # Editor configuration
├── .eslintrc.json           # ESLint configuration
├── components.json          # shadcn/ui configuration
├── next.config.js           # Next.js configuration
├── postcss.config.js        # PostCSS configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
├── README.md                # Main documentation
└── QUICKSTART.md            # Quick start guide
```

## 🗂️ Key Files Explained

### Database Layer

**`prisma/schema.prisma`**
- Defines database models: User, Link, ClickEvent, Account, Session
- Configures PostgreSQL connection
- Sets up relations and indexes

**`prisma/seed.ts`**
- Creates demo user and links
- Generates sample analytics data
- Useful for testing and development

### API Layer

**`src/app/api/auth/`**
- `[...nextauth]/route.ts` - NextAuth.js handler
- `register/route.ts` - User registration endpoint

**`src/app/api/links/`**
- `route.ts` - List and create links
- `[id]/route.ts` - Update and delete specific link
- `reorder/route.ts` - Reorder links via drag-and-drop

**`src/app/api/user/`**
- `profile/route.ts` - Get and update user profile
- `theme/route.ts` - Update theme settings

**`src/app/api/analytics/`**
- `route.ts` - Get analytics data
- `click/route.ts` - Track link clicks

### Frontend Pages

**`src/app/page.tsx`**
- Landing page with hero, features, pricing
- Marketing content
- Call-to-action sections

**`src/app/dashboard/page.tsx`**
- Main dashboard with stats
- Link management with drag-and-drop
- Add/edit/delete links interface

**`src/app/dashboard/analytics/page.tsx`**
- Analytics overview
- Clicks over time chart
- Per-link performance

**`src/app/dashboard/settings/page.tsx`**
- Profile settings (name, bio, avatar)
- Theme customization
- Color and font selection

**`src/app/[username]/page.tsx`**
- Public profile page
- Dynamic route for each user
- Displays active links with custom theme

### Configuration Files

**`src/lib/auth.ts`**
- NextAuth.js configuration
- Credentials provider setup
- JWT and session callbacks

**`src/lib/prisma.ts`**
- Prisma client singleton
- Prevents multiple instances in development

**`src/lib/utils.ts`**
- Utility functions (cn, formatDate, hashIP, etc.)
- Validation helpers

**`src/middleware.ts`**
- Protects dashboard routes
- Redirects unauthenticated users

## 🔄 Data Flow

### User Registration
1. User submits form → `register/page.tsx`
2. POST to `/api/auth/register`
3. Validate data with Zod
4. Hash password with bcrypt
5. Create user in database
6. Redirect to login

### User Login
1. User submits credentials → `login/page.tsx`
2. NextAuth validates via `src/lib/auth.ts`
3. Check password with bcrypt
4. Create JWT session
5. Redirect to dashboard

### Link Management
1. User adds link → `dashboard/page.tsx`
2. POST to `/api/links`
3. Validate and create in database
4. Return new link to frontend
5. Update UI with new link

### Click Tracking
1. User clicks link → `[username]/page.tsx`
2. POST to `/api/analytics/click`
3. Create ClickEvent in database
4. Increment link clicks counter
5. Redirect to target URL

### Analytics
1. User views analytics → `dashboard/analytics/page.tsx`
2. GET from `/api/analytics`
3. Query database for clicks
4. Aggregate by day
5. Display charts and stats

## 🎨 Styling Architecture

### Tailwind CSS
- Utility-first approach
- Custom theme in `tailwind.config.ts`
- CSS variables for theming

### shadcn/ui
- Pre-built accessible components
- Customizable with Tailwind
- Located in `src/components/ui/`

### Theme System
- Light/dark mode support
- Custom accent colors
- Dynamic button radius
- Font family selection
- Background customization

## 🔐 Security Features

1. **Password Hashing** - bcrypt with salt rounds
2. **JWT Sessions** - Secure token-based auth
3. **Protected Routes** - Middleware guards
4. **Input Validation** - Zod schemas
5. **SQL Injection Prevention** - Prisma ORM
6. **XSS Protection** - React escaping
7. **CSRF Protection** - NextAuth built-in

## 📊 Database Schema

### User
- Authentication data
- Profile information
- Theme preferences
- Plan type (free/pro)

### Link
- Title, URL, icon
- Position for ordering
- Active/inactive status
- Click counter
- Custom color

### ClickEvent
- Link reference
- Hashed IP (privacy)
- User agent
- Timestamp
- Referer

## 🚀 Performance Optimizations

1. **Server Components** - Default in Next.js 15
2. **Image Optimization** - Next.js Image component
3. **Code Splitting** - Automatic with Next.js
4. **Database Indexing** - Prisma indexes
5. **Caching** - API route caching
6. **Lazy Loading** - Dynamic imports

## 📱 Responsive Design

- Mobile-first approach
- Tailwind responsive utilities
- Flexible grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

---

This structure provides a solid foundation for a production-ready SaaS application with clear separation of concerns and scalability in mind.
