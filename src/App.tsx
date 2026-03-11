import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from './hooks/useApp';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import MyTicketsPage from './pages/MyTicketsPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';
import { CreateEventPage, AttendeesPage, AnalyticsPage } from './pages/AdminPages';
import { Search, Bell } from 'lucide-react';

function AppShell() {
  const { activePage, setActivePage, unreadCount, currentUser } = useApp();

  const pageTitles: Record<string, string> = {
    dashboard: 'Dashboard',
    events: 'Browse Events',
    'event-detail': 'Event Details',
    'my-tickets': 'My Tickets',
    notifications: 'Notifications',
    'create-event': 'Create Event',
    attendees: 'Attendees',
    analytics: 'Analytics',
    settings: 'Settings',
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <DashboardPage />;
      case 'events': return <EventsPage />;
      case 'event-detail': return <EventDetailPage />;
      case 'my-tickets': return <MyTicketsPage />;
      case 'notifications': return <NotificationsPage />;
      case 'create-event': return <CreateEventPage />;
      case 'attendees': return <AttendeesPage />;
      case 'analytics': return <AnalyticsPage />;
      case 'settings': return <SettingsPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ marginLeft: 260, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Topbar */}
        <div style={{
          background: 'white', borderBottom: '1px solid var(--gray-m)',
          padding: '.9rem 2rem', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 40,
        }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.3rem', fontWeight: 700 }}>
              {pageTitles[activePage] || 'UniEvents'}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', background: 'var(--gray)', borderRadius: '3rem', padding: '.5rem 1rem', width: 200 }}>
              <Search size={14} style={{ color: 'var(--gray-d)' }} />
              <input placeholder="Search..." style={{ border: 'none', background: 'transparent', fontSize: '.85rem', outline: 'none', width: '100%', fontFamily: 'Outfit,sans-serif' }} />
            </div>
            <button onClick={() => setActivePage('notifications')} style={{
              position: 'relative', width: 38, height: 38, borderRadius: '50%',
              background: 'var(--gray)', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Bell size={16} style={{ color: 'var(--navy)' }} />
              {unreadCount > 0 && (
                <div style={{
                  position: 'absolute', top: 6, right: 6, width: 8, height: 8,
                  background: 'var(--red)', borderRadius: '50%', border: '2px solid white',
                }} />
              )}
            </button>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg,var(--gold),var(--gold-d))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '.9rem', color: 'var(--navy)', cursor: 'pointer',
            }}>
              {currentUser.name.charAt(0)}
            </div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ padding: '2rem', flex: 1, overflow: 'auto' }}>
          <AnimatePresence mode="wait">
            <motion.div key={activePage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { isLoggedIn } = useApp();
  return (
    <AnimatePresence mode="wait">
      {isLoggedIn ? (
        <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <AppShell />
        </motion.div>
      ) : (
        <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <LoginPage />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
