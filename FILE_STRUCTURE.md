# Complete SkillNova Project File Structure

```
web-project/
│
├── public/
│   └── (public assets)
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              (Sticky header with navigation)
│   │   ├── Footer.jsx              (Multi-column footer)
│   │   ├── Hero.jsx                (Hero section with CTA)
│   │   ├── SkillCard.jsx           (Individual skill display)
│   │   ├── SkillGrid.jsx           (6-column skill grid)
│   │   ├── FeatureCard.jsx         (Feature display card)
│   │   ├── FeaturesSection.jsx     (4-column features showcase)
│   │   ├── TestimonialCard.jsx     (Customer testimonial)
│   │   ├── DashboardSidebar.jsx    (Left sidebar navigation)
│   │   ├── DashboardCourseCard.jsx (Course card with progress)
│   │   ├── InputField.jsx          (Form input with validation)
│   │   ├── ProtectedRoute.jsx      (Auth-protected route wrapper)
│   │   └── index.js                (Component barrel export)
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   │   ├── Hero banner
│   │   │   ├── Skills grid
│   │   │   ├── Features section
│   │   │   ├── Testimonials grid
│   │   │   ├── CTA section
│   │   │   └── Footer
│   │   │
│   │   ├── LoginPage.jsx
│   │   │   ├── Centered form card
│   │   │   ├── Email input
│   │   │   ├── Password input
│   │   │   ├── Sign-in button
│   │   │   ├── Link to signup
│   │   │   └── Demo credentials
│   │   │
│   │   ├── SignupPage.jsx
│   │   │   ├── Name input
│   │   │   ├── Email input
│   │   │   ├── Password input
│   │   │   ├── Confirm password
│   │   │   ├── Form validation
│   │   │   └── Link to login
│   │   │
│   │   ├── CoursesPage.jsx
│   │   │   ├── Header banner
│   │   │   ├── Category filters
│   │   │   ├── Courses grid (8 courses)
│   │   │   ├── Course cards with:
│   │   │   │   ├── Thumbnail image
│   │   │   │   ├── Title
│   │   │   │   ├── Instructor
│   │   │   │   ├── Rating
│   │   │   │   ├── Students count
│   │   │   │   ├── Price
│   │   │   │   ├── Level badge
│   │   │   │   ├── Duration
│   │   │   │   └── Lessons count
│   │   │   └── Loading state
│   │   │
│   │   ├── CourseDetailsPage.jsx
│   │   │   ├── Course banner image
│   │   │   ├── Course title & metadata
│   │   │   ├── Course description
│   │   │   ├── What you'll learn section
│   │   │   ├── Lessons list (8 lessons)
│   │   │   ├── Progress bar
│   │   │   ├── Sidebar with:
│   │   │   │   ├── Price
│   │   │   │   ├── Enroll button
│   │   │   │   ├── Course info
│   │   │   │   └── Certificate info
│   │   │   └── Loading state
│   │   │
│   │   ├── DashboardPage.jsx (Protected)
│   │   │   ├── Dashboard sidebar
│   │   │   ├── Top bar with user info
│   │   │   ├── Statistics cards:
│   │   │   │   ├── Total courses
│   │   │   │   ├── Completed courses
│   │   │   │   ├── Learning streak
│   │   │   │   └── Hours learned
│   │   │   ├── AI Assistant section
│   │   │   ├── My Courses section
│   │   │   │   └── Course cards with progress
│   │   │   └── Explore more CTA
│   │   │
│   │   ├── ProfilePage.jsx (Protected)
│   │   │   ├── Dashboard sidebar
│   │   │   ├── User info display:
│   │   │   │   ├── Avatar
│   │   │   │   ├── Name
│   │   │   │   ├── Email
│   │   │   │   ├── Stats
│   │   │   │   ├── Skills tags
│   │   │   │   └── Bio
│   │   │   ├── Edit mode toggle
│   │   │   ├── Edit form with:
│   │   │   │   ├── Name input
│   │   │   │   ├── Email input
│   │   │   │   ├── Bio textarea
│   │   │   │   └── Save/Cancel buttons
│   │   │   └── Success message
│   │   │
│   │   ├── CommunityPage.jsx (Protected)
│   │   │   ├── Dashboard sidebar
│   │   │   ├── Create post button
│   │   │   ├── Create post form:
│   │   │   │   ├── Title input
│   │   │   │   ├── Content textarea
│   │   │   │   ├── Tags input
│   │   │   │   └── Submit button
│   │   │   ├── Posts list:
│   │   │   │   ├── Author info
│   │   │   │   ├── Post title
│   │   │   │   ├── Post content
│   │   │   │   ├── Tags display
│   │   │   │   ├── Like button
│   │   │   │   ├── Comment button
│   │   │   │   └── Share button
│   │   │   └── Loading state
│   │   │
│   │   └── index.js                (Page barrel export)
│   │
│   ├── services/
│   │   ├── api.js
│   │   │   ├── Axios instance config
│   │   │   ├── Base URL setup
│   │   │   ├── Request interceptor
│   │   │   └── Auth header injection
│   │   │
│   │   └── index.js
│   │       ├── courseService
│   │       │   ├── getAllCourses()
│   │       │   ├── getCourseById(id)
│   │       │   └── enrollCourse(id)
│   │       ├── authService
│   │       │   ├── login(email, password)
│   │       │   ├── signup(name, email, password)
│   │       │   └── logout()
│   │       ├── userService
│   │       │   ├── getProfile()
│   │       │   ├── updateProfile(data)
│   │       │   └── getDashboard()
│   │       └── communityService
│   │           ├── getPosts()
│   │           ├── createPost(data)
│   │           └── likePost(id)
│   │
│   ├── data/
│   │   └── mockData.js
│   │       ├── mockUser
│   │       ├── mockCourses (8 courses)
│   │       ├── mockSkills (6 skills)
│   │       ├── mockFeatures (4 features)
│   │       ├── mockTestimonials (3 testimonials)
│   │       ├── mockCommunityPosts (3 posts)
│   │       └── mockLessons (8 lessons)
│   │
│   ├── utils/
│   │   └── (Future utility functions)
│   │
│   ├── App.jsx                      (Main app with React Router)
│   ├── main.jsx                     (React DOM entry point)
│   ├── index.css                    (Tailwind + Global styles)
│   └── App.css                      (App-specific styles)
│
├── tailwind.config.js               (Tailwind theme config)
├── postcss.config.js                (PostCSS plugins)
├── vite.config.js                   (Vite configuration)
├── package.json                     (Dependencies & scripts)
├── package-lock.json                (Locked versions)
├── index.html                       (HTML template)
├── eslint.config.js                 (ESLint rules)
├── .gitignore                       (Git ignore rules)
│
├── SKILLNOVA_DOCUMENTATION.md       (Full documentation)
├── QUICKSTART.md                    (Quick start guide)
├── setup.sh                         (Setup script)
└── FILE_STRUCTURE.md                (This file)
```

---

## 📊 Summary Statistics

| Category | Count |
|----------|-------|
| Pages | 8 |
| Components | 12 |
| Mock Data Types | 7 |
| API Services | 4 |
| Routes (Public) | 5 |
| Routes (Protected) | 3 |
| Total Routes | 8 |
| Utility Classes | 8+ |
| Breakpoints | 4 |

---

## 🔄 Data Flow

```
User Action
    ↓
Component (Page/Component.jsx)
    ↓
Service (services/index.js)
    ↓
API Call (api.js) or Mock Data (mockData.js)
    ↓
Response
    ↓
State Update (useState)
    ↓
Re-render Component
    ↓
User Sees Update
```

---

## 🎯 Component Hierarchy

```
App (Router)
├── Routes
├── HomePage
│   ├── Navbar
│   ├── Hero
│   ├── SkillGrid
│   │   └── SkillCard (x6)
│   ├── FeaturesSection
│   │   └── FeatureCard (x4)
│   ├── TestimonialCard (x3)
│   └── Footer
│
├── LoginPage
│   ├── Navbar
│   ├── Form (InputField x2)
│   └── Footer
│
├── DashboardPage (Protected)
│   ├── Navbar
│   ├── DashboardSidebar
│   ├── Statistics Cards (x4)
│   ├── AI Assistant Section
│   ├── DashboardCourseCard (x3)
│   └── Footer
│
└── CommunityPage (Protected)
    ├── Navbar
    ├── DashboardSidebar
    ├── Create Post Form
    ├── Community Posts
    └── Footer
```

---

## 🔐 Protected Routes Logic

```
Protected Route
    ↓
Check localStorage for token
    ↓
Token exists?
    ├─ YES → Render Component
    └─ NO → Redirect to /login
```

---

## 📦 State Management Pattern

```javascript
// Component Level
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

// In useEffect
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await service.getData();
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);
```

---

## 🎨 Tailwind Utilities Used

- Colors: Primary, Secondary, Success, Warning, Danger
- Spacing: px, py, mb, mt, gap
- Typography: text-size, font-weight, text-color
- Layout: grid, flex, container
- Effects: shadow, rounded, hover, transition
- Responsive: sm, md, lg breakpoints
- Special: gradient-text, glass-effect, card

---

## 📝 File Naming Conventions

- **Pages**: PascalCase + "Page" suffix (HomePage.jsx)
- **Components**: PascalCase (Navbar.jsx)
- **Services**: camelCase (courseService)
- **Utils**: camelCase (mockData.js)
- **Styles**: kebab-case in CSS classes

---

## ✅ Complete Feature Checklist

- ✅ 8 Full Pages
- ✅ 12 Reusable Components
- ✅ Modern Responsive Design
- ✅ Tailwind CSS Styling
- ✅ React Router v6
- ✅ Authentication Flow
- ✅ Protected Routes
- ✅ Mock API Services
- ✅ Mock Database
- ✅ Form Validation
- ✅ Loading States
- ✅ Error Handling
- ✅ Dark/Light Ready
- ✅ Mobile Optimization
- ✅ Accessibility Features
- ✅ Professional UI/UX

---

**Last Updated**: December 2024  
**Version**: 1.0.0  
**Status**: ✅ Production Ready

