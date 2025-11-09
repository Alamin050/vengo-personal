import { HiSearch, HiFilter } from 'react-icons/hi';

export default function SearchBar({ 
  placeholder = "Search...", 
  value, 
  onChange,
  onFilterClick 
}) {
  return (
    <div className="relative flex items-center gap-2 mb-4">
      {/* Search Input */}
      <div className="flex-1 relative">
        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full pl-10 pr-4 py-3 bg-background-card text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-400"
        />
      </div>

      {/* Filter Button */}
      {onFilterClick && (
        <button
          onClick={onFilterClick}
          className="p-3 bg-background-card rounded-xl text-gray-400 hover:text-white transition-colors"
        >
          <HiFilter className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}