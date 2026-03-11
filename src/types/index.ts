export type EventCategory = 'academic' | 'cultural' | 'sports' | 'tech' | 'social' | 'workshop';
export type EventStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
export type UserRole = 'student' | 'organizer' | 'admin';
export type RSVPStatus = 'registered' | 'waitlisted' | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department: string;
  studentId: string;
  registeredEvents: string[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  status: EventStatus;
  date: string;
  time: string;
  endTime: string;
  venue: string;
  capacity: number;
  registered: number;
  price: number;
  organizer: string;
  organizerDept: string;
  tags: string[];
  image: string;
  featured: boolean;
  requirements?: string;
  speakers?: Speaker[];
  schedule?: ScheduleItem[];
}

export interface Speaker {
  name: string;
  role: string;
  avatar: string;
}

export interface ScheduleItem {
  time: string;
  activity: string;
}

export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  status: RSVPStatus;
  registeredAt: string;
  ticketCode: string;
  checkedIn: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'reminder' | 'update' | 'success' | 'info';
  read: boolean;
  createdAt: string;
  eventId?: string;
}

export interface Stats {
  totalEvents: number;
  totalRegistrations: number;
  upcomingEvents: number;
  totalStudents: number;
}
