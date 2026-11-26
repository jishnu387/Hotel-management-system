import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  User,
  Phone,
  Compass,
  ShieldCheck,
  LogOut,
  ArrowRight,
  Heart,
} from 'lucide-react';

import {
  loginUser,
  registerUser,
  logoutUser,
} from '../feature/usersSlice.js';
import Seo from '../components/Seo';

const VIBE_OPTIONS = [
  { id: 'all', label: 'All Stays' },
  { id: 'hills', label: 'Hill Stations' },
  { id: 'beaches', label: 'Beaches & Backwaters' },
  { id: 'city', label: 'City Luxury' },
  { id: 'heritage', label: 'Heritage & Culture' },
];

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const users = useSelector((state) => state.users?.users ?? []);
  const currentUser = useSelector((state) => state.users?.currentUser ?? null);
  const favorites = useSelector((state) => state.hotels?.favorites ?? []);

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('guest');
  const [preferredVibe, setPreferredVibe] = useState('all');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setErrorMsg('Please enter your email address.');
      return;
    }

    const existingUser = users.find(
      (u) => u.email.toLowerCase() === cleanEmail
    );

    if (!existingUser) {
      setErrorMsg(
        'No account found with this email. Switch to Create Account to sign up.'
      );
      return;
    }

    dispatch(loginUser({ email: cleanEmail }));
    navigate('/');
  };

  const handleSignupSubmit = (event) => {
    event.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const alreadyExists = users.some(
      (u) => u.email.toLowerCase() === cleanEmail
    );

    if (alreadyExists) {
      setErrorMsg('An account with this email already exists. Please sign in.');
      return;
    }

    dispatch(
      registerUser({
        fullName: cleanName,
        email: cleanEmail,
        phone,
        role,
        preferredVibe,
      })
    );

    navigate('/');
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    setEmail('');
    setFullName('');
    setPhone('');
    setErrorMsg('');
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at 80% 20%, rgba(212, 163, 106, 0.22), transparent 48%), linear-gradient(160deg, #14110e 0%, #231b13 52%, #110e0b 100%)',
        color: '#faf6ef',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Seo
        title="Member Sign In | StayScape"
        description="Sign in or create your StayScape member account to save favorite stays and personalize your getaway."
      />

      {/* Top Navigation */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '22px 6%',
          borderBottom: '1px solid rgba(212, 163, 106, 0.18)',
        }}
      >
        <Link
          to="/"
          style={{
            fontSize: '1.6rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: '#faf6ef',
            textDecoration: 'none',
          }}
        >
          StayScape<span style={{ color: '#d4a36a' }}>.</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Link
            to="/"
            style={{
              color: 'rgba(250, 246, 239, 0.82)',
              textDecoration: 'none',
              fontSize: '0.9rem',
            }}
          >
            Explore Stays
          </Link>

          <Link
            to="/wishlist"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '8px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(212, 163, 106, 0.35)',
              background: 'rgba(255, 255, 255, 0.06)',
              color: '#faf6ef',
              textDecoration: 'none',
              fontSize: '0.85rem',
            }}
          >
            <Heart size={15} color="#d4a36a" />
            <span>Wishlist</span>
            <span
              style={{
                background: '#d4a36a',
                color: '#181410',
                borderRadius: '999px',
                padding: '1px 8px',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}
            >
              {favorites.length}
            </span>
          </Link>
        </div>
      </header>

      {/* Main Auth Card Container */}
      <section
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '470px',
            borderRadius: '26px',
            padding: '32px 28px',
            background: 'rgba(28, 23, 18, 0.92)',
            border: '1px solid rgba(212, 163, 106, 0.32)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.48)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '6px 12px',
              borderRadius: '999px',
              background: 'rgba(212, 163, 106, 0.14)',
              border: '1px solid rgba(212, 163, 106, 0.28)',
              color: '#e7be8a',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            <Sparkles size={14} />
            StayScape Member Access
          </div>

          {currentUser ? (
            <div>
              <h1 style={{ fontSize: '1.75rem', margin: '0 0 8px' }}>
                Welcome back, {currentUser.fullName}
              </h1>
              <p
                style={{
                  color: 'rgba(250, 246, 239, 0.72)',
                  margin: '0 0 22px',
                  fontSize: '0.92rem',
                }}
              >
                You are currently signed in to your StayScape account.
              </p>

              <div
                style={{
                  padding: '18px',
                  borderRadius: '18px',
                  background: 'rgba(250, 246, 239, 0.05)',
                  border: '1px solid rgba(212, 163, 106, 0.2)',
                  marginBottom: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '0.9rem',
                }}
              >
                <div>
                  <strong style={{ color: '#e7be8a' }}>Email:</strong>{' '}
                  {currentUser.email}
                </div>
                <div>
                  <strong style={{ color: '#e7be8a' }}>Role:</strong>{' '}
                  <span style={{ textTransform: 'capitalize' }}>
                    {currentUser.role}
                  </span>
                </div>
                <div>
                  <strong style={{ color: '#e7be8a' }}>Preferred Vibe:</strong>{' '}
                  <span style={{ textTransform: 'capitalize' }}>
                    {currentUser.preferredVibe}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  style={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '12px 18px',
                    borderRadius: '14px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #e2b47c, #c58f52)',
                    color: '#17120e',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                  }}
                >
                  Continue to Stays
                  <ArrowRight size={17} />
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    border: '1px solid rgba(250, 246, 239, 0.22)',
                    background: 'transparent',
                    color: '#faf6ef',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 style={{ fontSize: '1.8rem', margin: '0 0 8px' }}>
                {mode === 'login' ? 'Sign in to StayScape' : 'Create your account'}
              </h1>
              <p
                style={{
                  color: 'rgba(250, 246, 239, 0.72)',
                  margin: '0 0 22px',
                  fontSize: '0.92rem',
                }}
              >
                {mode === 'login'
                  ? 'Access your saved stays and curated getaway preferences.'
                  : 'Join StayScape to curate your favorite stays and travel vibes.'}
              </p>

              {/* Mode Switcher */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                  padding: '5px',
                  borderRadius: '14px',
                  background: 'rgba(15, 12, 9, 0.75)',
                  border: '1px solid rgba(212, 163, 106, 0.2)',
                  marginBottom: '20px',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                  }}
                  style={{
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    background:
                      mode === 'login'
                        ? 'linear-gradient(135deg, #e2b47c, #c58f52)'
                        : 'transparent',
                    color:
                      mode === 'login' ? '#17120e' : 'rgba(250, 246, 239, 0.75)',
                  }}
                >
                  Sign In
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMsg('');
                  }}
                  style={{
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    background:
                      mode === 'signup'
                        ? 'linear-gradient(135deg, #e2b47c, #c58f52)'
                        : 'transparent',
                    color:
                      mode === 'signup' ? '#17120e' : 'rgba(250, 246, 239, 0.75)',
                  }}
                >
                  Create Account
                </button>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  style={{
                    padding: '11px 14px',
                    borderRadius: '12px',
                    background: 'rgba(220, 38, 38, 0.16)',
                    border: '1px solid rgba(248, 113, 113, 0.45)',
                    color: '#fecaca',
                    fontSize: '0.84rem',
                    marginBottom: '16px',
                  }}
                >
                  {errorMsg}
                </div>
              )}

              <form
                onSubmit={mode === 'login' ? handleLoginSubmit : handleSignupSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
              >
                {mode === 'signup' && (
                  <div>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: '#e7be8a',
                        marginBottom: '6px',
                      }}
                    >
                      <User size={15} />
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      style={{
                        width: '100%',
                        padding: '11px 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(212, 163, 106, 0.28)',
                        background: 'rgba(15, 12, 9, 0.7)',
                        color: '#faf6ef',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                )}

                <div>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      color: '#e7be8a',
                      marginBottom: '6px',
                    }}
                  >
                    <Mail size={15} />
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1px solid rgba(212, 163, 106, 0.28)',
                      background: 'rgba(15, 12, 9, 0.7)',
                      color: '#faf6ef',
                      fontSize: '0.92rem',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                {mode === 'signup' && (
                  <>
                    <div>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '0.84rem',
                          fontWeight: 600,
                          color: '#e7be8a',
                          marginBottom: '6px',
                        }}
                      >
                        <Phone size={15} />
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '11px 14px',
                          borderRadius: '12px',
                          border: '1px solid rgba(212, 163, 106, 0.28)',
                          background: 'rgba(15, 12, 9, 0.7)',
                          color: '#faf6ef',
                          fontSize: '0.92rem',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <label
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            color: '#e7be8a',
                            marginBottom: '6px',
                          }}
                        >
                          <ShieldCheck size={14} />
                          Account Role
                        </label>
                        <select
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          style={{
                            width: '100%',
                            padding: '10px 12px',
                            borderRadius: '12px',
                            border: '1px solid rgba(212, 163, 106, 0.28)',
                            background: '#18130f',
                            color: '#faf6ef',
                            fontSize: '0.88rem',
                          }}
                        >
                          <option value="guest">Guest</option>
                          <option value="host">Host</option>
                        </select>
                      </div>

                      <div>
                        <label
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            color: '#e7be8a',
                            marginBottom: '6px',
                          }}
                        >
                          <Compass size={14} />
                          Favorite Vibe
                        </label>
                        <select
                          value={preferredVibe}
                          onChange={(e) => setPreferredVibe(e.target.value)}
                          style={{
                            width: '100%',
                            padding: '10px 12px',
                            borderRadius: '12px',
                            border: '1px solid rgba(212, 163, 106, 0.28)',
                            background: '#18130f',
                            color: '#faf6ef',
                            fontSize: '0.88rem',
                          }}
                        >
                          {VIBE_OPTIONS.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  style={{
                    marginTop: '6px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '13px 18px',
                    borderRadius: '14px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #e2b47c, #c58f52)',
                    color: '#17120e',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    boxShadow: '0 10px 24px rgba(197, 143, 82, 0.28)',
                  }}
                >
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={17} />
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default LoginPage;