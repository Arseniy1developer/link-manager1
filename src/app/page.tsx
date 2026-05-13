import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap, BarChart3, Palette, Shield } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Link Manager
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Your links, beautifully organized
          </h1>
          <p className="text-xl text-muted-foreground">
            A minimalist link-in-bio service for creators, freelancers, and businesses.
            No clutter, no upsells. Just your links, your way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Start for Free <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything you need, nothing you don't
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Zap className="h-6 w-6" />}
              title="Lightning Fast"
              description="Set up your page in under 2 minutes. No complicated setup."
            />
            <FeatureCard
              icon={<Palette className="h-6 w-6" />}
              title="Beautiful Themes"
              description="Customize colors, fonts, and button styles to match your brand."
            />
            <FeatureCard
              icon={<BarChart3 className="h-6 w-6" />}
              title="Simple Analytics"
              description="Track clicks and see what's working. No overwhelming dashboards."
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="Privacy First"
              description="Your data is yours. We don't sell or share your information."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Simple, transparent pricing
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <PricingCard
              name="Free"
              price="$0"
              period="forever"
              features={[
                'Up to 3 links',
                'Basic profile',
                'Default theme',
              ]}
              cta="Get Started"
              href="/register"
            />
            <PricingCard
              name="Pro"
              price="$5"
              period="per month"
              features={[
                'Unlimited links',
                'Advanced analytics',
                'Full customization',
                'Remove watermark',
                'Priority support',
              ]}
              cta="Upgrade to Pro"
              href="/pricing"
              highlighted
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-6 bg-primary text-primary-foreground rounded-2xl p-12">
          <h2 className="text-3xl font-bold">
            Ready to simplify your links?
          </h2>
          <p className="text-lg opacity-90">
            Join thousands of creators who trust Link Manager
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary">
              Create Your Page <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 Link Manager. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                Terms
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="space-y-3">
      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

function PricingCard({
  name,
  price,
  period,
  features,
  cta,
  href,
  highlighted = false,
}: {
  name: string
  price: string
  period: string
  features: string[]
  cta: string
  href: string
  highlighted?: boolean
}) {
  return (
    <div className={`rounded-2xl p-8 ${highlighted ? 'bg-primary text-primary-foreground ring-2 ring-primary' : 'bg-card border'}`}>
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        <span className={`text-sm ${highlighted ? 'opacity-90' : 'text-muted-foreground'}`}> / {period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2">
            <div className={`h-5 w-5 rounded-full flex items-center justify-center ${highlighted ? 'bg-primary-foreground/20' : 'bg-primary/10'}`}>
              <span className={highlighted ? 'text-primary-foreground' : 'text-primary'}>✓</span>
            </div>
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>
      <Link href={href}>
        <Button className="w-full" variant={highlighted ? 'secondary' : 'default'}>
          {cta}
        </Button>
      </Link>
    </div>
  )
}
