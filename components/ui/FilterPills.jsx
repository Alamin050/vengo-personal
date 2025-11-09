export default function FilterPills({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar py-2 mb-4">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
            activeFilter === filter
              ? 'bg-gradient-to-r from-primary-purple to-primary-pink text-white'
              : 'bg-background-card text-gray-400 hover:text-white'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}