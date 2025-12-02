import FeatureCard from "./FeatureCard";
import { mockFeatures } from "../data/mockData";

export default function FeaturesSection() {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-16">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Why Choose SkillNova?</h2>
          <p className="text-gray-600 text-lg">
            We provide the best tools and support for your learning journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockFeatures.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
