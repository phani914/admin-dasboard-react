import { useState } from 'react';
import { Building2, Home, Lock, Mail, ShieldCheck, User } from 'lucide-react';
import heroImage from '../assets/dashboard-hero.png';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Register({ onHome, onLogin, onShowLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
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

    if (!formData.name.trim()) {
      nextErrors.name = 'Full name is required.';
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.company.trim()) {
      nextErrors.company = 'Company name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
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
          <h1>Build your admin workspace in minutes.</h1>
          <p>
            Create an account to organize operations, track customers, and turn
            business activity into clear daily decisions.
          </p>
        </div>
      </section>

      <section className="login-panel" aria-label="Registration form">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="login-card-header">
            <div>
              <p className="eyebrow">Start now</p>
              <h2>Create account</h2>
            </div>
            <button type="button" className="auth-button" onClick={onHome}>
              <Home size={16} />
              Home
            </button>
          </div>

          <label className={`form-field${errors.name ? ' has-error' : ''}`}>
            <span>Full name</span>
            <div>
              <User size={18} />
              <input
                type="text"
                placeholder="Avery Stone"
                value={formData.name}
                onChange={(event) => updateField('name', event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'register-name-error' : undefined}
              />
            </div>
            {errors.name && (
              <small className="field-error" id="register-name-error">
                {errors.name}
              </small>
            )}
          </label>

          <label className={`form-field${errors.company ? ' has-error' : ''}`}>
            <span>Company</span>
            <div>
              <Building2 size={18} />
              <input
                type="text"
                placeholder="Acme Operations"
                value={formData.company}
                onChange={(event) => updateField('company', event.target.value)}
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? 'register-company-error' : undefined}
              />
            </div>
            {errors.company && (
              <small className="field-error" id="register-company-error">
                {errors.company}
              </small>
            )}
          </label>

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
                aria-describedby={errors.email ? 'register-email-error' : undefined}
              />
            </div>
            {errors.email && (
              <small className="field-error" id="register-email-error">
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
                placeholder="Create password"
                value={formData.password}
                onChange={(event) => updateField('password', event.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'register-password-error' : undefined}
              />
            </div>
            {errors.password && (
              <small className="field-error" id="register-password-error">
                {errors.password}
              </small>
            )}
          </label>

          <button type="submit" className="login-button">
            Create account
          </button>

          <p className="login-note">
            Already have an account?{' '}
            <button type="button" className="text-button" onClick={onShowLogin}>
              Sign in
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Register;
