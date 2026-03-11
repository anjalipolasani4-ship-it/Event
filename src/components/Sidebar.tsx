import { motion } from 'framer-motion';
import { useApp } from '../hooks/useApp';
import {
  LayoutDashboard, Calendar, Ticket, Bell, Users,
  BarChart3, Settings, LogOut, Star, PlusCircle
} from 'lucide-react';

const studentNav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'events', label: 'Browse Events', icon: Calendar },
  { id: 'my-tickets', label: 'My Tickets', icon: Ticket },
  { id: 'notifications', label: 'Notifications', icon: Bell, badge: true },
];

const adminNav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'events', label: 'All Events', icon: Calendar },
  { id: 'create-event', label: 'Create Event', icon: PlusCircle },
  { id: 'attendees', label: 'Attendees', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'notifications', label: 'Notifications', icon: Bell, badge: true },
];

export default function Sidebar() {
  const { currentUser, isAdmin, activePage, setActivePage, logout, unreadCount } = useApp();

  const navItems = isAdmin ? adminNav : studentNav;

  return (
    <motion.aside
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{
        width: 260, background: 'var(--navy)', position: 'fixed',
        top: 0, left: 0, bottom: 0, zIndex: 50,
        display: 'flex', flexDirection: 'column', overflowY: 'auto',
      }}
    >
      {/* Logo */}
      <div style={{ padding: '1.8rem 1.5rem 1.2rem', borderBottom: '1px solid rgba(255,255,255,.07)' }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.6rem', color: 'white', fontWeight: 700 }}>
          Uni<span style={{ color: 'var(--gold)' }}>Events</span>
        </div>
        <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.35)', letterSpacing: '.1em', textTransform: 'uppercase', marginTop: '.2rem' }}>
          Campus Event Platform
        </div>
      </div>

      {/* User */}
      <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', gap: '.8rem' }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'linear-gradient(135deg,var(--gold),var(--gold-d))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: '1rem', color: 'var(--navy)', flexShrink: 0,
        }}>
          {currentUser.name.charAt(0)}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div style={{ fontSize: '.88rem', fontWeight: 600, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {currentUser.name}
          </div>
          <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.4)' }}>
            {isAdmin ? '⚡ Admin' : '🎓 ' + currentUser.department}
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '1rem 0' }}>
        <div style={{ padding: '.3rem 1.5rem .4rem', fontSize: '.65rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: '.3rem' }}>
          {isAdmin ? 'Admin Panel' : 'Navigation'}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActivePage(item.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: '.75rem',
                padding: '.72rem 1.5rem', background: isActive ? 'rgba(232,184,75,.1)' : 'transparent',
                border: 'none', borderLeft: `3px solid ${isActive ? 'var(--gold)' : 'transparent'}`,
                color: isActive ? 'var(--gold)' : 'rgba(255,255,255,.55)',
                fontSize: '.88rem', cursor: 'pointer', textAlign: 'left', marginBottom: 2,
                transition: 'color .2s, background .2s',
              }}
            >
              <Icon size={17} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && unreadCount > 0 && (
                <span style={{
                  background: 'var(--gold)', color: 'var(--navy)',
                  fontSize: '.65rem', fontWeight: 700, padding: '.15rem .45rem',
                  borderRadius: '1rem', minWidth: 20, textAlign: 'center',
                }}>
                  {unreadCount}
                </span>
              )}
            </motion.button>
          );
        })}

        <div style={{ padding: '.3rem 1.5rem .4rem', fontSize: '.65rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', margin: '1rem 0 .3rem' }}>
          Account
        </div>
        <motion.button
          whileHover={{ x: 4 }}
          onClick={() => setActivePage('settings')}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: '.75rem',
            padding: '.72rem 1.5rem', background: activePage === 'settings' ? 'rgba(232,184,75,.1)' : 'transparent',
            border: 'none', borderLeft: `3px solid ${activePage === 'settings' ? 'var(--gold)' : 'transparent'}`,
            color: activePage === 'settings' ? 'var(--gold)' : 'rgba(255,255,255,.55)',
            fontSize: '.88rem', cursor: 'pointer', textAlign: 'left',
          }}
        >
          <Settings size={17} /><span>Settings</span>
        </motion.button>
      </nav>

      {/* Logout */}
      <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid rgba(255,255,255,.07)' }}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={logout}
          style={{
            width: '100%', padding: '.7rem', background: 'rgba(255,255,255,.05)',
            border: '1px solid rgba(255,255,255,.1)', borderRadius: 'var(--r)',
            color: 'rgba(255,255,255,.5)', fontSize: '.83rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem',
            transition: 'all .2s',
          }}
        >
          <LogOut size={15} /> Sign Out
        </motion.button>
      </div>
    </motion.aside>
  );
}
