# 🎭 Mock Login Credentials

The IT Ticketing System is now running with **mock authentication** - no backend required!

## 🔑 Login Credentials

### Admin Account
- **Email**: `admin@pacbiz.com`
- **Password**: `admin123`
- **Role**: Admin (full access)

### Technician Account  
- **Email**: `tech@pacbiz.com`
- **Password**: `tech123`
- **Role**: Technician (ticket management)

### User Account
- **Email**: `user@pacbiz.com`
- **Password**: `user123`
- **Role**: User (create/view own tickets)

## 🚀 How to Use

1. **Start the app**: `npm run dev`
2. **Visit**: `http://localhost:3000`
3. **Login** with any of the credentials above
4. **Explore** the dashboard based on your role

## 📊 What You'll See

### Admin Dashboard
- 📈 Statistics cards (open/closed tickets, SLA compliance)
- 📊 Ticket trend charts
- 👥 Technician performance metrics
- 📋 Recent tickets list

### Different Role Experiences
- **Admin**: Full dashboard access
- **Technician**: My tickets, all tickets, performance
- **User**: My tickets, create ticket, profile

## 🎯 Features Working

✅ Authentication & session management  
✅ Role-based navigation  
✅ Responsive dashboard layout  
✅ Interactive charts & statistics  
✅ Mock data for testing  

## 🔧 Switch to Real Backend

When you're ready to connect to a real backend:
1. Update `.env.local` with your API URL
2. Replace mock authentication in `src/app/api/auth/[...nextauth]/route.ts`
3. Update dashboard components to use real API calls

Happy testing! 🎉
