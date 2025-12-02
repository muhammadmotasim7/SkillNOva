import { useState, useEffect } from "react";
import { Navbar, Footer, DashboardSidebar, InputField } from "../components";
import { communityService } from "../services";

export default function CommunityPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState({ title: "", content: "", tags: "" });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await communityService.getPosts();
        setPosts(response.data);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handlePostChange = (e) => {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const response = await communityService.createPost({
        ...newPost,
        tags: newPost.tags.split(",").map((t) => t.trim()),
      });
      setPosts([response.data, ...posts]);
      setNewPost({ title: "", content: "", tags: "" });
      setShowForm(false);
    } catch (err) {
      console.error("Failed to create post:", err);
    }
  };

  const handleLike = async (postId) => {
    try {
      await communityService.likePost(postId);
      setPosts(
        posts.map((p) =>
          p.id === postId ? { ...p, likes: p.likes + 1 } : p
        )
      );
    } catch (err) {
      console.error("Failed to like post:", err);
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
      <DashboardSidebar active="community" />

      <div className="md:ml-64 pt-20">
        <div className="container-custom py-12">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Community</h1>

            {/* Create Post Button */}
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="w-full card p-6 text-left hover:shadow-lg transition cursor-pointer mb-8"
              >
                <div className="flex gap-4">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=User"
                    alt="You"
                    className="w-12 h-12 rounded-full"
                  />
                  <input
                    type="text"
                    placeholder="Share your thoughts with the community..."
                    className="flex-1 bg-gray-100 rounded-lg px-4 py-3 text-gray-600 cursor-pointer"
                    onClick={() => setShowForm(true)}
                  />
                </div>
              </button>
            )}

            {/* Create Post Form */}
            {showForm && (
              <div className="card p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Create a Post</h2>

                <form onSubmit={handleCreatePost} className="space-y-4">
                  <InputField
                    label="Title"
                    type="text"
                    placeholder="What's on your mind?"
                    name="title"
                    value={newPost.title}
                    onChange={handlePostChange}
                    required
                  />

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Content
                    </label>
                    <textarea
                      name="content"
                      placeholder="Share your thoughts, experiences, or ask for advice..."
                      value={newPost.content}
                      onChange={handlePostChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="6"
                      required
                    ></textarea>
                  </div>

                  <InputField
                    label="Tags"
                    type="text"
                    placeholder="react, javascript, career"
                    name="tags"
                    value={newPost.tags}
                    onChange={handlePostChange}
                  />

                  <div className="flex gap-4">
                    <button type="submit" className="btn-primary">
                      Post
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Posts List */}
            <div className="space-y-6">
              {posts.map((post) => (
                <div key={post.id} className="card p-8">
                  <div className="flex gap-4 mb-4">
                    <img
                      src={post.avatar}
                      alt={post.author}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-gray-900">{post.author}</p>
                          <p className="text-sm text-gray-500">{post.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {post.title}
                  </h3>
                  <p className="text-gray-700 mb-4 line-clamp-3">{post.content}</p>

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-6 text-gray-600 border-t pt-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-2 hover:text-blue-600 transition"
                    >
                      <span>👍</span>
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-blue-600 transition">
                      <span>💬</span>
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-blue-600 transition">
                      <span>📤</span>
                      <span className="text-sm">Share</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
