import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Event, Registration, Notification } from '../types';
import { mockUser, mockAdmin, mockEvents, mockRegistrations, mockNotifications } from '../data/mockData';

interface AppContextType {
  currentUser: User;
  setCurrentUser: (u: User) => void;
  events: Event[];
  registrations: Registration[];
  notifications: Notification[];
  isLoggedIn: boolean;
  isAdmin: boolean;
  login: (email: string, role?: 'student' | 'admin') => void;
  logout: () => void;
  registerForEvent: (eventId: string) => void;
  unregisterFromEvent: (eventId: string) => void;
  markNotificationRead: (id: string) => void;
  addEvent: (event: Event) => void;
  updateEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
  activePage: string;
  setActivePage: (p: string) => void;
  selectedEvent: Event | null;
  setSelectedEvent: (e: Event | null) => void;
  unreadCount: number;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(mockUser);
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [registrations, setRegistrations] = useState<Registration[]>(mockRegistrations);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [activePage, setActivePage] = useState('home');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const isAdmin = currentUser.role === 'admin';
  const unreadCount = notifications.filter(n => !n.read).length;

  const login = (email: string, role: 'student' | 'admin' = 'student') => {
    setCurrentUser(role === 'admin' ? mockAdmin : { ...mockUser, email });
    setIsLoggedIn(true);
    setActivePage('dashboard');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setActivePage('home');
  };

  const registerForEvent = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event || event.registered >= event.capacity) return;

    const newReg: Registration = {
      id: `r${Date.now()}`,
      eventId,
      userId: currentUser.id,
      status: 'registered',
      registeredAt: new Date().toISOString(),
      ticketCode: `ZF-${eventId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      checkedIn: false,
    };

    setRegistrations(prev => [...prev, newReg]);
    setCurrentUser(prev => ({ ...prev, registeredEvents: [...prev.registeredEvents, eventId] }));
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, registered: e.registered + 1 } : e));

    const newNotif: Notification = {
      id: `n${Date.now()}`,
      title: '✅ Registration Confirmed!',
      message: `You're registered for "${event.title}". Your ticket is ready.`,
      type: 'success',
      read: false,
      createdAt: new Date().toISOString(),
      eventId,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const unregisterFromEvent = (eventId: string) => {
    setRegistrations(prev => prev.filter(r => !(r.eventId === eventId && r.userId === currentUser.id)));
    setCurrentUser(prev => ({ ...prev, registeredEvents: prev.registeredEvents.filter(id => id !== eventId) }));
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, registered: Math.max(0, e.registered - 1) } : e));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addEvent = (event: Event) => setEvents(prev => [event, ...prev]);

  const updateEvent = (event: Event) => setEvents(prev => prev.map(e => e.id === event.id ? event : e));

  const deleteEvent = (id: string) => setEvents(prev => prev.filter(e => e.id !== id));

  return (
    <AppContext.Provider value={{
      currentUser, setCurrentUser, events, registrations, notifications,
      isLoggedIn, isAdmin, login, logout,
      registerForEvent, unregisterFromEvent, markNotificationRead,
      addEvent, updateEvent, deleteEvent,
      activePage, setActivePage, selectedEvent, setSelectedEvent, unreadCount,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
