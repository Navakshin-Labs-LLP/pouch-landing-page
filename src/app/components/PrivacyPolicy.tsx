import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';

interface PrivacyPolicyProps {
  children: React.ReactNode;
}

export const PrivacyPolicy = ({ children }: PrivacyPolicyProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Privacy Policy</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6 text-sm text-gray-600">
            <p className="text-xs text-gray-400">Last updated: January 2025</p>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">1. Introduction</h3>
              <p>
                Welcome to Pouch ("we," "our," or "us"). We are committed to protecting your privacy and ensuring
                you have a positive experience using our financial planning tools. This Privacy Policy explains
                how we collect, use, and safeguard your information when you use our application.
              </p>
              <p>
                Pouch is designed with privacy at its core. We believe your financial data belongs to you,
                and we've built our app to keep it that way.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">2. Our Privacy-First Approach</h3>
              <p>
                <strong>Local-First Architecture:</strong> Pouch operates on a local-first principle. Your
                financial calculations, projections, and personal data are processed and stored directly on
                your device. We do not have access to your financial information, income details, or family
                planning data.
              </p>
              <p>
                <strong>No Account Required:</strong> You can use Pouch's core features without creating an
                account or providing personal information beyond what you choose to enter for your own calculations.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">3. Information We Collect</h3>
              <p><strong>Information You Provide Voluntarily:</strong></p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Waitlist Registration:</strong> If you join our waitlist, we collect your email
                  address to notify you about product updates and launch information.
                </li>
                <li>
                  <strong>Contact Information:</strong> If you contact us for support, we may collect your
                  name and email address to respond to your inquiry.
                </li>
              </ul>
              <p><strong>Information We Do Not Collect:</strong></p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Your income or salary information</li>
                <li>Your financial calculations or projections</li>
                <li>Your family planning details</li>
                <li>Your maternity or parental leave information</li>
                <li>Any data you enter into our calculators</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">4. How We Use Your Information</h3>
              <p>The limited information we collect is used solely for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Sending you product updates and launch notifications (if you joined our waitlist)</li>
                <li>Responding to your support inquiries</li>
                <li>Improving our services based on aggregated, anonymized usage patterns</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">5. Data Storage and Security</h3>
              <p>
                <strong>Your Data:</strong> All financial data you enter into Pouch remains on your device.
                We use industry-standard local storage mechanisms to keep your information secure on your device.
              </p>
              <p>
                <strong>Our Data:</strong> Email addresses collected through our waitlist are stored securely
                using industry-standard encryption and security practices. We use trusted third-party services
                that comply with applicable data protection regulations.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">6. Data Sharing</h3>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your
                email address only with service providers who assist us in operating our waitlist and sending
                communications, and only under strict confidentiality agreements.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">7. Your Rights</h3>
              <p>You have the right to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Access:</strong> Request information about the data we hold about you</li>
                <li><strong>Deletion:</strong> Request deletion of your email from our waitlist</li>
                <li><strong>Opt-out:</strong> Unsubscribe from our communications at any time</li>
                <li><strong>Data Portability:</strong> Your local data can be exported from your device at any time</li>
              </ul>
              <p>
                To exercise any of these rights, please contact us at privacy@pouch.finance.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">8. Children's Privacy</h3>
              <p>
                Pouch is designed for adults planning their family finances. We do not knowingly collect
                information from children under 16. If you believe a child has provided us with personal
                information, please contact us immediately.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">9. Changes to This Policy</h3>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by
                posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">10. Contact Us</h3>
              <p>
                If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <p>
                <strong>Email:</strong> privacy@pouch.finance<br />
                <strong>Company:</strong> Pouch Financial Inc.
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
