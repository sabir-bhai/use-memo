import React from "react";

const FilterPanel = ({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 bg-white shadow-md rounded-xl p-4 mb-6">
      {/* Search Input */}
      <input
        type="text"
        placeholder="🔍 Search product"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
      />

      {/* Category Dropdown */}
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
      >
        <option value="all">All</option>
        <option value="mobile">Mobiles</option>
        <option value="laptop">Laptops</option>
        <option value="fashion">Fashion</option>
      </select>
    </div>
  );
};

export default FilterPanel;
