# 🚀 Quick Commands Reference

## Essential Commands

### Development
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

### Database
```bash
# Push schema to database (create tables)
npm run db:push

# Seed database with demo data
npm run db:seed

# Open Prisma Studio (database GUI)
npm run db:studio

# Generate Prisma Client
npx prisma generate

# Create a migration
npx prisma migrate dev --name your_migration_name

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

### Installation
```bash
# Install all dependencies
npm install

# Install specific package
npm install package-name

# Install dev dependency
npm install -D package-name

# Update all packages
npm update
```

### Useful Commands
```bash
# Check for outdated packages
npm outdated

# Clean install (delete node_modules and reinstall)
rmdir /s /q node_modules
npm install

# Clear Next.js cache
rmdir /s /q .next

# Check TypeScript errors
npx tsc --noEmit

# Format code (if prettier is installed)
npx prettier --write .
```

## Environment Setup

### Generate NextAuth Secret
```powershell
# Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

```bash
# Mac/Linux
openssl rand -base64 32
```

### Create .env file
```bash
copy .env.example .env
```

## Git Commands

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: Link Manager SaaS"
git branch -M main
git remote add origin https://github.com/yourusername/link-manager.git
git push -u origin main
```

### Regular Workflow
```bash
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull

# Create new branch
git checkout -b feature-name

# Switch branch
git checkout main
```

## Deployment Commands

### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Build & Test
```bash
# Test production build locally
npm run build
npm run start

# Check for build errors
npm run build 2>&1 | findstr /i "error"
```

## Database Management

### Backup Database
```bash
# Export database (PostgreSQL)
pg_dump -U username -d linkmanager > backup.sql

# Import database
psql -U username -d linkmanager < backup.sql
```

### Query Database
```bash
# Connect to PostgreSQL
psql -U username -d linkmanager

# Common queries
SELECT * FROM "User";
SELECT * FROM "Link";
SELECT * FROM "ClickEvent";
```

## Troubleshooting Commands

### Fix Common Issues
```bash
# Clear all caches and reinstall
rmdir /s /q node_modules
rmdir /s /q .next
del package-lock.json
npm install

# Regenerate Prisma Client
npx prisma generate

# Reset database and reseed
npm run db:push
npm run db:seed

# Check for port conflicts
netstat -ano | findstr :3000
```

### Debug Mode
```bash
# Run with debug logging
$env:DEBUG="*"; npm run dev

# Check Node version
node --version

# Check npm version
npm --version
```

## Testing

### Manual Testing Checklist
```bash
# 1. Start server
npm run dev

# 2. Test pages
# - http://localhost:3000 (landing)
# - http://localhost:3000/login
# - http://localhost:3000/register
# - http://localhost:3000/dashboard
# - http://localhost:3000/demo

# 3. Test features
# - Register new account
# - Login
# - Add link
# - Reorder links
# - Toggle link visibility
# - View analytics
# - Customize theme
# - View public profile
```

## Performance

### Analyze Bundle Size
```bash
# Build and analyze
npm run build

# Check bundle size
npx @next/bundle-analyzer
```

### Lighthouse Audit
```bash
# Install Lighthouse
npm install -g lighthouse

# Run audit
lighthouse http://localhost:3000 --view
```

## Maintenance

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update all to latest
npm update

# Update Next.js
npm install next@latest react@latest react-dom@latest

# Update Prisma
npm install prisma@latest @prisma/client@latest
```

### Security Audit
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Force fix (may break things)
npm audit fix --force
```

## Useful Aliases (Optional)

Add to your PowerShell profile:

```powershell
# Open profile
notepad $PROFILE

# Add these aliases
function dev { npm run dev }
function build { npm run build }
function studio { npm run db:studio }
function seed { npm run db:seed }
```

## Quick Start Sequence

### First Time Setup
```bash
cd C:\script\link-manager
npm install
copy .env.example .env
# Edit .env with your database URL and secrets
npm run db:push
npm run db:seed
npm run dev
```

### Daily Development
```bash
cd C:\script\link-manager
git pull
npm install  # if package.json changed
npm run dev
```

### Before Committing
```bash
npm run build  # check for errors
npm run lint   # check code quality
git add .
git commit -m "Your message"
git push
```

## Environment Variables Quick Reference

```env
# Required
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="http://localhost:3000"

# Optional
UPLOADTHING_SECRET=""
UPLOADTHING_APP_ID=""
STRIPE_SECRET_KEY=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""
```

## Port Management

### Change Default Port
```bash
# Run on different port
npm run dev -- -p 3001

# Or set in package.json
"dev": "next dev -p 3001"
```

### Kill Process on Port
```bash
# Find process
netstat -ano | findstr :3000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

## Logs & Debugging

### View Logs
```bash
# Development logs
npm run dev

# Production logs
npm run start

# Prisma logs
$env:DEBUG="prisma:*"; npm run dev
```

### Common Log Locations
- Next.js: Console output
- Prisma: Console output
- Database: PostgreSQL logs
- Vercel: Vercel dashboard

## Backup & Restore

### Backup Project
```bash
# Backup database
npm run db:studio  # export data manually

# Backup code
git push

# Backup .env
copy .env .env.backup
```

### Restore Project
```bash
# Restore code
git clone <repo>
npm install

# Restore database
npm run db:push
# Import data via Prisma Studio
```

## Quick Links

- **Local App:** http://localhost:3000
- **Prisma Studio:** http://localhost:5555
- **API Docs:** http://localhost:3000/api
- **Demo Profile:** http://localhost:3000/demo

## Help Commands

```bash
# Next.js help
npx next --help

# Prisma help
npx prisma --help

# npm help
npm help

# Check versions
npm list
```

---

**Pro Tip:** Bookmark this file for quick reference during development!

**Need more help?** Check README.md, INSTALLATION.md, or QUICKSTART.md
