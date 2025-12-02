import { Link } from "react-router-dom";

export default function DashboardCourseCard({ course, progress }) {
  return (
    <div className="card p-6 hover:shadow-lg transition-all">
      <div className="flex gap-4">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-24 h-24 rounded-lg object-cover"
        />
        <div className="flex-1">
          <h3 className="font-bold text-lg text-gray-900 mb-2">
            {course.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3">{course.instructor}</p>

          {/* Progress bar */}
          <div className="mb-3">
            <div className="flex justify-between mb-1">
              <span className="text-xs font-medium text-gray-600">Progress</span>
              <span className="text-xs font-medium text-gray-600">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-600 to-blue-400 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <Link
            to={`/courses/${course.id}`}
            className="text-sm text-blue-600 font-semibold hover:text-blue-700"
          >
            Continue Learning →
          </Link>
        </div>
      </div>
    </div>
  );
}
