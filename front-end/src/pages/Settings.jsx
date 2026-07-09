import { useState, useEffect } from 'react'
import { apiFetch } from '../auth'
import { resolveHttpUrl } from '../lib/publicUrls'

const AUTH_URL = resolveHttpUrl(import.meta.env.VITE_AUTH_URL, '')

export default function Settings() {
  const [profile,  setProfile]  = useState(null)
  const [loading,  setLoading]  = useState(true)
  const [form,     setForm]     = useState({ current_password: '', new_password: '', confirm_password: '' })
  const [saving,   setSaving]   = useState(false)
  const [error,    setError]    = useState('')
  const [success,  setSuccess]  = useState('')

  useEffect(() => {
    apiFetch(`${AUTH_URL}/auth/profile`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => { setProfile(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const change = (field) => (e) => {
    setError('')
    setSuccess('')
    setForm(f => ({ ...f, [field]: e.target.value }))
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (form.new_password !== form.confirm_password) {
      setError('New passwords do not match.')
      return
    }
    if (form.new_password.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const res = await apiFetch(`${AUTH_URL}/auth/profile`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          current_password: form.current_password,
          new_password:     form.new_password,
        }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Error while changing password')
      setSuccess('Password updated successfully.')
      setForm({ current_password: '', new_password: '', confirm_password: '' })
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="page-shell">
        <section className="page-card" style={{ padding: 28 }}>
          <p className="page-copy">Loading…</p>
        </section>
      </div>
    )
  }

  const isLocal = profile?.provider === 'local'

  return (
    <div className="page-shell">
      <section className="page-card" style={{ padding: 28, maxWidth: 520 }}>
        <span className="section-chip">Account</span>
        <h1 className="page-title" style={{ marginTop: 12, marginBottom: 20 }}>Settings</h1>

        {profile && (
          <div style={{ marginBottom: 28, padding: '12px 16px', background: 'rgba(255,255,255,0.04)', borderRadius: 8 }}>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted, #aaa)' }}>Logged in as</p>
            <p style={{ margin: '4px 0 0', fontWeight: 600 }}>{profile.username}</p>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--text-muted, #aaa)', textTransform: 'capitalize' }}>
              {profile.provider === 'github' ? 'GitHub OAuth account' : 'Local account'}
            </p>
          </div>
        )}

        {isLocal ? (
          <>
            <h2 style={{ fontSize: 16, marginBottom: 16 }}>Change password</h2>
            <form onSubmit={handlePasswordChange}>
              <div className="profile-field" style={{ marginBottom: 14 }}>
                <label htmlFor="s-cur-pass" style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>
                  Current password
                </label>
                <input
                  id="s-cur-pass"
                  type="password"
                  value={form.current_password}
                  onChange={change('current_password')}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  required
                  style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)', color: 'inherit', fontSize: 14 }}
                />
              </div>

              <div className="profile-field" style={{ marginBottom: 14 }}>
                <label htmlFor="s-new-pass" style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>
                  New password
                </label>
                <input
                  id="s-new-pass"
                  type="password"
                  value={form.new_password}
                  onChange={change('new_password')}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  minLength={8}
                  required
                  style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)', color: 'inherit', fontSize: 14 }}
                />
              </div>

              <div className="profile-field" style={{ marginBottom: 20 }}>
                <label htmlFor="s-confirm-pass" style={{ display: 'block', marginBottom: 4, fontSize: 13 }}>
                  Confirm new password
                </label>
                <input
                  id="s-confirm-pass"
                  type="password"
                  value={form.confirm_password}
                  onChange={change('confirm_password')}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  minLength={8}
                  required
                  style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)', color: 'inherit', fontSize: 14 }}
                />
              </div>

              {error   && <p role="alert" style={{ color: '#e57373', marginBottom: 12, fontSize: 13 }}>{error}</p>}
              {success && <p role="status" style={{ color: '#81c784', marginBottom: 12, fontSize: 13 }}>{success}</p>}

              <button
                type="submit"
                disabled={saving}
                style={{ padding: '9px 20px', borderRadius: 6, border: 'none', background: 'var(--accent, #c4a882)', color: '#1a1a22', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.7 : 1 }}
              >
                {saving ? 'Saving…' : 'Update password'}
              </button>
            </form>
          </>
        ) : (
          <div style={{ padding: '14px 16px', background: 'rgba(255,255,255,0.04)', borderRadius: 8, fontSize: 14, color: 'var(--text-muted, #aaa)' }}>
            Your password is managed by your GitHub OAuth account and cannot be changed here.
          </div>
        )}

        <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted, #aaa)', margin: 0 }}>
            To update your username, bio, or avatar, go to the{' '}
            <a href="/profile" style={{ color: 'var(--accent, #c4a882)' }}>Profile</a> page.
          </p>
        </div>
      </section>
    </div>
  )
}
