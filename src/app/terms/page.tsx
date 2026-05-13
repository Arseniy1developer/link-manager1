import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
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

      {/* Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: May 13, 2026</p>

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing or using Link Manager, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
            <p>
              Link Manager is a link-in-bio service that allows you to create a personalized page with multiple links. We offer both free and paid subscription plans.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Account Registration</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You must be at least 13 years old to use our service</li>
              <li>You must provide accurate and complete information</li>
              <li>You are responsible for maintaining the security of your account</li>
              <li>You are responsible for all activities under your account</li>
              <li>One person or entity may not maintain more than one free account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use</h2>
            <p>You agree NOT to use Link Manager to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Violate any laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Distribute malware, viruses, or harmful code</li>
              <li>Engage in phishing, scams, or fraudulent activities</li>
              <li>Harass, abuse, or harm others</li>
              <li>Distribute spam or unsolicited messages</li>
              <li>Link to illegal content (piracy, drugs, weapons, etc.)</li>
              <li>Link to adult content without age verification</li>
              <li>Impersonate others or misrepresent your identity</li>
              <li>Attempt to bypass our security measures</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Subscription Plans</h2>
            <h3 className="text-xl font-semibold mb-2">5.1 Free Plan</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Up to 3 links</li>
              <li>Basic profile</li>
              <li>Default theme</li>
              <li>Watermark included</li>
            </ul>

            <h3 className="text-xl font-semibold mb-2 mt-4">5.2 Pro Plan ($5/month)</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Unlimited links</li>
              <li>Advanced analytics</li>
              <li>Full customization</li>
              <li>No watermark</li>
              <li>Priority support</li>
            </ul>

            <h3 className="text-xl font-semibold mb-2 mt-4">5.3 Billing</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Pro subscriptions are billed monthly</li>
              <li>Payments are processed securely by Stripe</li>
              <li>You can cancel anytime from your account settings</li>
              <li>No refunds for partial months</li>
              <li>30-day money-back guarantee for first-time subscribers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Content Ownership</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You retain all rights to the content you create</li>
              <li>You grant us a license to display your content as part of the service</li>
              <li>We do not claim ownership of your links, profile, or data</li>
              <li>You are responsible for ensuring you have rights to all content you post</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Service Availability</h2>
            <p>
              We strive for 99.9% uptime but do not guarantee uninterrupted service. We may perform maintenance, updates, or experience outages. We are not liable for any damages resulting from service interruptions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Account Termination</h2>
            <p>We may suspend or terminate your account if you:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Violate these Terms of Service</li>
              <li>Engage in fraudulent activity</li>
              <li>Fail to pay for Pro subscription</li>
              <li>Are inactive for more than 12 months (free accounts)</li>
            </ul>
            <p className="mt-4">
              You may delete your account at any time from Settings. Upon deletion, all your data will be permanently removed within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Intellectual Property</h2>
            <p>
              Link Manager, our logo, and all related trademarks are owned by us. You may not use our branding without permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Disclaimer of Warranties</h2>
            <p>
              THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT WARRANT THAT THE SERVICE WILL BE ERROR-FREE OR UNINTERRUPTED.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Limitation of Liability</h2>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE SERVICE.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">12. Indemnification</h2>
            <p>
              You agree to indemnify and hold us harmless from any claims, damages, or expenses arising from your use of the service or violation of these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">13. Changes to Terms</h2>
            <p>
              We may update these Terms of Service from time to time. We will notify you of significant changes by email or through our service. Continued use after changes constitutes acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">14. Governing Law</h2>
            <p>
              These terms are governed by the laws of [Your Jurisdiction]. Any disputes will be resolved in the courts of [Your Jurisdiction].
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">15. Contact</h2>
            <p>
              If you have questions about these Terms of Service, please contact us at:
            </p>
            <ul className="list-none space-y-2 mt-4">
              <li>Email: legal@linkmanager.com</li>
              <li>Address: [Your Company Address]</li>
            </ul>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-12 mt-20">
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
