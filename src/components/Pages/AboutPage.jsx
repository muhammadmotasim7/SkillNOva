import { Navbar, Footer } from "..";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="flex-1 container-custom py-16">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">About Us</h1>
        <p className="text-lg text-gray-700 max-w-2xl">
          SkillNova is an AI-enhanced skill learning and exchange platform. Our mission is to empower learners worldwide with modern, in-demand skills, community support, and personalized AI guidance. We believe in accessible, high-quality education for everyone.
        </p>
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-2">Our Vision</h2>
          <p className="text-gray-700 max-w-xl">
            To create a global community where anyone can learn, teach, and grow their skills, supported by cutting-edge technology and a vibrant network of mentors and peers.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
