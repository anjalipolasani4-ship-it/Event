import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Star } from 'lucide-react';
import { Event } from '../types';
import { useApp } from '../hooks/useApp';
import { categoryColors, categoryLabels } from '../data/mockData';
import { format } from 'date-fns';

interface Props {
  event: Event;
  index?: number;
}

export default function EventCard({ event, index = 0 }: Props) {
  const { currentUser, setSelectedEvent, setActivePage } = useApp();
  const isRegistered = currentUser.registeredEvents.includes(event.id);
  const isFull = event.registered >= event.capacity;
  const fillPct = Math.round((event.registered / event.capacity) * 100);
  const catColor = categoryColors[event.category] || '#888';

  const handleClick = () => {
    setSelectedEvent(event);
    setActivePage('event-detail');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      whileHover={{ y: -4, boxShadow: '0 16px 48px rgba(15,31,61,.14)' }}
      onClick={handleClick}
      style={{
        background: 'white', borderRadius: 'var(--r-lg)',
        overflow: 'hidden', cursor: 'pointer', boxShadow: 'var(--shadow)',
        border: '1px solid var(--gray-m)', transition: 'box-shadow .2s',
      }}
    >
      {/* Header */}
      <div style={{
        height: 130, background: `linear-gradient(135deg, ${catColor}22, ${catColor}44)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '3.5rem', position: 'relative',
      }}>
        {event.image}
        {event.featured && (
          <div style={{
            position: 'absolute', top: '0.7rem', left: '0.7rem',
            background: 'var(--gold)', color: 'var(--navy)',
            fontSize: '.65rem', fontWeight: 700, padding: '.25rem .6rem',
            borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '.3rem',
            letterSpacing: '.05em', textTransform: 'uppercase',
          }}>
            <Star size={9} fill="currentColor" /> Featured
          </div>
        )}
        {isRegistered && (
          <div style={{
            position: 'absolute', top: '0.7rem', right: '0.7rem',
            background: 'var(--green)', color: 'white',
            fontSize: '.65rem', fontWeight: 600, padding: '.25rem .6rem',
            borderRadius: '1rem',
          }}>✓ Registered</div>
        )}
        <div style={{
          position: 'absolute', bottom: '0.7rem', right: '0.7rem',
          background: catColor, color: 'white',
          fontSize: '.65rem', fontWeight: 600, padding: '.25rem .7rem',
          borderRadius: '1rem', textTransform: 'uppercase', letterSpacing: '.05em',
        }}>
          {categoryLabels[event.category]}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '1.2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '.4rem', lineHeight: 1.3, color: 'var(--navy)' }}>
          {event.title}
        </h3>
        <p style={{ fontSize: '.8rem', color: 'var(--gray-d)', lineHeight: 1.5, marginBottom: '.9rem',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {event.description}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '.35rem', marginBottom: '.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.78rem', color: 'var(--gray-d)' }}>
            <Calendar size={13} style={{ color: catColor }} />
            {format(new Date(event.date), 'EEE, MMM d yyyy')} · {event.time} – {event.endTime}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.78rem', color: 'var(--gray-d)' }}>
            <MapPin size={13} style={{ color: catColor }} />
            {event.venue}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '.78rem', color: 'var(--gray-d)' }}>
            <Users size={13} style={{ color: catColor }} />
            {event.registered} / {event.capacity} registered
          </div>
        </div>

        {/* Capacity bar */}
        <div style={{ marginBottom: '.9rem' }}>
          <div style={{ height: 4, background: 'var(--gray)', borderRadius: 2, overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${fillPct}%` }}
              transition={{ delay: index * 0.07 + 0.3, duration: 0.6 }}
              style={{
                height: '100%', borderRadius: 2,
                background: fillPct >= 90 ? 'var(--red)' : fillPct >= 70 ? 'var(--amber)' : 'var(--green)',
              }}
            />
          </div>
          <div style={{ fontSize: '.7rem', color: 'var(--gray-d)', marginTop: '.3rem', textAlign: 'right' }}>
            {isFull ? '🔴 Full' : fillPct >= 90 ? `⚠️ ${100 - fillPct}% left` : `${fillPct}% filled`}
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: '.82rem', fontWeight: 600, color: event.price === 0 ? 'var(--green)' : 'var(--navy)' }}>
            {event.price === 0 ? 'Free' : `$${event.price}`}
          </div>
          <div style={{
            fontSize: '.75rem', color: catColor, fontWeight: 500,
            background: `${catColor}15`, padding: '.25rem .7rem', borderRadius: '1rem',
          }}>
            View Details →
          </div>
        </div>
      </div>
    </motion.div>
  );
}
