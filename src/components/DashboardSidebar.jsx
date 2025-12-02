import { Link } from "react-router-dom";

export default function DashboardSidebar({ active }) {
  const isLoggedIn = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const menuItems = [
    { id: "home", label: "Dashboard", icon: "📊", link: "/dashboard" },
    { id: "courses", label: "My Courses", icon: "📚", link: "/dashboard" },
    { id: "profile", label: "Profile", icon: "👤", link: "/profile" },
    { id: "community", label: "Community", icon: "👥", link: "/community" },
  ];

  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen fixed left-0 top-16 hidden md:block p-6">
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            to={item.link}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              active === item.id
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-800"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {isLoggedIn && (
        <button
          onClick={handleLogout}
          className="w-full mt-8 flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition"
        >
          <span className="text-xl">🚪</span>
          <span className="font-medium">Logout</span>
        </button>
      )}
    </aside>
  );
}
