import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import heroImg from "@/assets/training-hero-portrait.jpg";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Punya Ventures" },
      {
        name: "description",
        content: "Punya Ventures Privacy Policy: collection, use and protection of personal and business data.",
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

export default function PrivacyPolicyPage() {
  const handleNavClick = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const section = document.getElementById(hash);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  return (
    <div className="bg-[#F8F4EC] min-h-screen text-[#14233A]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* HERO */}
        <section className="relative">
          <div className="relative h-[460px] sm:h-[520px] lg:h-[600px] overflow-hidden rounded-[2rem]">
            <img
              src={heroImg}
              alt="Premium corporate training and privacy image"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,24,48,0.78)_0%,rgba(10,24,48,0.58)_45%,rgba(10,24,48,0.28)_100%)]" />
            <div className="leaf-shadow absolute inset-0 opacity-60" />

            <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 z-10" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.25)" }}>
                <div className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold">last updated</div>
                <div className="mt-3 text-sm text-[#F3F4F6]">June 3, 2026</div>
                <h1 className="mt-8 font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-[0.95] tracking-tight">
                  Privacy Policy
                </h1>
                <p className="mt-6 text-[17px] sm:text-lg text-[#F3F4F6] max-w-2xl leading-[1.85] font-light">
                  At Punya Ventures, we respect your privacy and are committed to protecting the information you share with us. This Privacy Policy outlines how we collect, use, and safeguard your information when you interact with our website or use our corporate gifting and corporate training services.
                </p>
              </div>

            </div>
          </div>
        </section>

        <section className="sticky top-6 z-20 mt-8">
          <div className="rounded-[1.5rem] bg-white/95 backdrop-blur-xl border border-[#D4A33A]/20 shadow-sm px-4 py-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick("privacy-policy")}
              className="rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#14233A] border border-[#D4A33A] bg-[#FFFFFF] hover:bg-[#F6EFE2] transition"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("terms-and-conditions")}
              className="rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#14233A] border border-[#D4A33A] bg-[#FFFFFF] hover:bg-[#F6EFE2] transition"
            >
              Terms & Conditions
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("refund-exchange-policy")}
              className="rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#14233A] border border-[#D4A33A] bg-[#FFFFFF] hover:bg-[#F6EFE2] transition"
            >
              Refund & Exchange Policy
            </button>
          </div>
        </section>

        <div className="mt-8 space-y-8">
          <ArticleSection num="01" id="privacy-policy" title="Privacy Policy">
            <p className="text-sm leading-relaxed">
              Last Updated: June 3, 2026
            </p>
            <p className="mt-6 text-sm leading-relaxed">
              At Punya Ventures, we respect your privacy and are committed to protecting the information you share with us. This Privacy Policy outlines how we collect, use, and safeguard your information when you interact with our website or use our corporate gifting and corporate training services.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">Information We Collect</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">
              We may collect personal and business information such as your name, company name, email address, phone number, billing or delivery details, and any information voluntarily provided through inquiries, registrations, or service requests. We may also collect limited technical information, such as IP addresses and website usage data.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">How We Use Your Information</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">
              The information collected is used to respond to inquiries, process orders, deliver corporate gifting solutions, organize training programs, provide customer support, process payments, and improve our services and website experience.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">Information Sharing</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">
              Punya Ventures does not sell, rent, or trade personal information. However, we may share necessary information with trusted third parties such as logistics partners, payment processors, trainers, and technology providers solely for the purpose of delivering our services. Information may also be disclosed if required by law.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">Data Security</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">
              We take reasonable measures to protect your information from unauthorized access, misuse, alteration, or disclosure. While we strive to maintain secure systems, no method of data transmission or storage can be guaranteed to be completely secure.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">Cookies and Website Usage</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">
              Our website may use cookies and similar technologies to improve functionality, analyze website traffic, and enhance user experience. By using our website, you consent to the use of such technologies.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">Changes to This Policy</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">
              Punya Ventures reserves the right to update this Privacy Policy at any time. Any changes will be posted on this page and will become effective immediately upon publication.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">Contact Us</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">
              If you have any questions regarding this Privacy Policy or the way your information is handled, please contact us at:
            </p>
            <div className="mt-4 text-sm leading-relaxed text-[#334155]">
              Punya Ventures
              <br />
              Email: <a className="text-[#14233A] underline" href="mailto:info@punyaventures.com">info@punyaventures.com</a>
            </div>
          </ArticleSection>

          <ArticleSection num="02" id="terms-and-conditions" title="Terms & Conditions">
            <p className="text-sm leading-relaxed">
              Effective Date: [Insert Date]
            </p>
            <p className="mt-6 text-sm leading-relaxed text-[#334155]">
              Welcome to Punya Ventures. These Terms and Conditions ("Terms", "Agreement") constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you", "user", "client") and Punya Ventures ("we", "us", "our"), concerning your access to and use of our website, as well as any other media form, media channel, mobile website, or mobile application related, linked, or otherwise connected thereto, including the procurement of our corporate gifting solutions and professional training services.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">
              By accessing our website or engaging our services, you acknowledge that you have read, understood, and agree to be bound by all of these Terms and Conditions. If you do not agree with all of these Terms, then you are expressly prohibited from using the site and our services, and you must discontinue use immediately.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">1. Definitions and Interpretation</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">For the purposes of these Terms:</p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>"Services" refers collectively to the provision of corporate gifting solutions, product catalogues, corporate milestone kits, customized merchandise, and professional training programs (both virtual and in-person) offered by Punya Ventures.</li>
              <li>"Content" refers to text, graphics, user interfaces, visual interfaces, photographs, trademarks, logos, sounds, music, artwork, software, and computer code contained on the website.</li>
              <li>"Bulk Orders" refers to commercial corporate gifting purchases involving large volumes, custom branding, or tailored corporate procurement agreements.</li>
            </ul>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">2. Eligibility and User Representations</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">By using this website and our Services, you represent and warrant that:</p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>You have the legal capacity and you agree to comply with these Terms and Conditions.</li>
              <li>You are at least 18 years of age.</li>
              <li>If you are accessing the website or procuring Services on behalf of a corporate entity, company, or organization, you warrant that you possess the full legal authority to bind that entity to these Terms.</li>
              <li>All registration and billing information you submit will be true, accurate, current, and complete.</li>
              <li>You will maintain the accuracy of such information and promptly update it as necessary.</li>
              <li>Your use of the website and Services will not violate any applicable law or regulation under Indian jurisdiction.</li>
            </ul>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">3. Account Registration and Security</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">To access certain features of our platform, place bulk orders, or access digital training materials, you may be required to register an account.</p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li><strong>Confidentiality:</strong> You are entirely responsible for maintaining the confidentiality of your account credentials, including your username and password.</li>
              <li><strong>Activity Ownership:</strong> You agree to accept responsibility for all activities, transactions, and communications that occur under your account.</li>
              <li><strong>Unauthorized Use:</strong> You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.</li>
              <li><strong>Account Termination:</strong> We reserve the right to refuse service, terminate accounts, or edit content at our sole discretion if we suspect fraudulent, illegal, or unauthorized activity.</li>
            </ul>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">4. Intellectual Property Rights</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">Unless otherwise indicated, the website, the Content, and all training materials provided to clients are our proprietary property.</p>

            <h4 className="mt-6 text-xl font-semibold text-[#14233A]">4.1. Website Content</h4>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">All text, graphics, layouts, product designs, catalogue structures, and logos on the website are protected by copyright, trademark, and other intellectual property laws of India and international treaties. You may not copy, reproduce, aggregate, republish, upload, post, publicly display, encode, translate, transmit, distribute, sell, license, or otherwise exploit any part of the site without our express prior written permission.</p>

            <h4 className="mt-6 text-xl font-semibold text-[#14233A]">4.2. Training Materials and Curriculum</h4>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">All intellectual property rights in or arising out of the corporate training programs, including modules, slide decks, frameworks, case studies, digital materials, and exercises, remain the exclusive property of Punya Ventures.</p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li><strong>Limited License:</strong> Clients and enrolled participants are granted a limited, non-exclusive, non-transferable, revocable license to use the training materials for internal corporate or personal educational purposes only.</li>
              <li><strong>Prohibitions:</strong> You are strictly prohibited from reselling, sub-licensing, distributing, sharing outside the enrolled organization, or creating derivative works from our training content.</li>
            </ul>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">5. Pricing, Orders, and Payment Terms</h3>

            <h4 className="mt-6 text-xl font-semibold text-[#14233A]">5.1. Pricing Accuracy</h4>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">While we make every effort to ensure that pricing on our website and digital catalogues is accurate, errors may occur. Punya Ventures reserves the right to modify prices for gifting solutions or training courses at any time without prior notice.</p>

            <h4 className="mt-6 text-xl font-semibold text-[#14233A]">5.2. Bulk Gifting Quotations</h4>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">Prices provided in a customized commercial quotation are valid strictly for the period specified within that document. Unless otherwise stated, listed prices are exclusive of applicable statutory taxes, including Goods and Services Tax (GST), and shipping/logistical costs, which will be detailed separately during checkout or on the final invoice.</p>

            <h4 className="mt-6 text-xl font-semibold text-[#14233A]">5.3. Payment Terms and Milestones</h4>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>For bulk corporate gifting and enterprise training packages, work will commence only upon receipt of the designated upfront advance payment as outlined in your specific proforma invoice or service level agreement.</li>
              <li>Remaining milestone payments or balances must be cleared within the agreed-upon net days specified on the final tax invoice.</li>
              <li>Failure to adhere to payment schedules may result in immediate suspension of order processing, delay in gift delivery, or cancellation of scheduled training sessions.</li>
            </ul>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">6. Service Specific Provisions</h3>

            <h4 className="mt-6 text-xl font-semibold text-[#14233A]">6.1. Corporate Gifting Solutions</h4>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li><strong>Product Variation:</strong> Due to the custom nature of corporate gifting, slight variations in color, texture, and finish may occur between digital catalogue images and the final delivered physical goods.</li>
              <li><strong>Proof Approval:</strong> For custom-branded or personalized merchandise, Punya Ventures will provide a digital sample proof for client approval. Once the client provides written or digital sign-off on the proof, Punya Ventures is not liable for any errors relating to logos, spelling, layout, or color matching.</li>
            </ul>

            <h4 className="mt-6 text-xl font-semibold text-[#14233A]">6.2. Corporate Training Services</h4>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li><strong>Deliverables:</strong> Training sessions will be executed according to the scope, dates, and hours outlined in the final confirmation contract.</li>
              <li><strong>Participant Data:</strong> The client is responsible for ensuring that all employee or participant details provided for registration are accurate to guarantee proper digital access and certification issuance.</li>
            </ul>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">7. Limitation of Liability</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">To the maximum extent permitted by applicable law, in no event shall Punya Ventures, its directors, employees, partners, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation:</p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>Loss of profits, revenue, data, goodwill, or other intangible losses.</li>
              <li>Any damages resulting from your access to, use of, or inability to access or use our Services.</li>
              <li>Any conduct or content of any third party on the website.</li>
              <li>Any physical product defects or delivery delays caused by external courier partners or logistics networks.</li>
              <li>The business outcomes, organizational changes, or financial impact resulting from the application of knowledge acquired during our corporate training courses.</li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">Our total aggregate liability for any claims arising out of or relating to these Terms or our Services shall not exceed the total amount paid by you to Punya Ventures for the specific order or service giving rise to the dispute.</p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">8. Indemnification</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">You agree to defend, indemnify, and hold harmless Punya Ventures, its subsidiaries, affiliates, and their respective officers, agents, partners, and employees, from and against any loss, damage, liability, claim, or demand, including reasonable attorneys' fees, made by any third party due to or arising out of:</p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>Your use of the website or Services.</li>
              <li>A breach of these Terms and Conditions.</li>
              <li>Any breach of your representations and warranties set forth in these Terms.</li>
              <li>Your violation of the rights of a third party, including but not limited to intellectual property rights.</li>
              <li>Any overt harmful act toward any other user of the website or participant in our training services.</li>
            </ul>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">9. Force Majeure</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">Punya Ventures shall not be held responsible or liable for any failure or delay in the performance of its obligations hereunder if such failure or delay is caused by events, circumstances, or causes beyond its reasonable control. This includes, but is not limited to: acts of God, natural disasters, floods, fires, earthquakes, pandemics, epidemics, government mandates, strikes, labor disputes, war, riots, civil unrest, cyber-attacks, utility failures, or severe supply chain disruptions affecting packaging or raw materials.</p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">10. Governing Law and Jurisdiction</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">These Terms and Conditions, and your relationship with Punya Ventures, shall be governed by, construed, and enforced in accordance with the laws of the Republic of India.</p>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">Any legal action, suit, or dispute arising out of or in connection with these Terms, the website, or our Services shall be subject to the exclusive jurisdiction of the competent courts located in Visakhapatnam, Andhra Pradesh, India.</p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">11. Amendments to Terms</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">We reserve the right, at our sole discretion, to change, modify, add, or remove portions of these Terms and Conditions at any time. It is your responsibility to check these Terms periodically for changes. Your continued use of the website or engagement of our Services following the posting of changes will mean that you accept and agree to the revised Terms.</p>

            <h3 className="mt-8 text-2xl font-semibold text-[#14233A]">12. Contact Us</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">In order to resolve a complaint regarding the website or our Services, or to receive further information regarding the use of the platform, please contact us at:</p>
          </ArticleSection>

          <ArticleSection num="03" id="refund-exchange-policy" title="Refund & Exchange Policy">
            <h4 className="text-xl font-semibold text-[#14233A]">1. Corporate Gifting Kits & Merchandise</h4>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">Our corporate gifting catalogue features specialized gift kits designed for corporate milestones, festive occasions, and employee appreciation. Because these products often involve bulk procurement and custom branding, our policies reflect the bespoke nature of these orders.</p>

            <h4 className="mt-8 text-xl font-semibold text-[#14233A]">Exchanges and Replacements</h4>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>Damaged or Defective Items: We maintain strict quality control, but if any items in your gift kits arrive damaged or defective during transit, we will offer a free replacement. You must report the issue to our support team within 48 hours of delivery.</li>
              <li>Verification: To process an exchange, please provide photographic or video evidence of the damaged shipping box and the defective item(s).</li>
              <li>Incorrect Deliveries: If you receive an item different from your approved invoice or product catalogue selection, we will arrange for the correct item to be dispatched.</li>
            </ul>

            <h4 className="mt-8 text-xl font-semibold text-[#14233A]">Returns and Refunds</h4>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>Custom and Branded Bulk Orders: Any orders that feature custom company logos, personalized branding, or specific curated modifications are strictly non-refundable and cannot be returned once production has commenced.</li>
              <li>Change of Mind: We do not offer refunds or accept returns for bulk orders due to a change of mind after the final invoice has been approved and the deposit paid.</li>
              <li>Refund Eligibility: Refunds for physical goods are only issued in the rare event that an item is severely damaged, and Punya Ventures is unable to source a suitable replacement. Approved refunds will be credited to the original payment method within 7–10 business days.</li>
            </ul>

            <h4 className="mt-8 text-xl font-semibold text-[#14233A]">2. Corporate Training Services</h4>
            <p className="mt-4 text-sm leading-relaxed text-[#334155]">Our training services involve scheduled instructor time, facility bookings, and proprietary digital resources. The following terms apply to cancellations and refunds for all educational programs.</p>

            <h4 className="mt-8 text-xl font-semibold text-[#14233A]">Cancellations by the Client</h4>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>Early Cancellation (14+ Days): If you cancel a scheduled training program at least 14 days before the start date, you are eligible for a full refund, minus a small administrative processing fee.</li>
              <li>Late Cancellation (7 to 13 Days): Cancellations made between 7 and 13 days prior to the scheduled training will receive a 50% refund.</li>
              <li>Last-Minute Cancellation (&lt; 7 Days): No refunds will be issued for cancellations made less than 7 days before the training commences.</li>
            </ul>

            <h4 className="mt-8 text-xl font-semibold text-[#14233A]">Digital Access and Materials</h4>
            <ul className="mt-4 list-disc list-inside space-y-2 text-sm leading-relaxed text-[#334155]">
              <li>No Refunds After Access: Once participants have been granted access to our proprietary digital training modules, course materials, or assessments, the training is considered "delivered." No refunds will be provided after digital access has been granted, regardless of whether the participant completes the course.</li>
            </ul>

            <h4 className="mt-8 text-xl font-semibold text-[#14233A]">3. How to Request an Exchange or Refund</h4>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155]">
              <p>To initiate a request regarding your gifting order or training enrollment, please follow these steps:</p>
              <ol className="list-decimal list-inside space-y-2">
                <li>Contact Support: Email our team at [Insert Email Address] with the subject line: Refund/Exchange Request - [Your Order/Invoice Number].</li>
                <li>Provide Details: Include a clear description of the issue. For physical goods, attach the required photos or videos of the items. For training, specify the session dates and names of the enrolled participants.</li>
                <li>Review Process: Our team will review your request and respond within 2 business days with the next steps or a resolution.</li>
              </ol>
            </div>
          </ArticleSection>
        </div>
      </main>
    </div>
  );
}

function ArticleSection({ num, id, title, children }: { num: string; id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="rounded-2xl bg-white p-10 shadow-sm border border-[#E8E2D8]">
      <div className="flex items-start gap-6">
        <div className="text-[#D4A33A] font-display text-2xl">{num}</div>
        <div className="flex-1">
          <h3 className="font-display text-3xl text-[#14233A]">{title}</h3>
          <div className="mt-6 text-sm text-[#334155] leading-relaxed">{children}</div>
        </div>
      </div>
    </section>
  );
}

