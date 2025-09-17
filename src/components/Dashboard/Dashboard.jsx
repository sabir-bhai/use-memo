import React, { useState, useMemo } from "react";
import { products } from "../../data/mockData";
import FilterPanel from "./FilterPanel";
import ProductList from "./ProductList";
import StatsPanel from "./StatsPanel";

const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  //Filtering thousands of products can be expensive.Without useMemo, this filter runs on every render (even when unrelated state updates).With useMemo, it only recalculates when search or category changes.
  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "all" || p.category === category;
      return matchSearch && matchCategory;
    });
  }, [search, category]);

  // 2️⃣ Calculate revenue
  const totalRevenue = useMemo(() => {
    console.log("Calculating revenue...");
    return filteredProducts.reduce((sum, p) => sum + p.price * p.sold, 0);
  }, [filteredProducts]);

  // 3️⃣ Category stats
  const categoryStats = useMemo(() => {
    console.log("Calculating category stats...");
    return filteredProducts.reduce((stats, p) => {
      stats[p.category] = (stats[p.category] || 0) + 1;
      return stats;
    }, {});
  }, [filteredProducts]);

  return (
    <div>
      <h2>📊 Dashboard</h2>
      <FilterPanel
        search={search}
        category={category}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
      />
      <StatsPanel totalRevenue={totalRevenue} categoryStats={categoryStats} />
      <ProductList products={filteredProducts} />
    </div>
  );
};

export default Dashboard;
