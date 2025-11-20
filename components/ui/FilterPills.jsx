export default function FilterPills({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar py-2 px-1.5 mb-4">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-5 py-2.5 rounded-full shadow-black/30 font-msm whitespace-nowrap transition-all ${
            activeFilter === filter
              ? 'bg-linear-to-b from-primary-purple to-primary-pink text-white shadow-md'
              : 'bg-background-card text-gray-400 hover:text-white shadow-sm'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}