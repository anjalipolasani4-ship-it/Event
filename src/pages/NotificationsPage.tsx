import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCheck, Calendar, Info, AlertCircle, CheckCircle } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { format, parseISO } from 'date-fns';

const typeConfig = {
  reminder: { icon: Bell, color: 'var(--gold)', bg: '#e8b84b15', label: 'Reminder' },
  success: { icon: CheckCircle, color: 'var(--green)', bg: '#2e9e6b15', label: 'Success' },
  update: { icon: AlertCircle, color: 'var(--blue)', bg: '#3b82f615', label: 'Update' },
  info: { icon: Info, color: 'var(--purple)', bg: '#8b5cf615', label: 'Info' },
};

export default function NotificationsPage() {
  const { notifications, markNotificationRead, events, setSelectedEvent, setActivePage } = useApp();
  const unread = notifications.filter(n => !n.read).length;

  const markAllRead = () => notifications.forEach(n => markNotificationRead(n.id));

  const handleClick = (notif: typeof notifications[0]) => {
    markNotificationRead(notif.id);
    if (notif.eventId) {
      const ev = events.find(e => e.id === notif.eventId);
      if (ev) { setSelectedEvent(ev); setActivePage('event-detail'); }
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, marginBottom: '.3rem' }}>Notifications</h1>
          <p style={{ color: 'var(--gray-d)' }}>{unread > 0 ? `${unread} unread` : 'All caught up!'}</p>
        </div>
        {unread > 0 && (
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={markAllRead}
            style={{ display: 'flex', alignItems: 'center', gap: '.5rem', background: 'var(--navy)', color: 'white', border: 'none', borderRadius: 'var(--r)', padding: '.7rem 1.2rem', fontSize: '.83rem', fontWeight: 500, cursor: 'pointer' }}>
            <CheckCheck size={14} /> Mark all read
          </motion.button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '.8rem' }}>
        <AnimatePresence>
          {notifications.map((notif, i) => {
            const cfg = typeConfig[notif.type];
            const Icon = cfg.icon;
            const relatedEvent = notif.eventId ? events.find(e => e.id === notif.eventId) : null;

            return (
              <motion.div key={notif.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => handleClick(notif)}
                style={{
                  background: notif.read ? 'white' : '#fffbf0',
                  border: `1px solid ${notif.read ? 'var(--gray-m)' : 'var(--gold-d)'}`,
                  borderRadius: 'var(--r-lg)', padding: '1.2rem',
                  display: 'flex', alignItems: 'flex-start', gap: '1rem',
                  cursor: 'pointer', transition: 'all .2s',
                  boxShadow: notif.read ? 'none' : '0 2px 12px rgba(232,184,75,.12)',
                }}
              >
                <div style={{ width: 42, height: 42, background: cfg.bg, borderRadius: '.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={18} style={{ color: cfg.color }} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '.2rem' }}>
                    <div style={{ fontWeight: notif.read ? 500 : 700, fontSize: '.92rem' }}>{notif.title}</div>
                    <div style={{ fontSize: '.72rem', color: 'var(--gray-d)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {format(parseISO(notif.createdAt), 'MMM d, h:mm a')}
                    </div>
                  </div>
                  <p style={{ fontSize: '.83rem', color: '#555', lineHeight: 1.5 }}>{notif.message}</p>

                  {relatedEvent && (
                    <div style={{ marginTop: '.6rem', display: 'flex', alignItems: 'center', gap: '.5rem', fontSize: '.75rem', color: 'var(--gray-d)' }}>
                      <Calendar size={11} /> {relatedEvent.title} · {relatedEvent.date}
                      <span style={{ color: cfg.color, fontWeight: 500 }}>View Event →</span>
                    </div>
                  )}
                </div>

                {!notif.read && (
                  <div style={{ width: 8, height: 8, background: 'var(--gold)', borderRadius: '50%', flexShrink: 0, marginTop: '.3rem' }} />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {notifications.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray-d)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔔</div>
            <h3>No notifications yet</h3>
          </div>
        )}
      </div>
    </motion.div>
  );
}
