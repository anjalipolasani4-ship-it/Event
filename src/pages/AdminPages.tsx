import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../hooks/useApp';
import { Event, EventCategory } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { categoryColors, categoryLabels, mockEvents } from '../data/mockData';
import { Search, CheckCircle, Clock, Users } from 'lucide-react';

/* ─── CREATE EVENT ─── */
export function CreateEventPage() {
  const { addEvent, setActivePage } = useApp();
  const [form, setForm] = useState({
    title: '', description: '', category: 'academic' as EventCategory,
    date: '', time: '09:00', endTime: '17:00', venue: '',
    capacity: 100, price: 0, organizer: '', tags: '',
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = () => {
    const newEvent: Event = {
      id: `e${Date.now()}`, ...form,
      capacity: Number(form.capacity), price: Number(form.price),
      registered: 0, status: 'upcoming',
      organizerDept: form.organizer,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      image: ['💻', '🎭', '⚽', '📚', '🌍', '🚀'][Math.floor(Math.random() * 6)],
      featured: false,
    };
    addEvent(newEvent);
    setSaved(true);
    setTimeout(() => { setSaved(false); setActivePage('events'); }, 1500);
  };

  const field = (label: string, key: keyof typeof form, type = 'text', opts?: string[]) => (
    <div style={{ marginBottom: '1.2rem' }}>
      <label style={{ display: 'block', fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gray-d)', marginBottom: '.4rem' }}>{label}</label>
      {opts ? (
        <select value={form[key] as string} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
          style={{ width: '100%', padding: '.85rem 1rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', fontSize: '.9rem', outline: 'none', background: 'white' }}>
          {opts.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={form[key] as string | number} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
          style={{ width: '100%', padding: '.85rem 1rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', fontSize: '.9rem', outline: 'none' }} />
      )}
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>Create New Event</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
        <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '2rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)' }}>
          <h3 style={{ fontWeight: 600, marginBottom: '1.5rem', fontSize: '.95rem', color: 'var(--gray-d)', textTransform: 'uppercase', letterSpacing: '.06em' }}>Event Details</h3>
          {field('Event Title', 'title')}
          <div style={{ marginBottom: '1.2rem' }}>
            <label style={{ display: 'block', fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gray-d)', marginBottom: '.4rem' }}>Description</label>
            <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={4}
              style={{ width: '100%', padding: '.85rem 1rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', fontSize: '.9rem', outline: 'none', resize: 'vertical', fontFamily: 'Outfit,sans-serif' }} />
          </div>
          {field('Category', 'category', 'text', Object.keys(categoryLabels))}
          {field('Organiser / Club', 'organizer')}
          {field('Tags (comma separated)', 'tags')}
        </div>

        <div>
          <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '2rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)', marginBottom: '1.2rem' }}>
            <h3 style={{ fontWeight: 600, marginBottom: '1.5rem', fontSize: '.95rem', color: 'var(--gray-d)', textTransform: 'uppercase', letterSpacing: '.06em' }}>Date & Location</h3>
            {field('Date', 'date', 'date')}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {field('Start Time', 'time', 'time')}
              {field('End Time', 'endTime', 'time')}
            </div>
            {field('Venue', 'venue')}
          </div>

          <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '2rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)' }}>
            <h3 style={{ fontWeight: 600, marginBottom: '1.5rem', fontSize: '.95rem', color: 'var(--gray-d)', textTransform: 'uppercase', letterSpacing: '.06em' }}>Capacity & Pricing</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {field('Max Capacity', 'capacity', 'number')}
              {field('Ticket Price ($)', 'price', 'number')}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
        <button onClick={() => setActivePage('events')}
          style={{ padding: '.9rem 2rem', border: '1.5px solid var(--gray-m)', borderRadius: '3rem', background: 'transparent', fontSize: '.9rem', cursor: 'pointer' }}>
          Cancel
        </button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSubmit}
          style={{ padding: '.9rem 2.5rem', background: saved ? 'var(--green)' : 'var(--navy)', color: 'white', border: 'none', borderRadius: '3rem', fontWeight: 600, fontSize: '.9rem', cursor: 'pointer', transition: 'background .3s' }}>
          {saved ? '✓ Event Created!' : 'Create Event'}
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ─── ATTENDEES ─── */
export function AttendeesPage() {
  const { events, registrations } = useApp();
  const [search, setSearch] = useState('');
  const [selectedEventId, setSelectedEventId] = useState<string>('all');

  const filtered = registrations.filter(r => {
    const event = events.find(e => e.id === r.eventId);
    const matchEvent = selectedEventId === 'all' || r.eventId === selectedEventId;
    const matchSearch = event?.title.toLowerCase().includes(search.toLowerCase()) || r.ticketCode.toLowerCase().includes(search.toLowerCase());
    return matchEvent && matchSearch;
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, marginBottom: '.3rem' }}>Attendees</h1>
        <p style={{ color: 'var(--gray-d)' }}>{filtered.length} total registrations</p>
      </div>

      {/* Filters */}
      <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.2rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={14} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-d)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by event or ticket code..."
            style={{ width: '100%', padding: '.75rem 1rem .75rem 2.5rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', fontSize: '.88rem', outline: 'none' }} />
        </div>
        <select value={selectedEventId} onChange={e => setSelectedEventId(e.target.value)}
          style={{ padding: '.75rem 1rem', border: '1.5px solid var(--gray-m)', borderRadius: 'var(--r)', fontSize: '.88rem', outline: 'none', background: 'white', minWidth: 200 }}>
          <option value="all">All Events</option>
          {events.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
        </select>
      </div>

      {/* Table */}
      <div style={{ background: 'white', borderRadius: 'var(--r-lg)', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 100px', padding: '.9rem 1.5rem', background: 'var(--gray)', borderBottom: '1px solid var(--gray-m)' }}>
          {['Event', 'Ticket Code', 'Status', 'Registered', 'Check-in'].map(h => (
            <div key={h} style={{ fontSize: '.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--gray-d)' }}>{h}</div>
          ))}
        </div>

        {filtered.map((reg, i) => {
          const event = events.find(e => e.id === reg.eventId);
          if (!event) return null;
          return (
            <motion.div key={reg.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 100px', padding: '1rem 1.5rem', borderBottom: '1px solid var(--gray)', alignItems: 'center', transition: 'background .15s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--gray)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'white')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '.7rem' }}>
                <div style={{ fontSize: '1.3rem' }}>{event.image}</div>
                <div>
                  <div style={{ fontSize: '.85rem', fontWeight: 600 }}>{event.title}</div>
                  <div style={{ fontSize: '.72rem', color: 'var(--gray-d)' }}>{event.date}</div>
                </div>
              </div>
              <div style={{ fontFamily: 'monospace', fontSize: '.8rem', color: 'var(--navy)', background: 'var(--gray)', padding: '.25rem .6rem', borderRadius: '.4rem', display: 'inline-block' }}>
                {reg.ticketCode}
              </div>
              <div>
                <span style={{ background: '#2e9e6b15', color: 'var(--green)', padding: '.25rem .7rem', borderRadius: '1rem', fontSize: '.72rem', fontWeight: 600 }}>
                  {reg.status}
                </span>
              </div>
              <div style={{ fontSize: '.8rem', color: 'var(--gray-d)' }}>
                {reg.registeredAt.split('T')[0]}
              </div>
              <div>
                {reg.checkedIn ? (
                  <span style={{ color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '.3rem', fontSize: '.8rem' }}><CheckCircle size={13} /> Done</span>
                ) : (
                  <span style={{ color: 'var(--gray-d)', display: 'flex', alignItems: 'center', gap: '.3rem', fontSize: '.8rem' }}><Clock size={13} /> Pending</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ─── ANALYTICS ─── */
export function AnalyticsPage() {
  const { events, registrations } = useApp();

  const catData = Object.entries(categoryLabels).map(([cat, label]) => ({
    name: label,
    events: events.filter(e => e.category === cat).length,
    registrations: events.filter(e => e.category === cat).reduce((s, e) => s + e.registered, 0),
    color: categoryColors[cat],
  }));

  const topEvents = [...events].sort((a, b) => b.registered - a.registered).slice(0, 5);

  const monthlyData = [
    { month: 'Jan', events: 4, regs: 320 },
    { month: 'Feb', events: 6, regs: 580 },
    { month: 'Mar', events: 8, regs: 940 },
    { month: 'Apr', events: 5, regs: 410 },
    { month: 'May', events: 3, regs: 220 },
  ];

  const totalRegs = events.reduce((s, e) => s + e.registered, 0);
  const avgFill = Math.round(events.reduce((s, e) => s + (e.registered / e.capacity), 0) / events.length * 100);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>Analytics</h1>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.2rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Events', value: events.length, sub: `${events.filter(e => e.status === 'upcoming').length} upcoming`, color: 'var(--blue)' },
          { label: 'Total Registrations', value: totalRegs.toLocaleString(), sub: `${registrations.length} confirmed`, color: 'var(--green)' },
          { label: 'Avg Fill Rate', value: `${avgFill}%`, sub: 'across all events', color: 'var(--gold-d)' },
          { label: 'Categories', value: 6, sub: 'event types', color: 'var(--purple)' },
        ].map((k, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)' }}>
            <div style={{ fontSize: '.78rem', color: 'var(--gray-d)', fontWeight: 500, marginBottom: '.5rem' }}>{k.label}</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '2.2rem', fontWeight: 700, color: k.color, lineHeight: 1 }}>{k.value}</div>
            <div style={{ fontSize: '.73rem', color: 'var(--gray-d)', marginTop: '.3rem' }}>{k.sub}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Bar chart */}
        <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.2rem' }}>Registrations by Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={catData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="registrations" radius={[4, 4, 0, 0]}>
                {catData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.2rem' }}>Events by Category</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={catData} dataKey="events" cx="50%" cy="50%" outerRadius={75} innerRadius={40}>
                  {catData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {catData.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: '.5rem' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '.8rem', flex: 1 }}>{d.name}</span>
                  <span style={{ fontSize: '.8rem', fontWeight: 600 }}>{d.events}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Line chart */}
      <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.2rem' }}>Monthly Registrations Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="regs" stroke="var(--navy)" strokeWidth={2.5} dot={{ r: 4, fill: 'var(--gold)' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top events table */}
      <div style={{ background: 'white', borderRadius: 'var(--r-lg)', padding: '1.5rem', border: '1px solid var(--gray-m)', boxShadow: 'var(--shadow)' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.2rem' }}>🏆 Top Events by Registration</h3>
        {topEvents.map((e, i) => {
          const fill = Math.round((e.registered / e.capacity) * 100);
          return (
            <div key={e.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '.8rem 0', borderBottom: i < 4 ? '1px solid var(--gray)' : 'none' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: i === 0 ? 'var(--gold)' : 'var(--gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.8rem', fontWeight: 700, color: i === 0 ? 'var(--navy)' : 'var(--gray-d)', flexShrink: 0 }}>
                {i + 1}
              </div>
              <div style={{ fontSize: '1.3rem' }}>{e.image}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '.88rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.title}</div>
                <div style={{ height: 4, background: 'var(--gray)', borderRadius: 2, overflow: 'hidden', marginTop: '.4rem' }}>
                  <div style={{ height: '100%', width: `${fill}%`, background: categoryColors[e.category], borderRadius: 2 }} />
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: '.88rem', fontWeight: 700 }}>{e.registered.toLocaleString()}</div>
                <div style={{ fontSize: '.72rem', color: 'var(--gray-d)' }}>{fill}% full</div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
