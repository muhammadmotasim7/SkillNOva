# SkillNova - Visual Component & Page Map

## 🎨 Component Dependency Tree

```
App.jsx (Main)
│
├─ React Router
│  ├─ Route: /
│  │  └─ HomePage
│  │     ├─ Navbar
│  │     ├─ Hero
│  │     ├─ SkillGrid
│  │     │  └─ SkillCard (x6)
│  │     ├─ FeaturesSection
│  │     │  └─ FeatureCard (x4)
│  │     ├─ TestimonialCard (x3)
│  │     └─ Footer
│  │
│  ├─ Route: /login
│  │  └─ LoginPage
│  │     ├─ Navbar
│  │     ├─ InputField (x2)
│  │     └─ Footer
│  │
│  ├─ Route: /signup
│  │  └─ SignupPage
│  │     ├─ Navbar
│  │     ├─ InputField (x4)
│  │     └─ Footer
│  │
│  ├─ Route: /courses
│  │  └─ CoursesPage
│  │     ├─ Navbar
│  │     ├─ Filter Buttons
│  │     ├─ Course Cards (x8)
│  │     └─ Footer
│  │
│  ├─ Route: /courses/:id
│  │  └─ CourseDetailsPage
│  │     ├─ Navbar
│  │     ├─ Course Banner
│  │     ├─ Course Info
│  │     ├─ Lessons (x8)
│  │     └─ Footer
│  │
│  ├─ ProtectedRoute: /dashboard
│  │  └─ DashboardPage
│  │     ├─ Navbar
│  │     ├─ DashboardSidebar
│  │     ├─ Stats Cards (x4)
│  │     ├─ AI Assistant
│  │     ├─ DashboardCourseCard (x3)
│  │     └─ Footer
│  │
│  ├─ ProtectedRoute: /profile
│  │  └─ ProfilePage
│  │     ├─ Navbar
│  │     ├─ DashboardSidebar
│  │     ├─ Profile Info
│  │     ├─ Skills Tags
│  │     ├─ Edit Form
│  │     ├─ InputField (x3)
│  │     └─ Footer
│  │
│  └─ ProtectedRoute: /community
│     └─ CommunityPage
│        ├─ Navbar
│        ├─ DashboardSidebar
│        ├─ Create Post Form
│        ├─ InputField (x3)
│        ├─ Posts List
│        ├─ Post Cards
│        └─ Footer
```

---

## 🛣️ Route Map

```
┌─────────────────────────────────────────────────────────────┐
│                    SKILLNOVA ROUTES                         │
└─────────────────────────────────────────────────────────────┘

PUBLIC ROUTES (No Authentication Required)
├─ /                          → HomePage
├─ /login                      → LoginPage
├─ /signup                      → SignupPage
├─ /courses                     → CoursesPage
└─ /courses/:id               → CourseDetailsPage

PROTECTED ROUTES (Authentication Required)
├─ /dashboard                  → DashboardPage
├─ /profile                    → ProfilePage
└─ /community                  → CommunityPage

REDIRECTS
└─ Not logged in accessing /dashboard → redirects to /login
```

---

## 📊 Data Flow Architecture

```
┌────────────────────────────────────────────────────────────┐
│                     USER INTERACTION                       │
└────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────┐
│                    PAGE COMPONENT                          │
│ (HomePage, DashboardPage, etc.)                           │
└────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────┐
│            REUSABLE COMPONENTS                             │
│ (Navbar, Hero, SkillCard, InputField, etc.)              │
└────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────┐
│        STATE MANAGEMENT (useState, useEffect)              │
│ loading, data, error, form state                          │
└────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────┐
│              SERVICE LAYER                                 │
│ courseService, authService, userService, etc.            │
└────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────┐
│          API LAYER (services/api.js)                       │
│     Axios Instance with Auth Interceptor                  │
└────────────────────────────────────────────────────────────┘
                         ↙            ↘
            ┌────────────────┐  ┌────────────────┐
            │  MOCK DATA     │  │   REAL API     │
            │(Development)   │  │(Production)    │
            └────────────────┘  └────────────────┘
                         ↘            ↙
┌────────────────────────────────────────────────────────────┐
│                    RESPONSE                                │
└────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────┐
│        SET STATE & RE-RENDER                              │
└────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────┐
│        USER SEES UPDATED UI                               │
└────────────────────────────────────────────────────────────┘
```

---

## 🎯 Component Usage Matrix

```
Component           │ Home │ Login │ Signup │ Courses │ Dashboard │ Profile │ Community
──────────────────┼──────┼───────┼────────┼─────────┼───────────┼─────────┼──────────
Navbar            │  ✓   │   ✓   │   ✓    │    ✓    │     ✓     │    ✓    │    ✓
Footer            │  ✓   │   ✓   │   ✓    │    ✓    │     ✓     │    ✓    │    ✓
Hero              │  ✓   │       │        │         │           │         │
SkillCard         │  ✓   │       │        │         │           │         │
SkillGrid         │  ✓   │       │        │         │           │         │
FeatureCard       │  ✓   │       │        │         │           │         │
FeaturesSection   │  ✓   │       │        │         │           │         │
TestimonialCard   │  ✓   │       │        │         │           │         │
DashboardSidebar  │      │       │        │         │     ✓     │    ✓    │    ✓
DashboardCard     │      │       │        │         │     ✓     │         │
InputField        │      │   ✓   │   ✓    │         │           │    ✓    │    ✓
ProtectedRoute    │      │       │        │         │     ✓     │    ✓    │    ✓
```

---

## 📱 Responsive Breakpoints

```
Mobile (< 640px)
├─ Single column layouts
├─ Full-width buttons
├─ Hamburger menu in Navbar
└─ Stack sidebar under header

Tablet (640px - 1024px)
├─ 2-column grids
├─ Side drawer navigation
├─ Medium spacing
└─ Optimized touch targets

Desktop (> 1024px)
├─ 3+ column grids
├─ Fixed sidebar navigation
├─ Full horizontal layout
└─ Maximum content width
```

---

## 🔐 Authentication Flow

```
START
  ↓
Is Token in localStorage?
  ├─ YES → Allow access to protected routes
  │         └─ Show Dashboard/Profile/Community
  │
  └─ NO → Redirect to Login
           ↓
        Click Login → Fill email/password
           ↓
        Submit Form → Call authService.login()
           ↓
        Mock API Response → Store token in localStorage
           ↓
        Navigate to /dashboard
           ↓
        Dashboard accessible
           ↓
        Click Logout → Clear localStorage
           ↓
        Redirect to /login
```

---

## 📊 State Management Pattern

```
Component Mounts
      ↓
  useEffect Hook
      ↓
  Set loading = true
      ↓
  Call Service/API
      ↓
  Response Received
      ↓
  ├─ Success: Set data, loading = false
  └─ Error: Set error, loading = false
      ↓
  Component Re-renders
      ↓
  ├─ If loading: Show spinner
  ├─ If error: Show error message
  └─ If data: Show content
```

---

## 🎨 Style Architecture

```
Tailwind CSS
├─ Utility Classes
│  ├─ Color (text-blue-600, bg-gray-50)
│  ├─ Spacing (p-8, mt-4, gap-6)
│  ├─ Layout (flex, grid, container)
│  ├─ Effects (shadow, rounded, hover)
│  └─ Responsive (md:grid-cols-2, lg:grid-cols-3)
│
├─ Custom Utilities (index.css)
│  ├─ .container-custom
│  ├─ .btn-primary, .btn-secondary, .btn-outline
│  ├─ .card, .card-hover
│  ├─ .gradient-text
│  └─ .glass-effect
│
└─ Component Styles
   ├─ Inline Tailwind classes
   └─ Responsive design
```

---

## 📦 Dependencies Relationship

```
React (Core)
├─ React Router DOM (Routing)
│  └─ App.jsx routes
│
├─ Axios (API Calls)
│  └─ services/index.js
│
└─ Tailwind CSS (Styling)
   ├─ tailwind.config.js
   ├─ postcss.config.js
   └─ index.css
```

---

## 🔄 Component Communication

```
Parent Component (Page)
       ↓ props
Child Component (Component)
       ↓ callback prop
Parent Component (Page)
       ↓ state update
       ↓ Re-render with new state
Child Component (Component)
       ↓ displays updated props
```

Example:
```jsx
// HomePage.jsx (Parent)
<SkillGrid /> 

// SkillGrid.jsx (Child)
import { SkillCard } from "./SkillCard";
<SkillCard icon={skill.icon} name={skill.name} />

// SkillCard.jsx (Child)
export default function SkillCard({ icon, name })
```

---

## 🎯 User Journey Map

```
GUEST USER
Home → Explore → Login → Signup → Dashboard

RETURNING USER
Home → Login → Dashboard → Profile/Courses/Community

COURSE EXPLORER
Home → Courses → Course Details → Enroll

COMMUNITY CONTRIBUTOR
Dashboard → Community → Create Post → View Post
```

---

## 📋 Form Flow

```
Form Component
    ↓ (render)
    ↓
User Input
    ↓
onChange Handler → Update State
    ↓
Real-time Validation → Show Error
    ↓
Submit Button Click
    ↓
Validate All Fields
    ├─ Invalid: Show errors
    └─ Valid: 
       ↓
    API/Service Call
       ↓
    ├─ Success: Navigate/Close form
    └─ Error: Show error message
```

---

## 🖼️ Page Sections Overview

### HomePage Sections (top to bottom)
1. Navbar
2. Hero (banner, CTA)
3. SkillGrid (6 skills)
4. FeaturesSection (4 features)
5. Testimonials (3 cards)
6. CTA Banner
7. Footer

### DashboardPage Sections (left to right)
1. Sidebar (fixed left)
2. Main Content
   - Top bar with user info
   - Stats cards (4 cards)
   - AI Assistant section
   - My Courses section

### CoursesPage Sections
1. Navbar
2. Header banner
3. Filter buttons
4. Course grid (3 columns)
5. Footer

---

## ✅ Feature Implementation Checklist

```
Core Features
├─ Navigation
│  ├─ ✓ Navbar with menu
│  ├─ ✓ Mobile hamburger
│  └─ ✓ Footer with links
│
├─ Authentication
│  ├─ ✓ Login page
│  ├─ ✓ Signup page
│  ├─ ✓ Protected routes
│  └─ ✓ Logout
│
├─ Courses
│  ├─ ✓ Course listing
│  ├─ ✓ Filtering
│  ├─ ✓ Course details
│  └─ ✓ Enrollment
│
├─ Dashboard
│  ├─ ✓ Stats display
│  ├─ ✓ My courses
│  ├─ ✓ Progress tracking
│  └─ ✓ AI Assistant
│
├─ Profile
│  ├─ ✓ User info
│  ├─ ✓ Edit mode
│  ├─ ✓ Skills display
│  └─ ✓ Bio section
│
└─ Community
   ├─ ✓ Post creation
   ├─ ✓ Posts feed
   ├─ ✓ Likes & comments
   └─ ✓ Tags system
```

---

## 🚀 Ready to Launch!

Your SkillNova application is fully structured and ready for:
1. Development
2. Testing
3. Customization
4. Production deployment

**Start with**: `npm install && npm run dev`

