export default function TestimonialCard({ name, role, content, avatar, rating }) {
  return (
    <div className="card p-8">
      <div className="flex items-center gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <span key={i} className="text-yellow-400">
            ⭐
          </span>
        ))}
      </div>

      <p className="text-gray-700 mb-6 italic">"{content}"</p>

      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full"
        />
        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>
    </div>
  );
}
