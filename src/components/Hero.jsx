export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50 py-20 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Learn Modern Skills
            <span className="gradient-text"> Anytime, Anywhere</span>
          </h1>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Master in-demand skills with AI-powered personalized learning paths, expert instructors, and a supportive community.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary text-lg">
              Start Learning Free
            </button>
            <button className="btn-outline text-lg">
              Explore Courses
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-gray-200">
            <div>
              <p className="text-3xl font-bold text-blue-600">50K+</p>
              <p className="text-gray-600">Active Learners</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-600">500+</p>
              <p className="text-gray-600">Courses Available</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-pink-600">4.8/5</p>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
