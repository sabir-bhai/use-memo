import React from "react";

const StatsPanel = ({ totalRevenue, categoryStats }) => {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-4">📈 Stats</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Revenue Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <p className="text-gray-500 text-sm">Total Revenue</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            ₹{totalRevenue.toLocaleString()}
          </h2>
        </div>

        {/* Category Stats Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <p className="text-gray-500 text-sm">Category Stats</p>
          <ul className="mt-2 space-y-2">
            {Object.entries(categoryStats).map(([category, count]) => (
              <li
                key={category}
                className="flex justify-between text-gray-700 text-sm border-b border-gray-100 pb-1"
              >
                <span className="capitalize">{category}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
