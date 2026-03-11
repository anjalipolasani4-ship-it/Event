# 🎓 UniEvents — University Event Management App

A full-featured university event management platform built with **React + Vite + TypeScript + Framer Motion**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser at http://localhost:5173
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx         # Navigation sidebar
│   └── EventCard.tsx       # Reusable event card
├── pages/
│   ├── LoginPage.tsx       # Auth (login/signup)
│   ├── DashboardPage.tsx   # Home dashboard
│   ├── EventsPage.tsx      # Browse & filter events
│   ├── EventDetailPage.tsx # Event info + registration
│   ├── MyTicketsPage.tsx   # Tickets with QR codes
│   ├── NotificationsPage.tsx
│   ├── SettingsPage.tsx
│   └── AdminPages.tsx      # Create Event, Attendees, Analytics
├── hooks/
│   └── useApp.tsx          # Global state (Context API)
├── types/
│   └── index.ts            # TypeScript interfaces
├── data/
│   └── mockData.ts         # Sample events & users
└── styles/
    └── globals.css
```

---

## ✨ Features

### Student View
- 🔐 Login / Signup (student or admin role)
- 🏠 Dashboard with stats & upcoming events
- 🔍 Browse & filter events (category, status, price, sort)
- 📄 Event detail with schedule, speakers, capacity bar
- ✅ Register / unregister for events
- 🎫 My Tickets with visual QR codes
- 🔔 Notifications with mark-as-read
- ⚙️ Settings with toggle preferences

### Admin View
- 📊 Analytics dashboard (charts via Recharts)
- ➕ Create new events form
- 👥 Attendees table with search & filter
- 🗑️ Manage all events

---

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI components |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| Framer Motion | Page transitions & animations |
| Recharts | Analytics charts |
| Lucide React | Icons |
| date-fns | Date formatting |
| React Router DOM | (ready to extend) |

---

## 🔑 Demo Login

Click **Sign In** on the login page (no real credentials required).

- **Student**: default role — browse events, register, view tickets
- **Admin**: click "Admin" role button — access analytics, create events, view attendees

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```
