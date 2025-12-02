import { useState, useEffect } from "react";
import { Navbar, Footer, DashboardSidebar, InputField } from "../components";
import { userService } from "../services";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await userService.getProfile();
        setProfile(response.data);
        setFormData(response.data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await userService.updateProfile(formData);
      setProfile(formData);
      setEditMode(false);
      setMessage("Profile updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage("Failed to update profile");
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <DashboardSidebar active="profile" />

      <div className="md:ml-64 pt-20">
        <div className="container-custom py-12">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

            {message && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-600 rounded-lg">
                {message}
              </div>
            )}

            <div className="card p-8 mb-8">
              {/* Profile Header */}
              <div className="flex items-center gap-6 mb-8 pb-8 border-b">
                <img
                  src={profile?.avatar}
                  alt="Profile"
                  className="w-24 h-24 rounded-full"
                />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{profile?.name}</h2>
                  <p className="text-gray-600">{profile?.email}</p>
                  <div className="mt-2 flex gap-4 text-sm">
                    <span className="text-gray-600">
                      {profile?.enrolledCourses} Courses Enrolled
                    </span>
                    <span className="text-gray-600">
                      {profile?.completedCourses} Completed
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {profile?.skills?.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Bio</h3>
                <p className="text-gray-700">{profile?.bio}</p>
              </div>

              {/* Edit Button */}
              <button
                onClick={() => setEditMode(!editMode)}
                className="btn-primary"
              >
                {editMode ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            {/* Edit Form */}
            {editMode && (
              <div className="card p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Edit Profile</h3>

                <div className="space-y-4 mb-8">
                  <InputField
                    label="Full Name"
                    type="text"
                    name="name"
                    value={formData.name || ""}
                    onChange={handleChange}
                  />

                  <InputField
                    label="Email"
                    type="email"
                    name="email"
                    value={formData.email || ""}
                    onChange={handleChange}
                  />

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Bio</label>
                    <textarea
                      name="bio"
                      value={formData.bio || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="4"
                      placeholder="Tell us about yourself"
                    ></textarea>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={handleSave} className="btn-primary">
                    Save Changes
                  </button>
                  <button
                    onClick={() => setEditMode(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
