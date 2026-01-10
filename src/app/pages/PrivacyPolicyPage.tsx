import React from 'react';
import { Kangaroo } from '../components/ui/Kangaroo';

export const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-[#FAF3E0]/30">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <a href="/" className="flex items-center gap-2 w-fit">
            <div className="w-8 h-8 bg-[#FF6B6B] rounded-lg flex items-center justify-center text-white">
              <Kangaroo className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">Pouch</span>
          </a>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: January 2025</p>

        <div className="prose prose-gray max-w-none space-y-8">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">1. Introduction</h2>
            <p className="text-gray-600 leading-relaxed">
              Welcome to Pouch ("we," "our," or "us"). We are committed to protecting your privacy and ensuring
              you have a positive experience using our financial planning tools. This Privacy Policy explains
              how we collect, use, and safeguard your information when you use our application.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Pouch is designed with privacy at its core. We believe your financial data belongs to you,
              and we've built our app to keep it that way.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">2. Our Privacy-First Approach</h2>
            <p className="text-gray-600 leading-relaxed">
              <strong>Local-First Architecture:</strong> Pouch operates on a local-first principle. Your
              financial calculations, projections, and personal data are processed and stored directly on
              your device. We do not have access to your financial information, income details, or family
              planning data.
            </p>
            <p className="text-gray-600 leading-relaxed">
              <strong>No Account Required:</strong> You can use Pouch's core features without creating an
              account or providing personal information beyond what you choose to enter for your own calculations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">3. Information We Collect</h2>
            <p className="text-gray-600 leading-relaxed"><strong>Information You Provide Voluntarily:</strong></p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>
                <strong>Waitlist Registration:</strong> If you join our waitlist, we collect your email
                address to notify you about product updates and launch information.
              </li>
              <li>
                <strong>Contact Information:</strong> If you contact us for support, we may collect your
                name and email address to respond to your inquiry.
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4"><strong>Information We Do Not Collect:</strong></p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Your income or salary information</li>
              <li>Your financial calculations or projections</li>
              <li>Your family planning details</li>
              <li>Your maternity or parental leave information</li>
              <li>Any data you enter into our calculators</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">4. How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed">The limited information we collect is used solely for:</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Sending you product updates and launch notifications (if you joined our waitlist)</li>
              <li>Responding to your support inquiries</li>
              <li>Improving our services based on aggregated, anonymized usage patterns</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">5. Data Storage and Security</h2>
            <p className="text-gray-600 leading-relaxed">
              <strong>Your Data:</strong> All financial data you enter into Pouch remains on your device.
              We use industry-standard local storage mechanisms to keep your information secure on your device.
            </p>
            <p className="text-gray-600 leading-relaxed">
              <strong>Our Data:</strong> Email addresses collected through our waitlist are stored securely
              using industry-standard encryption and security practices. We use trusted third-party services
              that comply with applicable data protection regulations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">6. Data Sharing</h2>
            <p className="text-gray-600 leading-relaxed">
              We do not sell, trade, or rent your personal information to third parties. We may share your
              email address only with service providers who assist us in operating our waitlist and sending
              communications, and only under strict confidentiality agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">7. Your Rights</h2>
            <p className="text-gray-600 leading-relaxed">You have the right to:</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li><strong>Access:</strong> Request information about the data we hold about you</li>
              <li><strong>Deletion:</strong> Request deletion of your email from our waitlist</li>
              <li><strong>Opt-out:</strong> Unsubscribe from our communications at any time</li>
              <li><strong>Data Portability:</strong> Your local data can be exported from your device at any time</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              To exercise any of these rights, please contact us at privacy@pouch.finance.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">8. Children's Privacy</h2>
            <p className="text-gray-600 leading-relaxed">
              Pouch is designed for adults planning their family finances. We do not knowingly collect
              information from children under 16. If you believe a child has provided us with personal
              information, please contact us immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">9. Changes to This Policy</h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by
              posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">10. Contact Us</h2>
            <p className="text-gray-600 leading-relaxed">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <p className="text-gray-600">
              <strong>Email:</strong> privacy@pouch.finance<br />
              <strong>Company:</strong> Pouch Financial Inc.
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-16">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <p className="text-sm text-gray-400 text-center">
            © 2024 Pouch Financial Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
