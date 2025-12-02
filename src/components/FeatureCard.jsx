export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="card p-8 hover:shadow-xl transition-all duration-300">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
