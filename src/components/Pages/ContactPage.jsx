import { Navbar, Footer } from "..";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="flex-1 container-custom py-16">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">Contact Us</h1>
        <p className="text-lg text-gray-700 max-w-2xl mb-8">
          Have questions, feedback, or need support? Reach out to our team and we’ll get back to you as soon as possible.
        </p>
        <form className="max-w-xl space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input type="text" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your Name" required />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input type="email" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <textarea className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" rows="5" placeholder="How can we help you?" required></textarea>
          </div>
          <button type="submit" className="btn-primary w-full">Send Message</button>
        </form>
        <div className="mt-12 text-gray-600">
          <p>Email: <a href="mailto:info@skillnova.com" className="text-blue-600 hover:underline">info@skillnova.com</a></p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
