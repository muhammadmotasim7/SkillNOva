import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar, Footer } from "..";
import { courseService } from "../../services";
import { mockCourses } from "../../data/mockData";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await courseService.getAllCourses();
        setCourses(response.data);
      } catch (err) {
        console.error("Failed to fetch courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const categories = ["All", "Web Development", "Data Science", "UI/UX", "AI/ML", "Graphic Design"];

  const filteredCourses = filter === "All"
    ? courses
    : courses.filter((c) => c.category.includes(filter));

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading courses...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container-custom">
          <h1 className="text-4xl font-bold mb-4">Explore Our Courses</h1>
          <p className="text-xl opacity-90">
            Discover and enroll in courses from top instructors
          </p>
        </div>
      </div>
      {/* Filters */}
      <div className="container-custom py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                filter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-blue-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredCourses.map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="card overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <span className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ${course.price}
                </span>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  {course.level}
                </span>
                <h3 className="font-bold text-lg text-gray-900 mt-3 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm mt-2">By {course.instructor}</p>
                <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                  <span>★ {course.rating}</span>
                  <span>👥 {course.students.toLocaleString()}</span>
                </div>
                <div className="mt-4 pt-4 border-t flex justify-between text-sm">
                  <span className="text-gray-600">{course.lessons} lessons</span>
                  <span className="text-gray-600">{course.duration}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
