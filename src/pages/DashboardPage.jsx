import { useState, useEffect } from "react";
import { Navbar, Footer, DashboardSidebar, DashboardCourseCard } from "../components";
import { userService } from "../services";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await userService.getDashboard();
        setDashboard(response.data);
      } catch (err) {
        console.error("Failed to fetch dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <DashboardSidebar active="home" />

      <div className="md:ml-64 pt-20">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
          <div className="container-custom py-4 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {dashboard?.user?.name}! 👋
              </h1>
              <p className="text-gray-600">Here's what you've been up to</p>
            </div>
            <img
              src={dashboard?.user?.avatar}
              alt="User"
              className="w-12 h-12 rounded-full"
            />
          </div>
        </div>

        <div className="container-custom py-12">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="card p-6 text-center">
              <p className="text-3xl font-bold text-blue-600 mb-2">
                {dashboard?.stats?.totalCourses}
              </p>
              <p className="text-gray-600">Courses Enrolled</p>
            </div>
            <div className="card p-6 text-center">
              <p className="text-3xl font-bold text-green-600 mb-2">
                {dashboard?.stats?.completedCourses}
              </p>
              <p className="text-gray-600">Completed</p>
            </div>
            <div className="card p-6 text-center">
              <p className="text-3xl font-bold text-purple-600 mb-2">
                {dashboard?.stats?.learningStreak}
              </p>
              <p className="text-gray-600">Day Streak</p>
            </div>
            <div className="card p-6 text-center">
              <p className="text-3xl font-bold text-orange-600 mb-2">
                {dashboard?.stats?.totalHours}
              </p>
              <p className="text-gray-600">Hours Learned</p>
            </div>
          </div>

          {/* AI Assistant Section */}
          <div className="mb-12 p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">AI Learning Assistant</h2>
                <p className="opacity-90">
                  Get personalized recommendations based on your learning style
                </p>
              </div>
              <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition">
                Start Chat 🤖
              </button>
            </div>
          </div>

          {/* My Courses */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">My Courses</h2>
            <div className="space-y-4">
              {dashboard?.enrolledCourses?.map((course) => (
                <DashboardCourseCard
                  key={course.id}
                  course={course}
                  progress={Math.random() * 100}
                />
              ))}
            </div>
          </div>

          {/* Continue Learning CTA */}
          <div className="mt-12 text-center p-8 bg-blue-50 rounded-xl border-2 border-blue-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready for more? Browse thousands of courses
            </h3>
            <button className="btn-primary">
              Explore More Courses →
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
