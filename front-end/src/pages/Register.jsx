import { useState } from "react"
import { Link } from "react-router-dom"
import { resolveHttpUrl } from "../lib/publicUrls"
import "../styles/Login.css"

const Register = () => {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    })
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [loading, setLoading] = useState(false)

    const authBaseUrl = resolveHttpUrl(import.meta.env.VITE_AUTH_URL, "")

    const handleChange = (event) => {
        const { name, value } = event.target

        setForm((current) => ({
            ...current,
            [name]: value,
        }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError("")
        setSuccess("")

        if (!form.username || !form.email || !form.password) {
            setError("All fields are required")
            return
        }

        if (form.username.trim().length < 2 || form.username.length > 32) {
            setError("Username must be between 2 and 32 characters")
            return
        }

        if (!/^[a-zA-Z0-9_-]+$/.test(form.username)) {
            setError("Username can only contain letters, numbers, _ and -")
            return
        }

        if (form.password.length < 8) {
            setError("Password must be at least 8 characters")
            return
        }

        if (form.password.length > 128) {
            setError("Password is too long (128 characters max)")
            return
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match")
            return
        }

        const emailTrimmed = form.email.trim()
        if (!emailTrimmed.includes("@") || emailTrimmed.startsWith("@") || emailTrimmed.endsWith("@")) {
            setError("Invalid email address")
            return
        }

        setLoading(true)

        try {
            const response = await fetch(`${authBaseUrl}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: form.username,
                    email: form.email,
                    password: form.password,
                }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data?.error ?? "Registration denied")
            }

            setSuccess("Account created successfully. You can now log in.")
            setForm({ username: "", email: "", password: "", confirmPassword: "" })
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-heading">
                    <h2>Sign up</h2>
                    <p className="login-subtitle">Create your player account.</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <label htmlFor="username">Username</label>
                    <input
                        id="username"
                        name="username"
                        type="text"
                        placeholder="username"
                        autoComplete="username"
                        value={form.username}
                        onChange={handleChange}
                    />

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        autoComplete="new-password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <label htmlFor="confirmPassword">Confirm password</label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        autoComplete="new-password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                    />

                    {error && <p className="login-error text-sm">{error}</p>}
                    {success && <p className="login-success text-sm">{success}</p>}

                    <button className="primary-button" type="submit" disabled={loading}>
                        {loading ? "Creating..." : "Create account"}
                    </button>

                    <div className="divider">
                        <span>or</span>
                    </div>

                    <Link className="github-button register-link" to="/login">
                        Already registered? Log in
                    </Link>
                </form>
            </div>
        </div>
    )
}

export default Register
