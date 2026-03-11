import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import EventCard from '../components/EventCard';
import { EventCategory } from '../types';
import { categoryLabels, categoryColors } from '../data/mockData';

const categories: EventCategory[] = ['academic', 'cultural', 'sports', 'tech', 'social', 'workshop'];

export default function EventsPage() {
  const { events } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<EventCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'completed'>('upcoming');
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'popularity' | 'seats'>('date');

  const filtered = events
    .filter(e => {
      const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.description.toLowerCase().includes(search.toLowerCase()) ||
        e.venue.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCat === 'all' || e.category === selectedCat;
      const matchStatus = statusFilter === 'all' || e.status === statusFilter;
      const matchPrice = priceFilter === 'all' || (priceFilter === 'free' ? e.price === 0 : e.price > 0);
      return matchSearch && matchCat && matchStatus && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === 'popularity') return b.registered - a.registered;
      if (sortBy === 'seats') return (a.capacity - a.registered) - (b.capacity - b.registered);
      return 0;
    });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ marginBottom: '1.8rem' }}>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, marginBottom: '.3rem' }}>
          Campus Events
        </h1>
        <p style={{ color: 'var(--gray-d)' }}>{filtered.length} events found</p>
      </div>

      {/* Search & Filters */}
      <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', boxShadow: 'var(--shadow)', border: '1px solid var(--gray-m)', marginBottom: '1.5rem' }}>
        {/* Search */}
        <div style={{ position: 'relative', marginBottom: '1.2rem' }}>
          <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-d)' }} />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search events, venues, topics..."
            style={{
              width: '100%', padding: '.85rem 1rem .85rem 2.8rem',
              border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)',
              fontSize: '.9rem', outline: 'none', transition: 'border .2s',
            }}
            onFocus={e => (e.target.style.borderColor = 'var(--navy)')}
            onBlur={e => (e.target.style.borderColor = 'var(--gray-m)')}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-d)' }}>
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category pills */}
        <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <button onClick={() => setSelectedCat('all')} style={{
            padding: '.4rem 1rem', borderRadius: '3rem', border: `2px solid ${selectedCat === 'all' ? 'var(--navy)' : 'var(--gray-m)'}`,
            background: selectedCat === 'all' ? 'var(--navy)' : 'transparent',
            color: selectedCat === 'all' ? 'white' : 'var(--gray-d)',
            fontSize: '.8rem', fontWeight: 500, cursor: 'pointer', transition: 'all .2s',
          }}>All Categories</button>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCat(cat === selectedCat ? 'all' : cat)} style={{
              padding: '.4rem 1rem', borderRadius: '3rem',
              border: `2px solid ${selectedCat === cat ? categoryColors[cat] : 'var(--gray-m)'}`,
              background: selectedCat === cat ? categoryColors[cat] : 'transparent',
              color: selectedCat === cat ? 'white' : 'var(--gray-d)',
              fontSize: '.8rem', fontWeight: 500, cursor: 'pointer', transition: 'all .2s',
            }}>{categoryLabels[cat]}</button>
          ))}
        </div>

        {/* Secondary filters */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '.4rem', alignItems: 'center' }}>
            <Filter size={13} style={{ color: 'var(--gray-d)' }} />
            <span style={{ fontSize: '.78rem', color: 'var(--gray-d)' }}>Status:</span>
            {(['all', 'upcoming', 'completed'] as const).map(s => (
              <button key={s} onClick={() => setStatusFilter(s)} style={{
                padding: '.3rem .7rem', borderRadius: '1rem', border: `1.5px solid ${statusFilter === s ? 'var(--navy)' : 'var(--gray-m)'}`,
                background: statusFilter === s ? 'var(--navy)' : 'transparent',
                color: statusFilter === s ? 'white' : 'var(--gray-d)',
                fontSize: '.75rem', cursor: 'pointer', transition: 'all .2s', textTransform: 'capitalize',
              }}>{s}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '.4rem', alignItems: 'center' }}>
            <span style={{ fontSize: '.78rem', color: 'var(--gray-d)' }}>Price:</span>
            {(['all', 'free', 'paid'] as const).map(p => (
              <button key={p} onClick={() => setPriceFilter(p)} style={{
                padding: '.3rem .7rem', borderRadius: '1rem', border: `1.5px solid ${priceFilter === p ? 'var(--gold-d)' : 'var(--gray-m)'}`,
                background: priceFilter === p ? 'var(--gold)' : 'transparent',
                color: priceFilter === p ? 'var(--navy)' : 'var(--gray-d)',
                fontSize: '.75rem', cursor: 'pointer', transition: 'all .2s', textTransform: 'capitalize',
              }}>{p}</button>
            ))}
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '.4rem', alignItems: 'center' }}>
            <span style={{ fontSize: '.78rem', color: 'var(--gray-d)' }}>Sort:</span>
            <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} style={{
              padding: '.3rem .6rem', borderRadius: 'var(--r)', border: '1.5px solid var(--gray-m)',
              fontSize: '.78rem', background: 'white', cursor: 'pointer', outline: 'none',
            }}>
              <option value="date">Date</option>
              <option value="popularity">Popularity</option>
              <option value="seats">Seats Left</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray-d)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <h3 style={{ marginBottom: '.5rem' }}>No events found</h3>
            <p style={{ fontSize: '.9rem' }}>Try adjusting your filters</p>
          </motion.div>
        ) : (
          <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.2rem' }}>
            {filtered.map((e, i) => <EventCard key={e.id} event={e} index={i} />)}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
