import React from "react";

const ProductList = ({ products }) => {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-4">
        Products <span className="text-gray-500">({products.length})</span>
      </h3>

      {products.length === 0 ? (
        <p className="text-gray-500 text-sm">No products found.</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <li
              key={p.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col"
            >
              {/* Product Name */}
              <h4 className="font-medium text-gray-800 truncate">{p.name}</h4>

              {/* Price */}
              <p className="text-lg font-semibold text-blue-600 mt-2">
                ₹{p.price}
              </p>

              {/* Extra details (optional) */}
              {p.category && (
                <span className="text-sm text-gray-500 mt-1 capitalize">
                  {p.category}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;
