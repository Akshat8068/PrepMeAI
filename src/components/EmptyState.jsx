export default function EmptyState({ title, description }) {
  return (
    <div className="text-center py-16 px-4">
      <div className="text-6xl mb-4">📭</div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm md:text-base text-gray-600 max-w-md mx-auto">{description}</p>
    </div>
  );
}
