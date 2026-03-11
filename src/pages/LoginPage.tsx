import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, GraduationCap, Shield } from 'lucide-react';
import { useApp } from '../hooks/useApp';

export default function LoginPage() {
  const { login } = useApp();
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [name, setName] = useState('');
  const [dept, setDept] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    // Basic validation
    if (tab === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email.');
      return;
    }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    // ✅ Pass name + dept so login() builds the user from typed values
    login(email, role, name, dept);
    setLoading(false);
  };

  const inputStyle = {
    width: '100%', padding: '.85rem 1rem',
    border: '1.5px solid #e5e5e5', borderRadius: '.75rem',
    fontSize: '.9rem', fontFamily: "'Outfit',sans-serif",
    outline: 'none', background: 'white', color: '#0f1f3d',
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-l) 60%, #1e3a5f 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background circles */}
      {[...Array(5)].map((_, i) => (
        <motion.div key={i}
          animate={{ rotate: 360 }}
          transition={{ duration: 20 + i * 5, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 200 + i * 100, height: 200 + i * 100,
            border: '1px solid rgba(232,184,75,.06)', borderRadius: '50%',
            top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          }}
        />
      ))}

      {/* Left panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          justifyContent: 'center', padding: '4rem',
          position: 'relative', zIndex: 1,
        }}
      >
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '3rem', color: 'white', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem' }}>
          Your campus,<br /><span style={{ color: 'var(--gold)' }}>your events.</span>
        </div>
        <p style={{ color: 'rgba(255,255,255,.55)', fontSize: '1rem', lineHeight: 1.8, maxWidth: 380, marginBottom: '2.5rem' }}>
          Discover, register and manage university events all in one place.
        </p>
        {[
          { icon: '📅', text: 'Browse 100+ campus events' },
          { icon: '🎫', text: 'Instant ticket & QR code' },
          { icon: '🔔', text: 'Smart event reminders' },
          { icon: '🌍', text: 'For students from all departments' },
        ].map((item, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '.8rem' }}
          >
            <div style={{ width: 36, height: 36, background: 'rgba(232,184,75,.12)', borderRadius: '.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
              {item.icon}
            </div>
            <span style={{ color: 'rgba(255,255,255,.7)', fontSize: '.9rem' }}>{item.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Right panel — form */}
      <div style={{ width: 480, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ background: 'white', borderRadius: '1.5rem', padding: '2.5rem', width: '100%', boxShadow: '0 24px 80px rgba(0,0,0,.3)' }}
        >
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.8rem', fontWeight: 700, color: 'var(--navy)' }}>
              Uni<span style={{ color: 'var(--gold)' }}>Events</span>
            </div>
            <div style={{ fontSize: '.78rem', color: 'var(--gray-d)', marginTop: '.2rem' }}>Campus Event Platform</div>
          </div>

          {/* Sign In / Sign Up tabs */}
          <div style={{ display: 'flex', background: 'var(--gray)', borderRadius: '3rem', padding: '.3rem', marginBottom: '1.5rem' }}>
            {(['login', 'signup'] as const).map(t => (
              <button key={t} onClick={() => { setTab(t); setError(''); }} style={{
                flex: 1, padding: '.6rem', borderRadius: '3rem', border: 'none',
                background: tab === t ? 'white' : 'transparent',
                fontWeight: tab === t ? 600 : 400, fontSize: '.88rem',
                color: tab === t ? 'var(--navy)' : 'var(--gray-d)',
                boxShadow: tab === t ? '0 2px 8px rgba(0,0,0,.1)' : 'none',
                cursor: 'pointer', transition: 'all .2s', fontFamily: "'Outfit',sans-serif",
              }}>
                {t === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Role selector */}
          <div style={{ display: 'flex', gap: '.8rem', marginBottom: '1.5rem' }}>
            {([
              { r: 'student', label: 'Student', icon: GraduationCap },
              { r: 'admin',   label: 'Admin',   icon: Shield },
            ] as const).map(({ r, label, icon: Icon }) => (
              <button key={r} onClick={() => setRole(r)} style={{
                flex: 1, padding: '.7rem',
                border: `2px solid ${role === r ? 'var(--navy)' : 'var(--gray-m)'}`,
                borderRadius: 'var(--r)',
                background: role === r ? 'var(--navy)' : 'transparent',
                color: role === r ? 'white' : 'var(--gray-d)',
                fontSize: '.85rem', fontWeight: 500,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem',
                cursor: 'pointer', transition: 'all .2s', fontFamily: "'Outfit',sans-serif",
              }}>
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>

          {/* Sign Up extra fields */}
          {tab === 'signup' && (
            <>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gray-d)', display: 'block', marginBottom: '.4rem' }}>
                  Full Name <span style={{ color: 'var(--red)' }}>*</span>
                </label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Anjali Sharma"
                  style={inputStyle}
                />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gray-d)', display: 'block', marginBottom: '.4rem' }}>Department</label>
                <select value={dept} onChange={e => setDept(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="">Select department</option>
                  {['Computer Science','Business','Engineering','Medicine','Arts','Law','Psychology'].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {/* Email */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gray-d)', display: 'block', marginBottom: '.4rem' }}>
              University Email <span style={{ color: 'var(--red)' }}>*</span>
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={15} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-d)' }} />
              <input value={email} onChange={e => setEmail(e.target.value)}
                placeholder="anjali@university.edu" type="email"
                style={{ ...inputStyle, paddingLeft: '2.6rem' }} />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gray-d)', display: 'block', marginBottom: '.4rem' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={15} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-d)' }} />
              <input value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" type={showPass ? 'text' : 'password'}
                style={{ ...inputStyle, paddingLeft: '2.6rem', paddingRight: '2.6rem' }} />
              <button onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--gray-d)', cursor: 'pointer', padding: 0 }}>
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div style={{ background: '#e0525215', border: '1px solid var(--red)', borderRadius: 'var(--r)', padding: '.7rem 1rem', fontSize: '.83rem', color: 'var(--red)', marginBottom: '1rem' }}>
              ⚠️ {error}
            </div>
          )}

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%', padding: '1rem',
              background: loading ? 'var(--gray-m)' : 'var(--navy)',
              color: loading ? 'var(--gray-d)' : 'white',
              border: 'none', borderRadius: '3rem',
              fontSize: '.95rem', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: "'Outfit',sans-serif", transition: 'background .2s',
            }}
          >
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: .8, repeat: Infinity, ease: 'linear' }}
                style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,.3)', borderTopColor: 'white', borderRadius: '50%' }}
              />
            ) : (
              tab === 'login' ? 'Sign In to Campus' : 'Create Account'
            )}
          </motion.button>

          <p style={{ textAlign: 'center', fontSize: '.75rem', color: 'var(--gray-d)', marginTop: '1rem' }}>
            {tab === 'login'
              ? 'No account yet? Click Sign Up above.'
              : 'Already have an account? Click Sign In above.'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
