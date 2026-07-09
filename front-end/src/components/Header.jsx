import { useNavigate, Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { logout as authLogout } from '../auth'
import '../styles/Header.css'

const NAV_PUBLIC  = [
  { to: '/',      label: 'Home'  },
  { to: '/rules', label: 'Rules' },
]

const NAV_AUTH = [
  { to: '/',           label: 'Home'       },
  { to: '/friends',    label: 'Friends'    },
  { to: '/statistics', label: 'Stats'      },
  { to: '/history',    label: 'History'    },
  { to: '/rules',      label: 'Rules'      },
]

function Avatar({ url, username }) {
  if (url) {
    return <img src={url} alt={username} className="hdr-avatar-img" />
  }
  const initial = (username ?? 'J')[0].toUpperCase()
  return <span className="hdr-avatar-initials">{initial}</span>
}

function LogoutIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  )
}

export default function Header() {
  const navigate   = useNavigate()
  const isLoggedIn = !!localStorage.getItem('user_id')
  const [username,  setUsername]  = useState(localStorage.getItem('username') ?? 'Player')
  const [avatarUrl, setAvatarUrl] = useState(localStorage.getItem('avatar_url') || null)

  useEffect(() => {
    const sync = () => {
      setUsername(localStorage.getItem('username') ?? 'Player')
      setAvatarUrl(localStorage.getItem('avatar_url') || null)
    }
    window.addEventListener('profile-updated', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('profile-updated', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const navLinks = isLoggedIn ? NAV_AUTH : NAV_PUBLIC

  function handleLogout() {
    authLogout()  // clears cookies server-side then clears localStorage and redirects
  }

  return (
    <header className="hdr">
      <Link to="/" className="hdr-brand">
        <span className="hdr-brand__suit" aria-hidden="true">♠</span>
        <span className="hdr-brand__text">LUIGI JACK</span>
      </Link>

      <nav className="hdr-nav">
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => isActive ? 'hdr-link hdr-link--active' : 'hdr-link'}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="hdr-right">
        {isLoggedIn ? (
          <>
            <Link to="/profile" className="hdr-user">
              <span className="hdr-avatar">
                <Avatar url={avatarUrl} username={username} />
              </span>
              <span className="hdr-username">{username}</span>
            </Link>
            <button
              className="hdr-logout"
              onClick={handleLogout}
              title="Log out"
              aria-label="Log out"
            >
              <LogoutIcon />
            </button>
          </>
        ) : (
          <>
            <Link to="/login"    className="hdr-auth-link">Log in</Link>
            <Link to="/register" className="btn-primary hdr-register">Sign up</Link>
          </>
        )}
      </div>
    </header>
  )
}
