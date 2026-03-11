import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users, Clock, Tag, CheckCircle, AlertCircle } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { format, parseISO } from 'date-fns';
import { categoryColors, categoryLabels } from '../data/mockData';

export default function EventDetailPage() {
  const { selectedEvent: event, currentUser, registerForEvent, unregisterFromEvent, setActivePage } = useApp();

  if (!event) return null;

  const isRegistered = currentUser.registeredEvents.includes(event.id);
  const isFull = event.registered >= event.capacity;
  const fillPct = Math.round((event.registered / event.capacity) * 100);
  const catColor = categoryColors[event.category];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {/* Back */}
      <button onClick={() => setActivePage('events')} style={{
        display: 'flex', alignItems: 'center', gap: '.5rem', background: 'none', border: 'none',
        color: 'var(--gray-d)', fontSize: '.88rem', cursor: 'pointer', marginBottom: '1.5rem', padding: 0,
      }}>
        <ArrowLeft size={15} /> Back to Events
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
        {/* Main */}
        <div>
          {/* Hero */}
          <div style={{
            height: 240, background: `linear-gradient(135deg, ${catColor}33, ${catColor}66)`,
            borderRadius: 'var(--r-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '6rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden',
          }}>
            {event.image}
            <div style={{
              position: 'absolute', top: '1rem', left: '1rem',
              background: catColor, color: 'white', padding: '.3rem .9rem',
              borderRadius: '1rem', fontSize: '.75rem', fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '.05em',
            }}>{categoryLabels[event.category]}</div>
            {event.featured && (
              <div style={{
                position: 'absolute', top: '1rem', right: '1rem',
                background: 'var(--gold)', color: 'var(--navy)', padding: '.3rem .9rem',
                borderRadius: '1rem', fontSize: '.75rem', fontWeight: 700,
              }}>⭐ Featured</div>
            )}
          </div>

          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.9rem', fontWeight: 700, marginBottom: '.8rem', lineHeight: 1.2 }}>
            {event.title}
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '1.2rem' }}>
            {event.tags.map(tag => (
              <span key={tag} style={{
                background: `${catColor}15`, color: catColor, padding: '.3rem .8rem',
                borderRadius: '1rem', fontSize: '.75rem', fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: '.3rem',
              }}>
                <Tag size={11} /> {tag}
              </span>
            ))}
          </div>

          {/* Details grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.8rem', marginBottom: '1.5rem' }}>
            {[
              { icon: Calendar, label: 'Date', value: format(parseISO(event.date), 'EEEE, MMMM d, yyyy') },
              { icon: Clock, label: 'Time', value: `${event.time} – ${event.endTime}` },
              { icon: MapPin, label: 'Venue', value: event.venue },
              { icon: Users, label: 'Organiser', value: `${event.organizer} · ${event.organizerDept}` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={{
                display: 'flex', alignItems: 'flex-start', gap: '.8rem',
                background: 'white', borderRadius: 'var(--r)', padding: '1rem',
                border: '1px solid var(--gray-m)',
              }}>
                <div style={{ width: 34, height: 34, background: `${catColor}15`, borderRadius: '.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={15} style={{ color: catColor }} />
                </div>
                <div>
                  <div style={{ fontSize: '.7rem', color: 'var(--gray-d)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{label}</div>
                  <div style={{ fontSize: '.88rem', fontWeight: 500, marginTop: '.1rem' }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)', marginBottom: '1.2rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '.8rem' }}>About this Event</h3>
            <p style={{ fontSize: '.9rem', lineHeight: 1.8, color: '#444' }}>{event.description}</p>
          </div>

          {/* Schedule */}
          {event.schedule && event.schedule.length > 0 && (
            <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)', marginBottom: '1.2rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>📋 Schedule</h3>
              {event.schedule.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', paddingBottom: '.8rem', marginBottom: '.8rem', borderBottom: i < event.schedule!.length - 1 ? '1px solid var(--gray)' : 'none' }}>
                  <div style={{ width: 70, fontSize: '.78rem', fontWeight: 600, color: catColor, flexShrink: 0 }}>{item.time}</div>
                  <div style={{ fontSize: '.88rem', color: '#444' }}>{item.activity}</div>
                </div>
              ))}
            </div>
          )}

          {/* Speakers */}
          {event.speakers && event.speakers.length > 0 && (
            <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>🎤 Speakers</h3>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {event.speakers.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '.8rem', background: 'var(--gray)', borderRadius: 'var(--r)', padding: '.8rem 1rem' }}>
                    <div style={{ fontSize: '1.8rem' }}>{s.avatar}</div>
                    <div>
                      <div style={{ fontSize: '.88rem', fontWeight: 600 }}>{s.name}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--gray-d)' }}>{s.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ position: 'sticky', top: '5rem' }}>
          <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow-lg)' }}>
            {/* Price */}
            <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '2.2rem', fontWeight: 700, color: event.price === 0 ? 'var(--green)' : 'var(--navy)' }}>
                {event.price === 0 ? 'Free' : `$${event.price}`}
              </div>
              <div style={{ fontSize: '.78rem', color: 'var(--gray-d)' }}>per person</div>
            </div>

            {/* Capacity */}
            <div style={{ marginBottom: '1.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.8rem', marginBottom: '.4rem' }}>
                <span style={{ color: 'var(--gray-d)' }}>Capacity</span>
                <span style={{ fontWeight: 600 }}>{event.registered} / {event.capacity}</span>
              </div>
              <div style={{ height: 6, background: 'var(--gray)', borderRadius: 3, overflow: 'hidden' }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${fillPct}%` }} transition={{ duration: .8 }}
                  style={{ height: '100%', background: fillPct >= 90 ? 'var(--red)' : fillPct >= 70 ? 'var(--amber)' : 'var(--green)', borderRadius: 3 }} />
              </div>
              <div style={{ fontSize: '.72rem', color: isFull ? 'var(--red)' : 'var(--green)', marginTop: '.3rem', fontWeight: 500 }}>
                {isFull ? '🔴 Fully Booked' : `${event.capacity - event.registered} seats remaining`}
              </div>
            </div>

            {/* Status */}
            {isRegistered ? (
              <div style={{ background: '#2e9e6b15', border: '1.5px solid var(--green)', borderRadius: 'var(--r)', padding: '1rem', marginBottom: '1rem', textAlign: 'center' }}>
                <CheckCircle size={22} style={{ color: 'var(--green)', marginBottom: '.4rem' }} />
                <div style={{ fontSize: '.9rem', fontWeight: 600, color: 'var(--green)' }}>You're Registered!</div>
                <div style={{ fontSize: '.75rem', color: 'var(--gray-d)', marginTop: '.2rem' }}>Check your tickets for QR code</div>
              </div>
            ) : isFull ? (
              <div style={{ background: '#e0525215', border: '1.5px solid var(--red)', borderRadius: 'var(--r)', padding: '1rem', marginBottom: '1rem', textAlign: 'center' }}>
                <AlertCircle size={22} style={{ color: 'var(--red)', marginBottom: '.4rem' }} />
                <div style={{ fontSize: '.9rem', fontWeight: 600, color: 'var(--red)' }}>Event is Full</div>
              </div>
            ) : null}

            {/* Action buttons */}
            {isRegistered ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.7rem' }}>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setActivePage('my-tickets')}
                  style={{ width: '100%', padding: '.9rem', background: 'var(--navy)', color: 'white', border: 'none', borderRadius: '3rem', fontWeight: 600, fontSize: '.9rem', cursor: 'pointer' }}>
                  🎫 View My Ticket
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => unregisterFromEvent(event.id)}
                  style={{ width: '100%', padding: '.9rem', background: 'transparent', color: 'var(--red)', border: '1.5px solid var(--red)', borderRadius: '3rem', fontWeight: 500, fontSize: '.88rem', cursor: 'pointer' }}>
                  Cancel Registration
                </motion.button>
              </div>
            ) : (
              <motion.button whileHover={{ scale: isFull ? 1 : 1.02 }} whileTap={{ scale: isFull ? 1 : 0.98 }}
                onClick={() => !isFull && registerForEvent(event.id)}
                disabled={isFull}
                style={{
                  width: '100%', padding: '1rem', borderRadius: '3rem', border: 'none',
                  background: isFull ? 'var(--gray-m)' : 'var(--navy)', color: isFull ? 'var(--gray-d)' : 'white',
                  fontWeight: 600, fontSize: '.95rem', cursor: isFull ? 'not-allowed' : 'pointer',
                }}>
                {isFull ? 'Join Waitlist' : `Register Now ${event.price > 0 ? `· $${event.price}` : '· Free'}`}
              </motion.button>
            )}

            <p style={{ textAlign: 'center', fontSize: '.73rem', color: 'var(--gray-d)', marginTop: '.8rem' }}>
              Instant confirmation + QR ticket
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
