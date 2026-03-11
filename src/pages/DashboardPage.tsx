import { motion } from 'framer-motion';
import { Calendar, Ticket, Users, TrendingUp, ArrowRight, Clock } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import EventCard from '../components/EventCard';
import { format, isToday, isTomorrow, parseISO } from 'date-fns';
import { categoryColors } from '../data/mockData';

export default function DashboardPage() {
  const { currentUser, events, registrations, isAdmin, setActivePage } = useApp();

  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);
  const myRegistrations = registrations.filter(r => r.userId === currentUser.id);
  const myEvents = events.filter(e => currentUser.registeredEvents.includes(e.id));

  const stats = isAdmin
    ? [
        { label: 'Total Events', value: events.length, icon: Calendar, color: 'var(--blue)', bg: '#3b82f615' },
        { label: 'Total Registrations', value: registrations.length, icon: Ticket, color: 'var(--green)', bg: '#2e9e6b15' },
        { label: 'Upcoming Events', value: events.filter(e => e.status === 'upcoming').length, icon: Clock, color: 'var(--gold)', bg: '#e8b84b15' },
        { label: 'Total Capacity', value: events.reduce((s, e) => s + e.capacity, 0), icon: Users, color: 'var(--purple)', bg: '#8b5cf615' },
      ]
    : [
        { label: 'My Registrations', value: myRegistrations.length, icon: Ticket, color: 'var(--blue)', bg: '#3b82f615' },
        { label: 'Upcoming for Me', value: myEvents.filter(e => e.status === 'upcoming').length, icon: Calendar, color: 'var(--green)', bg: '#2e9e6b15' },
        { label: 'Events This Month', value: events.filter(e => e.status === 'upcoming').length, icon: TrendingUp, color: 'var(--gold)', bg: '#e8b84b15' },
        { label: 'Campus Events', value: events.length, icon: Users, color: 'var(--purple)', bg: '#8b5cf615' },
      ];

  const getDateLabel = (dateStr: string) => {
    const d = parseISO(dateStr);
    if (isToday(d)) return '🔴 Today';
    if (isTomorrow(d)) return '🟡 Tomorrow';
    return format(d, 'MMM d');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, marginBottom: '.3rem' }}>
          Welcome back, {currentUser.name.split(' ')[0]}! 👋
        </h1>
        <p style={{ color: 'var(--gray-d)', fontSize: '.95rem' }}>
          {isAdmin ? 'Here\'s your campus event overview' : `${format(new Date(), 'EEEE, MMMM d yyyy')} · ${currentUser.department}`}
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.2rem', marginBottom: '2rem' }}>
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.4rem', boxShadow: 'var(--shadow)', border: '1px solid var(--gray-m)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '.8rem' }}>
                <div style={{ fontSize: '.8rem', color: 'var(--gray-d)', fontWeight: 500 }}>{s.label}</div>
                <div style={{ width: 36, height: 36, background: s.bg, borderRadius: '.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={16} style={{ color: s.color }} />
                </div>
              </div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, color: 'var(--navy)' }}>
                {s.value.toLocaleString()}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '1.5rem' }}>
        {/* Featured Events */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Featured Events</h2>
            <button onClick={() => setActivePage('events')} style={{
              background: 'none', border: 'none', color: 'var(--navy)', fontSize: '.83rem',
              fontWeight: 500, display: 'flex', alignItems: 'center', gap: '.3rem', cursor: 'pointer',
            }}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1rem' }}>
            {upcomingEvents.map((e, i) => <EventCard key={e.id} event={e} index={i} />)}
          </div>
        </div>

        {/* Right sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>

          {/* My upcoming */}
          <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.4rem', boxShadow: 'var(--shadow)', border: '1px solid var(--gray-m)' }}>
            <h3 style={{ fontSize: '.95rem', fontWeight: 600, marginBottom: '1rem' }}>
              {isAdmin ? '📋 Recent Events' : '🎫 My Upcoming'}
            </h3>
            {(isAdmin ? events.slice(0, 4) : myEvents.filter(e => e.status === 'upcoming').slice(0, 4)).map((event, i) => (
              <motion.div key={event.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => { (useApp as any).setSelectedEvent?.(event); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '.8rem',
                  padding: '.7rem 0', borderBottom: i < 3 ? '1px solid var(--gray)' : 'none',
                  cursor: 'pointer',
                }}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: '.6rem', flexShrink: 0,
                  background: `${categoryColors[event.category]}22`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem',
                }}>
                  {event.image}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '.83rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {event.title}
                  </div>
                  <div style={{ fontSize: '.72rem', color: 'var(--gray-d)' }}>
                    {getDateLabel(event.date)} · {event.time}
                  </div>
                </div>
              </motion.div>
            ))}
            {myEvents.filter(e => e.status === 'upcoming').length === 0 && !isAdmin && (
              <div style={{ textAlign: 'center', padding: '1.5rem 0', color: 'var(--gray-d)', fontSize: '.85rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>🎪</div>
                No upcoming events yet
                <br />
                <button onClick={() => setActivePage('events')} style={{
                  marginTop: '.5rem', background: 'none', border: 'none',
                  color: 'var(--navy)', fontWeight: 600, fontSize: '.83rem', cursor: 'pointer',
                }}>Browse Events →</button>
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div style={{ background: 'linear-gradient(135deg, var(--navy), var(--navy-l))', borderRadius: 'var(--r-lg)', padding: '1.4rem', color: 'white' }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.1rem', marginBottom: '.4rem' }}>
              Quick Actions
            </div>
            <div style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.5)', marginBottom: '1rem' }}>What would you like to do?</div>
            {(isAdmin
              ? [
                  { label: '➕ Create New Event', page: 'create-event' },
                  { label: '👥 View Attendees', page: 'attendees' },
                  { label: '📊 Analytics', page: 'analytics' },
                ]
              : [
                  { label: '🔍 Browse Events', page: 'events' },
                  { label: '🎫 My Tickets', page: 'my-tickets' },
                  { label: '🔔 Notifications', page: 'notifications' },
                ]
            ).map((a, i) => (
              <motion.button key={i}
                whileHover={{ x: 4 }}
                onClick={() => setActivePage(a.page)}
                style={{
                  width: '100%', background: 'rgba(255,255,255,.08)',
                  border: '1px solid rgba(255,255,255,.12)', borderRadius: 'var(--r)',
                  color: 'white', padding: '.65rem 1rem', fontSize: '.83rem',
                  textAlign: 'left', cursor: 'pointer', marginBottom: '.5rem', fontFamily: 'Outfit,sans-serif',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}
              >
                {a.label} <ArrowRight size={13} />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
