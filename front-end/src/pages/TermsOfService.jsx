import "../styles/Legal.css"

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    content: [
      {
        text: "By accessing Luigi Jack and creating an account, you unconditionally agree to these Terms of Use (ToU). If you do not agree to these terms, you may not use the platform.",
      },
    ],
  },
  {
    title: "2. Service Description",
    content: [
      {
        text: "Luigi Jack is a multiplayer Blackjack platform designed for educational and entertainment purposes. It offers:",
        list: [
          "Real-time Blackjack games against other players",
          "A virtual coins system (with no real monetary value)",
          "Game history and personal statistics",
          "A friends system and integrated chat",
        ],
      },
      {
        text: "Luigi Jack is a school project developed as part of the 42 school curriculum. It does not involve real money and is not considered a gambling platform under applicable law.",
      },
    ],
  },
  {
    title: "3. User Account",
    content: [
      {
        subtitle: "Account Creation",
        text: "You may register using an email address and password, or through your GitHub account. You are responsible for the accuracy of the information you provide and for keeping your login credentials confidential.",
      },
      {
        subtitle: "Responsibilities",
        text: "You are solely responsible for all activity carried out through your account. If you believe your account has been compromised, you must notify the team immediately. Only one account per person is permitted.",
      },
      {
        subtitle: "Suspension and Termination",
        text: "The team reserves the right to suspend or delete any account that violates these Terms of Use, engages in abusive behavior, or attempts to cheat.",
      },
    ],
  },
  {
    title: "4. Code of Conduct",
    content: [
      {
        text: "By using Luigi Jack, you agree not to:",
        list: [
          "Attempt to exploit technical vulnerabilities to gain an unfair advantage",
          "Harass, insult, or threaten other users through the chat",
          "Impersonate another player",
          "Automate gameplay or use bots",
          "Attempt to access other users' data",
          "Disrupt the proper operation of the platform",
        ],
      },
    ],
  },
  {
    title: "5. Virtual Coins",
    content: [
      {
        text: "The coins used on Luigi Jack are strictly virtual. They have no monetary value, cannot be exchanged for real money, and cannot be transferred between accounts. Coin balances may be reset without prior notice in cases of confirmed cheating.",
      },
    ],
  },
  {
    title: "6. Intellectual Property",
    content: [
      {
        text: "The Luigi Jack source code is available in the project's repository in accordance with its license. Visual assets, logos, and designs are the property of the project team. You may not reproduce or distribute these materials without prior authorization.",
      },
    ],
  },
  {
    title: "7. Limitation of Liability",
    content: [
      {
        text: "Luigi Jack is provided \"as is,\" without any guarantee of continuous availability or the absence of bugs. The team shall not be held liable for any data loss, service interruption, or malfunction. As this is a school project, maintenance periods and service interruptions may occur without prior notice.",
      },
    ],
  },
  {
    title: "8. Changes to the Terms",
    content: [
      {
        text: "The team reserves the right to modify these Terms of Use at any time. Any changes become effective upon publication on this page. The date of the latest update is displayed at the top of the page. Continued use of the service after such changes constitutes acceptance of the updated terms.",
      },
    ],
  },
  {
    title: "9. Governing Law",
    content: [
      {
        text: "These Terms of Use are governed by French law. In the event of a dispute, the parties will seek an amicable resolution before initiating any legal proceedings.",
      },
    ],
  },
  {
    title: "10. Contact",
    content: [
      {
        text: "If you have any questions regarding these Terms of Use, please contact the project team using the contact information provided in the project's repository.",
      },
    ],
  },
]

export default function TermsOfService() {
  return (
    <div className="page-shell">
      <section className="page-card legal-page">
        <div className="legal-header">
          <span className="section-chip">♠ Legal</span>
          <h1 className="page-title">Terms of Use</h1>
          <p className="page-copy">
            Last updated: June 2026. By using Luigi Jack, you agree to the terms described below.
          </p>
        </div>

        <div className="legal-body">
          {SECTIONS.map((section, i) => (
            <div className="legal-section" key={i}>
              <h2 className="legal-section-title">{section.title}</h2>
              {section.content.map((block, j) => (
                <div key={j} className="legal-block">
                  {block.subtitle && (
                    <h3 className="legal-subtitle">{block.subtitle}</h3>
                  )}
                  {block.text && <p className="legal-text">{block.text}</p>}
                  {block.list && (
                    <ul className="legal-list">
                      {block.list.map((item, k) => (
                        <li key={k}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
