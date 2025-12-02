import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components";
import { courseService } from "../services";
import { mockLessons } from "../data/mockData";

export default function CourseDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await courseService.getCourseById(id);
        setCourse(response.data);
      } catch (err) {
        console.error("Failed to fetch course:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await courseService.enrollCourse(id);
      setEnrolled(true);
    } catch (err) {
      console.error("Enrollment failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-600 text-lg">Course not found</p>
        </div>
        <Footer />
      </div>
    );
  }

  const completedLessons = mockLessons.filter((l) => l.completed).length;
  const progress = Math.round((completedLessons / mockLessons.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container-custom py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>

            <div className="flex flex-wrap gap-4 mb-6 text-gray-600">
              <span>👨‍🏫 Instructor: {course.instructor}</span>
              <span>⭐ Rating: {course.rating}</span>
              <span>👥 {course.students.toLocaleString()} students</span>
              <span>📊 Level: {course.level}</span>
            </div>

            <div className="prose max-w-none mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Course</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {course.description}
              </p>
              <p className="text-gray-700 leading-relaxed">
                This comprehensive course covers all essential concepts and practical applications
                you need to succeed. You'll learn through interactive lessons, real-world projects,
                and hands-on exercises.
              </p>
            </div>

            {/* What You'll Learn */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What You'll Learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex gap-3">
                  <span className="text-blue-600 text-xl">✓</span>
                  <span className="text-gray-700">Master core concepts and fundamentals</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-blue-600 text-xl">✓</span>
                  <span className="text-gray-700">Build real-world projects</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-blue-600 text-xl">✓</span>
                  <span className="text-gray-700">Advance your career opportunities</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-blue-600 text-xl">✓</span>
                  <span className="text-gray-700">Join a supportive community</span>
                </div>
              </div>
            </div>

            {/* Course Content */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Course Content ({mockLessons.length} lessons)
              </h2>
              <div className="space-y-3">
                {mockLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-500 transition"
                  >
                    <input type="checkbox" checked={lesson.completed} readOnly />
                    <div className="flex-1">
                      <p className={`font-medium ${lesson.completed ? "text-gray-500" : "text-gray-900"}`}>
                        {lesson.title}
                      </p>
                    </div>
                    <span className="text-sm text-gray-500">{lesson.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="card p-8 sticky top-24 mb-6">
              <div className="mb-6">
                <p className="text-3xl font-bold text-gray-900 mb-2">${course.price}</p>
                {enrolled && (
                  <div className="w-full mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-blue-600">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-blue-400 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              {!enrolled ? (
                <button onClick={handleEnroll} className="btn-primary w-full text-center">
                  Enroll Now
                </button>
              ) : (
                <button className="w-full px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition">
                  Continue Learning
                </button>
              )}

              <div className="mt-6 pt-6 border-t space-y-3 text-sm">
                <div className="flex gap-3">
                  <span>⏱️</span>
                  <span>Duration: {course.duration}</span>
                </div>
                <div className="flex gap-3">
                  <span>📚</span>
                  <span>Lessons: {course.lessons}</span>
                </div>
                <div className="flex gap-3">
                  <span>📊</span>
                  <span>Level: {course.level}</span>
                </div>
                <div className="flex gap-3">
                  <span>✅</span>
                  <span>Certificate: Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
