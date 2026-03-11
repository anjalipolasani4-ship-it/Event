import { motion } from 'framer-motion';
import { useApp } from '../hooks/useApp';
import { format, parseISO } from 'date-fns';
import { categoryColors } from '../data/mockData';
import { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, Clock, Download } from 'lucide-react';

function QRPlaceholder({ code }: { code: string }) {
  // Visual QR-like grid pattern based on ticket code
  const size = 8;
  const seed = code.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const cells = Array.from({ length: size * size }, (_, i) => {
    const x = i % size; const y = Math.floor(i / size);
    if ((x < 2 && y < 2) || (x > 5 && y < 2) || (x < 2 && y > 5)) return true;
    return ((seed * (i + 1) * 2654435761) & 0xffffffff) % 3 === 0;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.5rem' }}>
      <div style={{ background: 'white', padding: '10px', borderRadius: '8px', border: '1px solid #eee' }}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${size},1fr)`, gap: 2, width: 88, height: 88 }}>
          {cells.map((on, i) => (
            <div key={i} style={{ background: on ? '#0f1f3d' : 'white', borderRadius: 1 }} />
          ))}
        </div>
      </div>
      <div style={{ fontSize: '.7rem', fontFamily: 'monospace', color: '#888', letterSpacing: '.05em' }}>{code}</div>
    </div>
  );
}

export default function MyTicketsPage() {
  const { currentUser, events, registrations } = useApp();
  const [expandedTicket, setExpandedTicket] = useState<string | null>(null);

  const myRegs = registrations.filter(r => r.userId === currentUser.id);

  if (myRegs.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '5rem 2rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎫</div>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', marginBottom: '.5rem' }}>No tickets yet</h2>
        <p style={{ color: 'var(--gray-d)' }}>Register for events to see your tickets here</p>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, marginBottom: '.3rem' }}>My Tickets</h1>
        <p style={{ color: 'var(--gray-d)' }}>{myRegs.length} ticket{myRegs.length > 1 ? 's' : ''}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {myRegs.map((reg, i) => {
          const event = events.find(e => e.id === reg.eventId);
          if (!event) return null;
          const catColor = categoryColors[event.category];
          const isExpanded = expandedTicket === reg.id;

          return (
            <motion.div key={reg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ background: 'white', borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow)', border: '1px solid var(--gray-m)' }}
            >
              {/* Top strip */}
              <div style={{ height: 6, background: `linear-gradient(90deg, ${catColor}, ${catColor}88)` }} />

              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1.5rem', alignItems: 'start' }}>
                  {/* Event info */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: '.6rem' }}>
                      <div style={{ fontSize: '1.8rem' }}>{event.image}</div>
                      <div>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{event.title}</h3>
                        <div style={{ fontSize: '.75rem', color: catColor, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.06em' }}>
                          {event.category}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '.8rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.8rem', color: 'var(--gray-d)' }}>
                        <Calendar size={13} style={{ color: catColor }} />
                        {format(parseISO(event.date), 'EEE, MMM d, yyyy')}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.8rem', color: 'var(--gray-d)' }}>
                        <Clock size={13} style={{ color: catColor }} />
                        {event.time} – {event.endTime}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.8rem', color: 'var(--gray-d)' }}>
                        <MapPin size={13} style={{ color: catColor }} />
                        {event.venue}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '.8rem' }}>
                      <div style={{
                        background: reg.status === 'registered' ? '#2e9e6b15' : '#f5971515',
                        border: `1px solid ${reg.status === 'registered' ? 'var(--green)' : 'var(--amber)'}`,
                        color: reg.status === 'registered' ? 'var(--green)' : 'var(--amber)',
                        padding: '.25rem .8rem', borderRadius: '1rem', fontSize: '.73rem', fontWeight: 600,
                      }}>
                        {reg.status === 'registered' ? '✓ Confirmed' : reg.status}
                      </div>
                      <div style={{ fontSize: '.75rem', color: 'var(--gray-d)' }}>
                        Registered {format(parseISO(reg.registeredAt), 'MMM d, yyyy')}
                      </div>
                    </div>
                  </div>

                  {/* QR Code */}
                  <div>
                    <QRPlaceholder code={reg.ticketCode} />
                  </div>
                </div>

                {/* Expanded details */}
                <motion.div
                  initial={false}
                  animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                  style={{ overflow: 'hidden' }}
                >
                  {isExpanded && (
                    <div style={{ marginTop: '1.2rem', paddingTop: '1.2rem', borderTop: '1px dashed var(--gray-m)' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', marginBottom: '1rem' }}>
                        {[
                          { label: 'Ticket Code', value: reg.ticketCode },
                          { label: 'Holder', value: currentUser.name },
                          { label: 'Student ID', value: currentUser.studentId },
                          { label: 'Department', value: currentUser.department },
                          { label: 'Event Price', value: event.price === 0 ? 'Free' : `$${event.price}` },
                          { label: 'Check-in', value: reg.checkedIn ? '✅ Done' : '⏳ Pending' },
                        ].map(({ label, value }) => (
                          <div key={label} style={{ background: 'var(--gray)', borderRadius: 'var(--r)', padding: '.8rem' }}>
                            <div style={{ fontSize: '.7rem', color: 'var(--gray-d)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.2rem' }}>{label}</div>
                            <div style={{ fontSize: '.85rem', fontWeight: 600 }}>{value}</div>
                          </div>
                        ))}
                      </div>
                      <button style={{
                        display: 'flex', alignItems: 'center', gap: '.4rem',
                        background: 'var(--navy)', color: 'white', border: 'none',
                        borderRadius: 'var(--r)', padding: '.7rem 1.2rem', fontSize: '.82rem',
                        fontWeight: 500, cursor: 'pointer',
                      }}>
                        <Download size={13} /> Download Ticket PDF
                      </button>
                    </div>
                  )}
                </motion.div>

                {/* Toggle */}
                <button
                  onClick={() => setExpandedTicket(isExpanded ? null : reg.id)}
                  style={{
                    marginTop: '.8rem', background: 'none', border: 'none',
                    color: 'var(--navy)', fontSize: '.8rem', fontWeight: 500,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '.3rem',
                  }}
                >
                  {isExpanded ? '▲ Hide details' : '▼ View full ticket'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
