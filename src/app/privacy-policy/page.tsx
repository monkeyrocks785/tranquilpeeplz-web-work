import type { Metadata } from "next";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Tranquil Peeplz collects, uses and protects your personal information.",
};

const SECTIONS = [
  {
    heading: "1. Who we are",
    body: [
      "Tranquil Peeplz is a recruitment and staffing consultancy based in Bangalore, India. This policy explains how we collect, use, store and protect personal information when you visit tranquilpeeplz.com, apply for a role, submit a job posting, or contact us.",
    ],
  },
  {
    heading: "2. Information we collect",
    body: [
      "Information you give us: your name, email address, phone number, resume and career details when you apply for a job or contact us; company and role details when you post a job or enquire about hiring.",
      "Information collected automatically: standard analytics data such as pages visited, browser type and approximate location, used to improve the site.",
    ],
  },
  {
    heading: "3. How we use your information",
    body: [
      "To match candidates with suitable openings and share profiles with prospective employers (with your knowledge).",
      "To respond to enquiries, process job postings and deliver the services you request.",
      "To send career or hiring updates where you have opted in. You can unsubscribe at any time.",
      "To maintain the security and performance of this website.",
    ],
  },
  {
    heading: "4. Sharing your information",
    body: [
      "We do not sell your personal information. We share candidate details only with prospective employers as part of a role you have applied for or been shortlisted for, and with service providers who help us operate this site and our email systems — bound by confidentiality obligations.",
    ],
  },
  {
    heading: "5. Data retention",
    body: [
      "We keep personal information only as long as needed for the purposes described here, or as required by law. You can ask us to delete your data at any time (see below).",
    ],
  },
  {
    heading: "6. Your rights",
    body: [
      "You may request access to, correction of, or deletion of the personal information we hold about you, and you may object to or restrict certain processing. To exercise any of these rights, email us at contact@tranquilpeeplz.com.",
    ],
  },
  {
    heading: "7. Cookies",
    body: [
      "This site uses essential cookies to function and may use analytics cookies to understand how the site is used. You can control cookies through your browser settings.",
    ],
  },
  {
    heading: "8. Security",
    body: [
      "We take reasonable technical and organisational measures to protect your information, including encrypted connections and restricted access to stored data.",
    ],
  },
  {
    heading: "9. Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be published on this page with an updated effective date.",
    ],
  },
  {
    heading: "10. Contact us",
    body: [
      "Questions about this policy or your data? Write to us at #12, MPD Complex, 3rd Floor, 5th Block, Koramangala, Bangalore – 560095, or email contact@tranquilpeeplz.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description="Your trust matters to us. Here's exactly how we handle your information."
      />

      <section className="section-pad">
        <div className="container-site max-w-3xl">
          <p className="lead">Effective date: 1 January 2026</p>

          <div className="mt-10 space-y-10">
            {SECTIONS.map((s) => (
              <div key={s.heading}>
                <h2 className="text-xl">{s.heading}</h2>
                <div className="mt-3 space-y-3">
                  {s.body.map((p) => (
                    <p key={p.slice(0, 40)} className="text-[15px] leading-relaxed text-body">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
