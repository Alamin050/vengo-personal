export default function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar px-1.5 py-2 mb-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-5 py-2.5 shadow-black/30 rounded-full font-sm whitespace-nowrap transition-all ${
            activeCategory === category
              ? 'bg-linear-to-b from-primary-purple  to-primary-pink text-white shadow-md'
              : 'bg-background-card text-gray-400 hover:text-white shadow-sm'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}