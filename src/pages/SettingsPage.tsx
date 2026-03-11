import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../hooks/useApp';
import { Bell, Shield, User, Palette, Save } from 'lucide-react';

export default function SettingsPage() {
  const { currentUser, setCurrentUser } = useApp();
  const [saved, setSaved] = useState(false);

  // ✅ Always sync profile fields from latest currentUser
  const [profile, setProfile] = useState({
    name:       currentUser.name,
    email:      currentUser.email,
    department: currentUser.department,
    studentId:  currentUser.studentId,
  });

  // ✅ Re-sync whenever currentUser changes (e.g. after login)
  useEffect(() => {
    setProfile({
      name:       currentUser.name,
      email:      currentUser.email,
      department: currentUser.department,
      studentId:  currentUser.studentId,
    });
  }, [currentUser.id]); // only re-run when a different user logs in

  const [prefs, setPrefs] = useState({
    emailReminders: true, pushNotifications: true,
    reminderHours: '24', newsletter: false, twoFactor: false,
    theme: 'light', language: 'English',
  });

  const handleSave = () => {
    setCurrentUser({ ...currentUser, ...profile });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button onClick={onChange} style={{
      width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
      background: value ? 'var(--navy)' : 'var(--gray-m)',
      position: 'relative', transition: 'background .25s', flexShrink: 0,
    }}>
      <motion.div
        animate={{ x: value ? 22 : 2 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        style={{ width: 20, height: 20, borderRadius: '50%', background: 'white', position: 'absolute', top: 2, boxShadow: '0 1px 4px rgba(0,0,0,.2)' }}
      />
    </button>
  );

  const Section = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => (
    <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.8rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)', marginBottom: '1.2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.7rem', marginBottom: '1.4rem' }}>
        <div style={{ width: 36, height: 36, background: 'var(--gray)', borderRadius: '.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={16} style={{ color: 'var(--navy)' }} />
        </div>
        <h3 style={{ fontWeight: 600, fontSize: '1rem' }}>{title}</h3>
      </div>
      {children}
    </div>
  );

  const Row = ({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '.75rem 0', borderBottom: '1px solid var(--gray)' }}>
      <div>
        <div style={{ fontSize: '.9rem', fontWeight: 500 }}>{label}</div>
        {desc && <div style={{ fontSize: '.78rem', color: 'var(--gray-d)' }}>{desc}</div>}
      </div>
      {children}
    </div>
  );

  const profileFields: { label: string; key: keyof typeof profile; readOnly?: boolean }[] = [
    { label: 'Full Name',  key: 'name' },
    { label: 'Email',      key: 'email' },
    { label: 'Department', key: 'department' },
    { label: 'Student ID', key: 'studentId', readOnly: true },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>
        Settings
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', alignItems: 'start' }}>

        {/* ── LEFT ── */}
        <div>
          <Section title="Profile" icon={User}>

            {/* Live preview card */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--gray)', borderRadius: 'var(--r)', marginBottom: '1.4rem' }}>
              <div style={{
                width: 50, height: 50, borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg,var(--gold),var(--gold-d))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: '1.3rem', color: 'var(--navy)',
              }}>
                {/* ✅ Updates live as name field is typed */}
                {profile.name.trim().charAt(0).toUpperCase() || '?'}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '.97rem', color: 'var(--navy)' }}>
                  {profile.name || '—'}
                </div>
                <div style={{ fontSize: '.78rem', color: 'var(--gray-d)', marginTop: '.1rem' }}>
                  {profile.email || '—'}
                </div>
                <div style={{ fontSize: '.72rem', color: 'var(--gray-d)', marginTop: '.1rem' }}>
                  {profile.department || '—'} · {profile.studentId}
                </div>
              </div>
            </div>

            {profileFields.map(f => (
              <div key={f.key} style={{ marginBottom: '1rem' }}>
                <label style={{
                  display: 'block', fontSize: '.72rem', textTransform: 'uppercase',
                  letterSpacing: '.06em', color: 'var(--gray-d)', marginBottom: '.3rem',
                }}>
                  {f.label}
                  {f.readOnly && (
                    <span style={{ marginLeft: '.4rem', fontSize: '.65rem', fontWeight: 400, textTransform: 'none', color: 'var(--gray-d)' }}>
                      (read-only)
                    </span>
                  )}
                </label>
                <input
                  value={profile[f.key]}
                  readOnly={f.readOnly}
                  onChange={e => {
                    if (!f.readOnly) setProfile(p => ({ ...p, [f.key]: e.target.value }));
                  }}
                  style={{
                    width: '100%', padding: '.75rem 1rem',
                    border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)',
                    fontSize: '.9rem', outline: 'none', fontFamily: 'Outfit,sans-serif',
                    background: f.readOnly ? 'var(--gray)' : 'white',
                    color: f.readOnly ? 'var(--gray-d)' : 'var(--navy)',
                    cursor: f.readOnly ? 'not-allowed' : 'text',
                    transition: 'border .2s',
                  }}
                  onFocus={e => { if (!f.readOnly) e.target.style.borderColor = 'var(--navy)'; }}
                  onBlur={e => { e.target.style.borderColor = 'var(--gray-m)'; }}
                />
              </div>
            ))}
          </Section>

          <Section title="Appearance" icon={Palette}>
            <Row label="Theme" desc="Choose your preferred theme">
              <select value={prefs.theme} onChange={e => setPrefs(p => ({ ...p, theme: e.target.value }))}
                style={{ padding: '.4rem .8rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', fontSize: '.85rem', outline: 'none', background: 'white' }}>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto</option>
              </select>
            </Row>
            <Row label="Language" desc="Platform display language">
              <select value={prefs.language} onChange={e => setPrefs(p => ({ ...p, language: e.target.value }))}
                style={{ padding: '.4rem .8rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', fontSize: '.85rem', outline: 'none', background: 'white' }}>
                {['English', 'Spanish', 'French', 'German', 'Arabic', 'Mandarin'].map(l => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </Row>
          </Section>
        </div>

        {/* ── RIGHT ── */}
        <div>
          <Section title="Notifications" icon={Bell}>
            <Row label="Email Reminders" desc="Get reminded about upcoming events">
              <Toggle value={prefs.emailReminders} onChange={() => setPrefs(p => ({ ...p, emailReminders: !p.emailReminders }))} />
            </Row>
            <Row label="Push Notifications" desc="In-app notifications">
              <Toggle value={prefs.pushNotifications} onChange={() => setPrefs(p => ({ ...p, pushNotifications: !p.pushNotifications }))} />
            </Row>
            <Row label="Newsletter" desc="Weekly event digest emails">
              <Toggle value={prefs.newsletter} onChange={() => setPrefs(p => ({ ...p, newsletter: !p.newsletter }))} />
            </Row>
            <Row label="Reminder Timing" desc="How far in advance to remind you">
              <select value={prefs.reminderHours} onChange={e => setPrefs(p => ({ ...p, reminderHours: e.target.value }))}
                style={{ padding: '.4rem .8rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', fontSize: '.85rem', outline: 'none', background: 'white' }}>
                <option value="1">1 hour before</option>
                <option value="6">6 hours before</option>
                <option value="24">24 hours before</option>
                <option value="48">2 days before</option>
              </select>
            </Row>
          </Section>

          <Section title="Security" icon={Shield}>
            <Row label="Two-Factor Authentication" desc="Extra security for your account">
              <Toggle value={prefs.twoFactor} onChange={() => setPrefs(p => ({ ...p, twoFactor: !p.twoFactor }))} />
            </Row>
            <div style={{ marginTop: '1rem' }}>
              <button style={{ padding: '.7rem 1.2rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', background: 'transparent', fontSize: '.85rem', cursor: 'pointer', fontFamily: 'Outfit,sans-serif' }}>
                Change Password
              </button>
            </div>
          </Section>
        </div>
      </div>

      {/* Save button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '.5rem' }}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          style={{
            display: 'flex', alignItems: 'center', gap: '.5rem',
            padding: '.9rem 2.5rem', borderRadius: '3rem', border: 'none',
            background: saved ? 'var(--green)' : 'var(--navy)',
            color: 'white', fontWeight: 600, fontSize: '.9rem',
            cursor: 'pointer', transition: 'background .3s',
            fontFamily: 'Outfit,sans-serif',
          }}
        >
          <Save size={15} />
          {saved ? '✓ Saved!' : 'Save Changes'}
        </motion.button>
      </div>
    </motion.div>
  );
}
