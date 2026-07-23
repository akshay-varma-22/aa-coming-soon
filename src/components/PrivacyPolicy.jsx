import React from 'react'
import { Link } from 'react-router-dom'

const sections = [
  {
    title: '1. Information Collected',
    content: [
      {
        subtitle: 'a. Personal Information',
        text: 'Including but not limited to name, phone number, email address, profile photograph, location details, skills, portfolio, and resume.'
      },
      {
        subtitle: 'b. Account Information',
        text: 'Including username, encrypted password, user preferences, and subscription-related details.'
      },
      {
        subtitle: 'c. Usage Information',
        text: 'Including activity logs, profile views, messages, interactions, and other usage data generated through your use of the Platform.'
      },
      {
        subtitle: 'd. Device and Technical Information',
        text: 'Including device type, IP address, operating system, application version, and related technical identifiers.'
      }
    ]
  },
  {
    title: '2. Use of Information',
    content: [
      {
        text: 'The information collected is used for the following lawful purposes:'
      }
    ],
    bulletPoints: [
      'To create, maintain, and manage user accounts',
      'To display user profiles to relevant recruiters, artists, or other users, subject to privacy settings',
      'To facilitate job matching, collaborations, and professional opportunities',
      'To process payments, subscriptions, and related transactions',
      'To improve the functionality, performance, and features of the Platform',
      'To send notifications, service-related communications, and important updates',
      'To detect, prevent, and address fraud, misuse, or unauthorized activity'
    ]
  },
  {
    title: '3. Disclosure and Sharing of Information',
    content: [
      {
        text: 'Art & Artist does not sell, rent, or trade users’ personal data. Information may be shared only in the following circumstances:'
      }
    ],
    bulletPoints: [
      'With other users of the Platform, in accordance with the privacy controls selected by the user',
      'With third-party service providers engaged for hosting, payment processing, analytics, or operational support, subject to confidentiality obligations',
      'Where disclosure is required under applicable law, regulation, court order, or legal process',
      'Where necessary to protect the rights, safety, security, or property of Art & Artist, its users, or the public.'
    ]
  },
  {
    title: '4. Data Storage and Security',
    content: [
      {
        text: 'We implement reasonable and industry-standard technical and organizational security measures to protect personal data from unauthorized access, loss, misuse, or alteration. User passwords are stored in encrypted form.'
      },
      {
        text: 'Notwithstanding the foregoing, no electronic transmission or storage system can be guaranteed to be completely secure, and Art & Artist does not warrant absolute security of user data.'
      }
    ]
  },
  {
    title: '5. User Rights and Privacy Controls',
    content: [
      {
        text: 'Users have the right to:'
      }
    ],
    bulletPoints: [
      'Access, edit, or update their personal and profile information',
      'Control visibility of their profile and contact permissions',
      'Request a copy of their personal data',
      'Delete their personal data or deactivate/delete their account at any time, subject to applicable legal requirements'
    ]
  },
  {
    title: '6. Cookies and Tracking Technologies',
    content: [
      {
        text: 'Art & Artist may use cookies and similar tracking technologies to enhance user experience, analyze usage patterns, and personalize content. Users may manage cookie preferences through device or browser settings.'
      }
    ]
  },
  {
    title: '7. Children’s Privacy',
    content: [
      {
        text: 'The Platform is not intended for individuals below the age of thirteen (13) years. Art & Artist does not knowingly collect personal data from children. If such data is inadvertently collected, it will be deleted upon becoming aware of the same.'
      }
    ]
  },
  {
    title: '8. Amendments to the Privacy Policy',
    content: [
      {
        text: 'Art & Artist reserves the right to modify or update this Privacy Policy at any time. Any changes shall be notified by posting the updated policy on the Platform and/or website. Continued use of the Platform after such changes constitutes acceptance of the revised policy.'
      }
    ]
  },
  {
    title: '9. Contact Information',
    content: [
      {
        text: 'For any questions, concerns, or requests regarding this Privacy Policy, users may contact us at:'
      },
      {
        text: 'Email: tech@artonym.in'
      }
    ]
  }
]

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#ece9de] px-4 py-10 text-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <Link
          to="/"
          className="w-fit rounded-full border border-gray-300 bg-white/80 px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-black hover:text-white"
        >
          ← Back to Home
        </Link>

        <section className="rounded-[24px] border border-gray-300 bg-white/85 p-8 shadow-lg backdrop-blur-md sm:p-10 lg:p-12">
          <p className="font-courier-regular text-sm uppercase tracking-[0.35em] text-gray-600">
            Privacy Policy
          </p>
          <h1 className="mt-4 font-kugile text-4xl sm:text-5xl">
            Art & Artist App
          </h1>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.25em] text-gray-500">
            Last Updated: 2026
          </p>

          <div className="mt-8 space-y-7 text-base leading-8 text-gray-700">
            <p>
              Art & Artist (“Art & Artist”, “we”, “our” or “us”) is committed to safeguarding the privacy and protection of personal data of its users. This Privacy Policy describes the manner in which we collect, use, store, disclose, and protect information obtained from users who access or use the Art & Artist website and mobile application (“Platform”).
            </p>
            <p>
              By accessing or using the Platform, you acknowledge that you have read, understood, and agreed to the terms of this Privacy Policy.
            </p>

            {sections.map((section, index) => (
              <div key={index} className="rounded-2xl border border-gray-200 bg-[#f8f6ee] p-5 sm:p-6">
                <h2 className="font-kugile text-2xl text-gray-900">{section.title}</h2>

                {section.content.map((item, itemIndex) => (
                  <div key={itemIndex} className="mt-3">
                    {item.subtitle && (
                      <h3 className="font-semibold text-gray-900">{item.subtitle}</h3>
                    )}
                    <p className="mt-1 text-base leading-8 text-gray-700">{item.text}</p>
                  </div>
                ))}

                {section.bulletPoints && (
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-8 text-gray-700">
                    {section.bulletPoints.map((point, bulletIndex) => (
                      <li key={bulletIndex}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default PrivacyPolicy
