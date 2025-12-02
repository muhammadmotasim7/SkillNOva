import { Hero, SkillGrid, FeaturesSection, Footer } from "..";
import { mockTestimonials } from "../../data/mockData";
import TestimonialCard from "../TestimonialCard";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <SkillGrid />
      <FeaturesSection />
      {/* Testimonials Section */}
      <div className="container-custom py-16">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our Learners Say</h2>
          <p className="text-gray-600 text-lg">
            Join thousands of satisfied learners who have transformed their careers
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mockTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </div>
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of learners and take your skills to the next level
          </p>
          <button className="bg-white text-blue-600 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition transform hover:scale-105">
            Get Started Free
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
