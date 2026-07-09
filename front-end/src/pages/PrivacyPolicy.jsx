import "../styles/Legal.css"

const SECTIONS = [
  {
    title: "1. Data We Collect",
    content: [
      {
        subtitle: "Account Data",
        text: "When you register, we collect your username, email address, and a hashed password (bcrypt). If you sign in with GitHub, we retrieve your GitHub ID, public username, and avatar.",
      },
      {
        subtitle: "Game Data",
        text: "Each game generates a record containing the table played, round number, result (win, loss, push, blackjack), bet amount, payout, and timestamp. This data forms your game history and is used to generate your statistics.",
      },
      {
        subtitle: "Session Data",
        text: "A JWT access token (15 minutes) and a refresh token (30 days) are issued upon login and stored on the client side. A secure session cookie is used for the GitHub OAuth authentication flow.",
      },
      {
        subtitle: "Technical Data",
        text: "Server logs may contain your IP address, browser user agent, and request timestamps. This information is used solely for security and debugging purposes.",
      },
    ],
  },
  {
    title: "2. How We Use Your Data",
    content: [
      {
        text: "Your data is used exclusively to:",
        list: [
          "Authenticate you and secure your account",
          "Manage your virtual coins and account balance",
          "Display your game history and statistics",
          "Enable the friends feature and allow viewing of friends' statistics",
          "Ensure the security and proper operation of the platform",
        ],
      },
    ],
  },
  {
    title: "3. Data Storage and Security",
    content: [
      {
        text: "All data is stored in PostgreSQL databases hosted on private servers. Communications between your browser and our servers are encrypted using TLS (HTTPS). Communications between our microservices are also encrypted with TLS. Passwords are never stored in plain text—only their bcrypt hashes are stored.",
      },
    ],
  },
  {
    title: "4. Data Sharing",
    content: [
      {
        text: "We do not sell, rent, or share your personal data with third parties. The only information visible to other users is your username, avatar, and game statistics (available only to accepted friends).",
      },
    ],
  },
  {
    title: "5. Data Retention",
    content: [
      {
        text: "Your data is retained for as long as your account remains active. Your game history is kept indefinitely to maintain your statistics. Expired refresh tokens are automatically deleted after 30 days of inactivity.",
      },
    ],
  },
  {
    title: "6. Your Rights",
    content: [
      {
        text: "At any time, you may:",
        list: [
          "View and update your profile information from the Profile page",
          "Delete your account by contacting the project team (see below)",
          "Request an export of your game data",
        ],
      },
    ],
  },
  {
    title: "7. Cookies",
    content: [
      {
        text: "We use a single session cookie (HttpOnly, Secure, SameSite=Lax) solely to secure the GitHub OAuth authentication flow. We do not use tracking or advertising cookies.",
      },
    ],
  },
  {
    title: "8. Contact",
    content: [
      {
        text: "If you have any questions regarding your personal data or wish to exercise your rights, please contact the project team using the contact information provided in the project's repository.",
      },
    ],
  },
]


export default function PrivacyPolicy() {
  return (
    <div className="page-shell">
      <section className="page-card legal-page">
        <div className="legal-header">
          <span className="section-chip">♠ Legal</span>
          <h1 className="page-title">Privacy Policy</h1>
          <p className="page-copy">
            Last updated: June 2026. This policy describes how Luigi Jack collects, uses, and protects your personal data.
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
