import { useState } from 'react';
import { Home, Lock, Mail, ShieldCheck } from 'lucide-react';
import heroImage from '../assets/dashboard-hero.png';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login({ onHome, onLogin, onShowRegister }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onLogin();
  };

  return (
    <main className="login-page">
      <section className="login-visual" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="login-visual-content">
          <div className="login-brand">
            <ShieldCheck size={28} />
            <span>Admin</span>
          </div>
          <h1>Control your business dashboard with confidence.</h1>
          <p>
            Sign in to review revenue, customer activity, operations, and
            priority workflows from one secure workspace.
          </p>
        </div>
      </section>

      <section className="login-panel" aria-label="Login form">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="login-card-header">
            <div>
              <p className="eyebrow">Welcome back</p>
              <h2>Sign in</h2>
            </div>
            <button type="button" className="auth-button" onClick={onHome}>
              <Home size={16} />
              Home
            </button>
          </div>

          <label className={`form-field${errors.email ? ' has-error' : ''}`}>
            <span>Email address</span>
            <div>
              <Mail size={18} />
              <input
                type="email"
                placeholder="admin@example.com"
                value={formData.email}
                onChange={(event) => updateField('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
              />
            </div>
            {errors.email && (
              <small className="field-error" id="login-email-error">
                {errors.email}
              </small>
            )}
          </label>

          <label className={`form-field${errors.password ? ' has-error' : ''}`}>
            <span>Password</span>
            <div>
              <Lock size={18} />
              <input
                type="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={(event) => updateField('password', event.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
              />
            </div>
            {errors.password && (
              <small className="field-error" id="login-password-error">
                {errors.password}
              </small>
            )}
          </label>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <a href="/">Forgot password?</a>
          </div>

          <button type="submit" className="login-button">
            Sign in
          </button>

          <p className="login-note">Use any email and password to preview the dashboard.</p>
          <p className="login-note">
            New here?{' '}
            <button type="button" className="text-button" onClick={onShowRegister}>
              Create account
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
