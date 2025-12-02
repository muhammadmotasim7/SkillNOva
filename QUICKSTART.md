# SkillNova - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```
This starts a local development server (usually on `http://localhost:5173`)

### Step 3: Open in Browser
Navigate to the URL shown in terminal and start exploring!

---

## 🎯 Demo Login Credentials

```
Email: demo@skillnova.com
Password: demo123
```

---

## 📍 Key Pages to Visit

| Page | URL | Status | Description |
|------|-----|--------|-------------|
| Home | `/` | Public | Landing page with hero, skills, features |
| Courses | `/courses` | Public | Browse all available courses |
| Course Details | `/courses/1` | Public | View course details and lessons |
| Login | `/login` | Public | Sign in with demo credentials |
| Signup | `/signup` | Public | Create new account |
| Dashboard | `/dashboard` | Protected | View learning stats and enrolled courses |
| Profile | `/profile` | Protected | View/edit user profile |
| Community | `/community` | Protected | Share and discuss with other learners |

---

## 🔐 Authentication Flow

1. **Not Logged In**: Access public pages (Home, Courses, Login, Signup)
2. **Click "Sign In"**: Navigate to login page
3. **Use Demo Credentials**: 
   - Email: `demo@skillnova.com`
   - Password: `demo123`
4. **Redirected to Dashboard**: Now access protected pages
5. **Protected Pages**: Dashboard, Profile, Community

---

## 💻 Available Commands

```bash
# Development
npm run dev          # Start dev server with hot reload

# Building
npm run build        # Build for production
npm run preview      # Preview production build locally

# Linting
npm run lint         # Run ESLint checks
```

---

## 🎨 Customization Guide

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: "#0ea5e9",  // Change this
  },
}
```

### Add New Page
1. Create file in `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`
3. Import component

### Add New Component
1. Create file in `src/components/NewComponent.jsx`
2. Export in `src/components/index.js`
3. Import and use in pages

---

## 🔗 API Endpoints (Mock)

All API calls are mocked in development. To use real APIs:

1. Update endpoints in `src/services/api.js`
2. Replace mock functions in `src/services/index.js`
3. Configure `.env` file with API URL

Example:
```javascript
// Before (mock)
return new Promise(resolve => {
  setTimeout(() => resolve({ data: mockCourses }), 500);
});

// After (real API)
return api.get("/courses");
```

---

## 🐛 Common Issues

### Issue: Port 5173 already in use
**Solution:**
```bash
npm run dev -- --port 3000
```

### Issue: Tailwind styles not showing
**Solution:**
- Check if `index.css` is imported in `main.jsx`
- Verify `tailwind.config.js` has correct content paths
- Restart dev server

### Issue: Login not working
**Solution:**
- Use demo credentials: `demo@skillnova.com` / `demo123`
- Check browser console for errors
- Clear localStorage: `localStorage.clear()`

---

## 📱 Testing Responsive Design

### Using DevTools
1. Open DevTools (F12)
2. Click device toolbar icon
3. Select different devices to test

### Breakpoints Used
- `sm`: 640px
- `md`: 768px  
- `lg`: 1024px
- `xl`: 1280px

---

## 🎓 Learning Resources

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind UI](https://tailwindui.com/)

### React
- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)

### Vite
- [Vite Guide](https://vitejs.dev/guide/)

---

## 📚 Project Structure Recap

```
src/
├── components/   → Reusable UI components
├── pages/        → Full page components
├── services/     → API & business logic
├── data/         → Mock data
├── App.jsx       → Main app with routing
└── index.css     → Global styles (Tailwind)
```

---

## 🚀 Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run dev`
3. ✅ Visit `http://localhost:5173`
4. ✅ Test demo login
5. ✅ Explore all pages
6. ✅ Customize colors and content
7. ✅ Connect real APIs
8. ✅ Deploy to production

---

## 💡 Pro Tips

- Use **React DevTools** browser extension for debugging
- Test on mobile using browser DevTools device mode
- Check console for any warnings or errors
- Use mock data as template for real API responses
- Keep components small and reusable
- Use Tailwind's utility classes for styling

---

## 🎉 Ready to Build?

You now have a fully functional React + Tailwind frontend ready for your backend integration!

**Happy Coding!** 🚀

