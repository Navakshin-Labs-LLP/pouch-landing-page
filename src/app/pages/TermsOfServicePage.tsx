import React from 'react';
import { Kangaroo } from '../components/ui/Kangaroo';

export const TermsOfServicePage = () => {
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: January 2025</p>

        <div className="prose prose-gray max-w-none space-y-8">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">1. Acceptance of Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              By accessing or using Pouch ("the App"), provided by Pouch Financial Inc. ("we," "our," or "us"),
              you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms,
              please do not use the App.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">2. Description of Service</h2>
            <p className="text-gray-600 leading-relaxed">
              Pouch is a financial planning tool designed to help parents and expecting parents with:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Maternity and parental leave income calculations</li>
              <li>Baby cost projections and budgeting</li>
              <li>Return-to-work financial planning</li>
              <li>Household income navigation and optimization</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              The App provides calculators, projections, and informational tools to assist with personal
              financial planning. All calculations are performed locally on your device.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">3. Not Financial Advice</h2>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-amber-800 leading-relaxed">
                <strong>Important:</strong> Pouch is an informational and educational tool only. The App does
                not provide financial, tax, legal, or investment advice. The calculations, projections, and
                information provided are for general informational purposes only and should not be relied
                upon as a substitute for professional advice.
              </p>
            </div>
            <p className="text-gray-600 leading-relaxed mt-4">
              You should consult with qualified financial advisors, tax professionals, or other appropriate
              experts before making any financial decisions. We are not responsible for any decisions you
              make based on information provided by the App.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">4. Accuracy of Information</h2>
            <p className="text-gray-600 leading-relaxed">
              While we strive to provide accurate calculations and up-to-date information, we cannot
              guarantee the accuracy, completeness, or reliability of any calculations or content. Tax
              rates, government benefits, and financial regulations vary by jurisdiction and change
              over time. You are responsible for verifying any information relevant to your specific
              situation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">5. User Responsibilities</h2>
            <p className="text-gray-600 leading-relaxed">By using Pouch, you agree to:</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Provide accurate information when using our calculators</li>
              <li>Use the App for lawful purposes only</li>
              <li>Not attempt to reverse engineer, modify, or tamper with the App</li>
              <li>Not use the App to infringe on the rights of others</li>
              <li>Take responsibility for your own financial decisions</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">6. Intellectual Property</h2>
            <p className="text-gray-600 leading-relaxed">
              All content, features, and functionality of the App, including but not limited to text,
              graphics, logos, icons, images, and software, are the exclusive property of Pouch Financial
              Inc. and are protected by international copyright, trademark, and other intellectual property
              laws.
            </p>
            <p className="text-gray-600 leading-relaxed">
              You may not reproduce, distribute, modify, create derivative works of, publicly display,
              or otherwise exploit any of our content without our prior written consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">7. Privacy</h2>
            <p className="text-gray-600 leading-relaxed">
              Your use of the App is also governed by our <a href="/privacy" className="text-[#FF6B6B] hover:underline">Privacy Policy</a>,
              which describes how we handle your information. By using the App, you consent to the practices
              described in our Privacy Policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">8. Disclaimer of Warranties</h2>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed text-sm">
                THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER
                EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY,
                FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
            </div>
            <p className="text-gray-600 leading-relaxed mt-4">
              We do not warrant that the App will be uninterrupted, error-free, or free of viruses or
              other harmful components.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">9. Limitation of Liability</h2>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed text-sm">
                TO THE FULLEST EXTENT PERMITTED BY LAW, POUCH FINANCIAL INC. SHALL NOT BE LIABLE FOR ANY
                INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS
                OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL,
                OR OTHER INTANGIBLE LOSSES.
              </p>
            </div>
            <p className="text-gray-600 leading-relaxed mt-4">This limitation applies to damages resulting from:</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Your use or inability to use the App</li>
              <li>Any errors or inaccuracies in calculations or content</li>
              <li>Any financial decisions made based on information from the App</li>
              <li>Unauthorized access to or alteration of your data</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">10. Indemnification</h2>
            <p className="text-gray-600 leading-relaxed">
              You agree to indemnify and hold harmless Pouch Financial Inc. and its officers, directors,
              employees, and agents from any claims, damages, losses, liabilities, and expenses (including
              legal fees) arising from your use of the App or violation of these Terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">11. Changes to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify users of any material
              changes by updating the "Last updated" date. Your continued use of the App after such changes
              constitutes your acceptance of the new Terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">12. Termination</h2>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to terminate or suspend your access to the App at our sole discretion,
              without notice, for conduct that we believe violates these Terms or is harmful to other users,
              us, or third parties, or for any other reason.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">13. Governing Law</h2>
            <p className="text-gray-600 leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of the jurisdiction
              in which Pouch Financial Inc. is incorporated, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">14. Severability</h2>
            <p className="text-gray-600 leading-relaxed">
              If any provision of these Terms is found to be unenforceable or invalid, that provision shall
              be limited or eliminated to the minimum extent necessary so that these Terms shall otherwise
              remain in full force and effect.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">15. Contact Information</h2>
            <p className="text-gray-600 leading-relaxed">
              If you have any questions about these Terms, please contact us at:
            </p>
            <p className="text-gray-600">
              <strong>Email:</strong> legal@pouch.finance<br />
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
