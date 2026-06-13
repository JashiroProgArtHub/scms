# MediFlow - School Clinic Management System

A comprehensive clinical management system for school clinics built with React, TypeScript, and Tailwind CSS.

## 🎯 Features

### Admin Portal
- **Dashboard**: Real-time metrics and quick actions
- **Students Management**: Complete student database with filtering and search
- **Visit Logs**: Track clinical visits with impressions and medications
- **Medicine Requests**: Manage medication requests with approval workflow
- **Medicine Inventory**: Track medicine stock and expiry dates
- **Emergency Cases**: Real-time emergency incident management
- **Emergency Reports**: Detailed logs of emergency responses
- **Student Registration**: Comprehensive student enrollment form

### Student Mobile App
- **Login**: Secure authentication portal
- **Home**: Quick stats and recent visit logs
- **Medical Records**: View visit and emergency logs
- **Profile**: Personal and medical information
- **Settings**: App preferences and notifications

### NSTP Head & Student Responder
- Role-based dashboard views
- Emergency management capabilities
- Student oversight features

## 🛠 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router v6** - Navigation
- **React Hook Form** - Form handling
- **Lucide React** - Icons
- **Vite** - Build tool

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd capstone/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable components
│   └── common/     # Shared UI components
├── features/        # Feature modules
│   ├── admin/      # Admin role features
│   └── student/    # Student role features
├── hooks/          # Custom hooks
├── layouts/        # Layout components
├── types/          # TypeScript types
├── utils/          # Utility functions
├── App.tsx         # Main app with routing
└── main.tsx        # Entry point
```

## 🎨 Design System

### Colors
- **Primary**: Purple (#6b46c1)
- **Success**: Green (#10b981)
- **Warning**: Orange (#f97316)
- **Danger**: Red (#ef4444)
- **Info**: Blue/Teal (#14b8a6)

### Components
- **StatusBadge**: Status indicators with variants
- **MetricCard**: Dashboard metric display
- **DataTable**: Sortable, paginated tables
- **Button**: Primary, secondary, outline, ghost, danger variants
- **Input/TextArea/Select**: Form controls
- **Dialog**: Modal dialogs
- **Sidebar**: Navigation menu
- **Navbar**: Top navigation bar

## 🎭 User Roles

### Admin
- Full system access
- All features enabled
- Desktop-first design

### NSTP Head
- Manage students and emergency cases
- View reports
- Tablet/Desktop friendly

### Student Responder
- Emergency response capabilities
- Student oversight
- Tablet/Desktop friendly

### Student
- View personal medical records
- Emergency help button
- Mobile-first design

## 📱 Responsive Design

- **Desktop** (≥1024px): Full sidebar, all features
- **Tablet** (768px-1023px): Collapsible sidebar, adapted layouts
- **Mobile** (<768px): Bottom navigation, card-based layouts

## 🚀 Getting Started

1. **Development**: `npm run dev` - Start at http://localhost:5173
2. **Navigate**: 
   - Admin: http://localhost:5173/admin/dashboard
   - Student: http://localhost:5173/student/login

## 📝 Default Credentials

The app uses mock data - no credentials required. Log in with any email/password combination.

## 🎬 Features Highlights

- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Smooth animations and transitions
- ✅ Real-time data tables with pagination
- ✅ Form validation (ready for integration)
- ✅ Role-based UI
- ✅ Mock data for demonstration
- ✅ Production-ready code structure
- ✅ Accessibility best practices

## 🔄 State Management

Currently uses React hooks and local state. Ready for integration with:
- Redux Toolkit
- Zustand
- Jotai
- Context API

## 🔌 API Integration Ready

All components are prepared for backend integration:
- Data fetching hooks can be added
- Form submissions prepared
- Mock data easily replaceable with API calls

## 📄 License

This project is part of the Cordova Public College capstone program.

## 👥 Contributors

Capstone Development Team

---

**Next Steps:**
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Explore the UI at http://localhost:5173
4. Customize colors/fonts in `tailwind.config.js`
5. Integrate with backend APIs
