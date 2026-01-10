import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';

interface TermsOfServiceProps {
  children: React.ReactNode;
}

export const TermsOfService = ({ children }: TermsOfServiceProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Terms of Service</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6 text-sm text-gray-600">
            <p className="text-xs text-gray-400">Last updated: January 2025</p>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">1. Acceptance of Terms</h3>
              <p>
                By accessing or using Pouch ("the App"), provided by Pouch Financial Inc. ("we," "our," or "us"),
                you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms,
                please do not use the App.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">2. Description of Service</h3>
              <p>
                Pouch is a financial planning tool designed to help parents and expecting parents with:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Maternity and parental leave income calculations</li>
                <li>Baby cost projections and budgeting</li>
                <li>Return-to-work financial planning</li>
                <li>Household income navigation and optimization</li>
              </ul>
              <p>
                The App provides calculators, projections, and informational tools to assist with personal
                financial planning. All calculations are performed locally on your device.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">3. Not Financial Advice</h3>
              <p>
                <strong>Important:</strong> Pouch is an informational and educational tool only. The App does
                not provide financial, tax, legal, or investment advice. The calculations, projections, and
                information provided are for general informational purposes only and should not be relied
                upon as a substitute for professional advice.
              </p>
              <p>
                You should consult with qualified financial advisors, tax professionals, or other appropriate
                experts before making any financial decisions. We are not responsible for any decisions you
                make based on information provided by the App.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">4. Accuracy of Information</h3>
              <p>
                While we strive to provide accurate calculations and up-to-date information, we cannot
                guarantee the accuracy, completeness, or reliability of any calculations or content. Tax
                rates, government benefits, and financial regulations vary by jurisdiction and change
                over time. You are responsible for verifying any information relevant to your specific
                situation.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">5. User Responsibilities</h3>
              <p>By using Pouch, you agree to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Provide accurate information when using our calculators</li>
                <li>Use the App for lawful purposes only</li>
                <li>Not attempt to reverse engineer, modify, or tamper with the App</li>
                <li>Not use the App to infringe on the rights of others</li>
                <li>Take responsibility for your own financial decisions</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">6. Intellectual Property</h3>
              <p>
                All content, features, and functionality of the App, including but not limited to text,
                graphics, logos, icons, images, and software, are the exclusive property of Pouch Financial
                Inc. and are protected by international copyright, trademark, and other intellectual property
                laws.
              </p>
              <p>
                You may not reproduce, distribute, modify, create derivative works of, publicly display,
                or otherwise exploit any of our content without our prior written consent.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">7. Privacy</h3>
              <p>
                Your use of the App is also governed by our Privacy Policy, which describes how we handle
                your information. By using the App, you consent to the practices described in our Privacy Policy.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">8. Disclaimer of Warranties</h3>
              <p>
                THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER
                EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY,
                FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
              <p>
                We do not warrant that the App will be uninterrupted, error-free, or free of viruses or
                other harmful components.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">9. Limitation of Liability</h3>
              <p>
                TO THE FULLEST EXTENT PERMITTED BY LAW, POUCH FINANCIAL INC. SHALL NOT BE LIABLE FOR ANY
                INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS
                OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL,
                OR OTHER INTANGIBLE LOSSES, RESULTING FROM:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Your use or inability to use the App</li>
                <li>Any errors or inaccuracies in calculations or content</li>
                <li>Any financial decisions made based on information from the App</li>
                <li>Unauthorized access to or alteration of your data</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">10. Indemnification</h3>
              <p>
                You agree to indemnify and hold harmless Pouch Financial Inc. and its officers, directors,
                employees, and agents from any claims, damages, losses, liabilities, and expenses (including
                legal fees) arising from your use of the App or violation of these Terms.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">11. Changes to Terms</h3>
              <p>
                We reserve the right to modify these Terms at any time. We will notify users of any material
                changes by updating the "Last updated" date. Your continued use of the App after such changes
                constitutes your acceptance of the new Terms.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">12. Termination</h3>
              <p>
                We reserve the right to terminate or suspend your access to the App at our sole discretion,
                without notice, for conduct that we believe violates these Terms or is harmful to other users,
                us, or third parties, or for any other reason.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">13. Governing Law</h3>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the jurisdiction
                in which Pouch Financial Inc. is incorporated, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">14. Severability</h3>
              <p>
                If any provision of these Terms is found to be unenforceable or invalid, that provision shall
                be limited or eliminated to the minimum extent necessary so that these Terms shall otherwise
                remain in full force and effect.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-semibold text-gray-900">15. Contact Information</h3>
              <p>
                If you have any questions about these Terms, please contact us at:
              </p>
              <p>
                <strong>Email:</strong> legal@pouch.finance<br />
                <strong>Company:</strong> Pouch Financial Inc.
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
