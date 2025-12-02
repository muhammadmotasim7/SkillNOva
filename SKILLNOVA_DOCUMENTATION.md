# SkillNova - React + Tailwind Frontend
## Complete Project Documentation

### 📁 Project Structure

```
web-project/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Top navigation bar
│   │   ├── Footer.jsx              # Footer component
│   │   ├── Hero.jsx                # Hero banner section
│   │   ├── SkillCard.jsx           # Individual skill card
│   │   ├── SkillGrid.jsx           # Skills grid layout
│   │   ├── FeatureCard.jsx         # Feature card component
│   │   ├── FeaturesSection.jsx     # Features showcase section
│   │   ├── TestimonialCard.jsx     # Testimonial card
│   │   ├── DashboardSidebar.jsx    # Dashboard navigation sidebar
│   │   ├── DashboardCourseCard.jsx # Course card with progress
│   │   ├── InputField.jsx          # Reusable input component
│   │   ├── ProtectedRoute.jsx      # Route protection wrapper
│   │   └── index.js                # Component exports
│   │
│   ├── pages/
│   │   ├── HomePage.jsx            # Home page (public)
│   │   ├── LoginPage.jsx           # Login page (public)
│   │   ├── SignupPage.jsx          # Signup page (public)
│   │   ├── CoursesPage.jsx         # Courses listing (public)
│   │   ├── CourseDetailsPage.jsx   # Course details (public)
│   │   ├── DashboardPage.jsx       # Dashboard (protected)
│   │   ├── ProfilePage.jsx         # User profile (protected)
│   │   ├── CommunityPage.jsx       # Community posts (protected)
│   │   └── index.js                # Page exports
│   │
│   ├── services/
│   │   ├── api.js                  # Axios instance configuration
│   │   └── index.js                # API service functions
│   │
│   ├── data/
│   │   └── mockData.js             # Mock data for development
│   │
│   ├── utils/
│   │   └── (utility functions)
│   │
│   ├── App.jsx                     # Main app with routing
│   ├── main.jsx                    # React DOM render
│   ├── index.css                   # Tailwind styles & globals
│   ├── App.css                     # App-specific styles
│   └── assets/                     # Image assets
│
├── tailwind.config.js              # Tailwind configuration
├── postcss.config.js               # PostCSS configuration
├── package.json                    # Dependencies
├── vite.config.js                  # Vite configuration
├── index.html                      # HTML template
└── README.md                       # Documentation
```

---

## 🚀 Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 📄 Features Implemented

### ✅ Pages (8 Total)

1. **Home Page** (`/`)
   - Hero section with call-to-action
   - Skills grid showcase
   - Features section
   - Testimonials
   - CTA section
   - Responsive design

2. **Login Page** (`/login`)
   - Email & password fields
   - Form validation
   - Demo credentials provided
   - Link to signup

3. **Signup Page** (`/signup`)
   - Name, email, password fields
   - Password confirmation
   - Input validation
   - Error handling

4. **Courses Page** (`/courses`)
   - Grid of 8 courses
   - Filter by category
   - Course cards with ratings & enrollment
   - Responsive layout

5. **Course Details Page** (`/courses/:id`)
   - Course information
   - Instructor details
   - Lessons list with progress
   - Enrollment button
   - Sidebar with course metadata

6. **Dashboard Page** (`/dashboard`) - Protected
   - User welcome message
   - Statistics cards (courses, completion, streak, hours)
   - AI Assistant quick-access
   - My Courses section with progress

7. **Profile Page** (`/profile`) - Protected
   - User information display
   - Skills showcase
   - Bio section
   - Edit mode for profile updates

8. **Community Page** (`/community`) - Protected
   - List of community posts
   - Create post form
   - Like and comment functionality
   - Tags system

---

## 🎨 Components (12 Reusable)

### 1. **Navbar**
- Logo with gradient text
- Desktop and mobile navigation
- Authentication links
- Sticky positioning
- Mobile hamburger menu

### 2. **Footer**
- Multiple columns (Brand, Quick Links, Learning, Contact)
- Social links
- Copyright info
- Fully responsive

### 3. **Hero**
- Animated background blobs
- Compelling headline
- CTA buttons
- Statistics showcase

### 4. **SkillCard**
- Icon display
- Title and description
- Course count
- Hover animation

### 5. **SkillGrid**
- Grid layout for skills
- 6 skill categories
- Responsive columns

### 6. **FeatureCard**
- Feature icon
- Title and description
- Hover shadow effect

### 7. **FeaturesSection**
- 4-column grid
- Feature cards showcase
- Section title and description

### 8. **TestimonialCard**
- User avatar
- Rating stars
- Quote display
- User info

### 9. **DashboardSidebar**
- Fixed navigation menu
- Active state styling
- Logout functionality
- Icons for each section

### 10. **DashboardCourseCard**
- Course thumbnail
- Title and instructor
- Progress bar
- Continue learning link

### 11. **InputField**
- Label with asterisk for required
- Error message display
- Focus ring styling
- Supports multiple input types

### 12. **ProtectedRoute**
- Route protection wrapper
- Redirects to login if not authenticated
- Used with React Router

---

## 🛣️ Routing Configuration

```
/ → HomePage (public)
/login → LoginPage (public)
/signup → SignupPage (public)
/courses → CoursesPage (public)
/courses/:id → CourseDetailsPage (public)
/dashboard → DashboardPage (protected)
/profile → ProfilePage (protected)
/community → CommunityPage (protected)
```

### Protected Routes
- Require valid authentication token
- Automatically redirect to `/login` if not authenticated
- Token stored in localStorage

---

## 🎯 Key Features

### Authentication System
- Mock authentication with localStorage
- Login/Signup forms with validation
- Protected routes using ProtectedRoute component
- Demo credentials: `demo@skillnova.com` / `demo123`

### API Integration
- Axios configured with mock endpoints
- Service layer for API calls
- Mock data responses
- Request interceptor for auth token

### State Management
- React hooks (useState, useEffect)
- Local state for forms
- localStorage for session persistence

### Responsive Design
- Mobile-first approach
- Tailwind breakpoints (sm, md, lg)
- Hamburger menu for mobile
- Flexible grid layouts

### UI/UX Features
- Gradient backgrounds
- Smooth transitions
- Hover animations
- Loading states
- Error handling
- Form validation
- Progress bars
- Card-based layouts

---

## 📦 Dependencies

### Core
- `react`: ^19.2.0
- `react-dom`: ^19.2.0
- `react-router-dom`: ^6.21.0
- `axios`: ^1.6.0

### Styling
- `tailwindcss`: ^3.3.0
- `postcss`: ^8.4.31
- `autoprefixer`: ^10.4.16

### Dev Tools
- `vite`: npm:rolldown-vite@7.2.5
- `eslint`: ^9.39.1
- `@vitejs/plugin-react`: ^5.1.1

---

## 🎨 Tailwind Customization

### Custom Colors
- Primary: Blue gradient colors
- Secondary: Gray colors  
- Success: Green
- Warning: Amber
- Danger: Red

### Custom Utilities
- `.container-custom`: Max width with responsive padding
- `.btn-primary`: Blue gradient button
- `.btn-secondary`: Gray button
- `.btn-outline`: Outlined button
- `.card`: White card with shadow
- `.gradient-text`: Gradient text effect
- `.glass-effect`: Glassmorphism effect

---

## 📋 Mock Data Included

### Mock Users
- User profile with avatar, skills, bio
- Learning statistics (courses, completion, streak)

### Mock Courses (8 courses)
- Web Development
- Data Science  
- UI/UX Design
- AI & Machine Learning
- Freelancing & Entrepreneurship
- Advanced JavaScript
- Graphic Design
- Full Stack Development

### Mock Skills (6 categories)
- Web Development
- Data Science
- Graphic Design
- AI Basics
- Freelancing
- UI/UX Design

### Mock Features
- AI-Powered Learning
- Community Support
- Real-World Projects
- Fast Learning

### Mock Testimonials (3)
- 5-star ratings
- User quotes
- Avatars and roles

### Mock Community Posts (3)
- Post titles and content
- Author information
- Likes and comments
- Tags system

### Mock Lessons (8 lessons)
- Lesson titles and duration
- Completion status
- Progress tracking

---

## 🔧 API Service Functions

### Course Service
```javascript
courseService.getAllCourses()      // Get all courses
courseService.getCourseById(id)    // Get specific course
courseService.enrollCourse(id)     // Enroll in course
```

### Auth Service
```javascript
authService.login(email, password)         // User login
authService.signup(name, email, password)  // User registration
authService.logout()                       // Clear session
```

### User Service
```javascript
userService.getProfile()           // Get user profile
userService.updateProfile(data)    // Update profile
userService.getDashboard()         // Get dashboard data
```

### Community Service
```javascript
communityService.getPosts()        // Get all posts
communityService.createPost(data)  // Create new post
communityService.likePost(id)      // Like a post
```

---

## 🎯 Usage Examples

### Creating a New Page
```jsx
import { Navbar, Footer } from "../components";

export default function NewPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* Content */}
      <div className="flex-1 container-custom py-12">
        {/* Page content */}
      </div>
      <Footer />
    </div>
  );
}
```

### Using Protected Route
```jsx
<Route
  path="/new-page"
  element={
    <ProtectedRoute>
      <NewPage />
    </ProtectedRoute>
  }
/>
```

### Using API Services
```jsx
const [data, setData] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await courseService.getAllCourses();
      setData(response.data);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  fetchData();
}, []);
```

---

## 🚀 Production Deployment

### Steps:
1. Update API endpoints in `src/services/api.js`
2. Configure environment variables
3. Run `npm run build`
4. Deploy `dist` folder to hosting service (Vercel, Netlify, etc.)

### Environment Variables (.env)
```
VITE_API_URL=https://your-api.com
VITE_API_KEY=your_api_key
```

---

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🐛 Troubleshooting

### npm install issues
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Port already in use
```bash
npm run dev -- --port 3001
```

### Tailwind styles not loading
- Ensure `index.css` is imported in `main.jsx`
- Rebuild with `npm run build`
- Check `tailwind.config.js` content paths

---

## 📞 Support & Contact

For issues or questions:
- Check the component documentation
- Review mock data structure in `src/data/mockData.js`
- Test with demo credentials on Login page

---

## 📝 Notes

- All API calls use mock data for development
- Replace mock data with real API calls in production
- localStorage is used for session management in development
- Consider using a state management library (Redux, Zustand) for larger apps
- Add TypeScript for better type safety in production

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Status**: Production Ready ✅

