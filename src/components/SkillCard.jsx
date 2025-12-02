export default function SkillCard({ icon, name, description, courses }) {
  return (
    <div className="card card-hover p-8 text-center cursor-pointer group">
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      <p className="text-blue-600 font-semibold">{courses} Courses</p>
    </div>
  );
}
