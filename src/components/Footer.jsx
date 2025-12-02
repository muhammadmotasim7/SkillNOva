import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                SkillNova
              </span>
            </h3>
            <p className="text-sm">
              Empowering learners with AI-enhanced skill development and community support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-blue-400 transition">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-blue-400 transition">
                  Community
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-blue-400 transition">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning */}
          <div>
            <h4 className="text-white font-semibold mb-4">Learning</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-blue-400 cursor-pointer">Web Development</li>
              <li className="hover:text-blue-400 cursor-pointer">Data Science</li>
              <li className="hover:text-blue-400 cursor-pointer">AI & Machine Learning</li>
              <li className="hover:text-blue-400 cursor-pointer">UI/UX Design</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: info@skillnova.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Follow us on social media</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2024 SkillNova. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
