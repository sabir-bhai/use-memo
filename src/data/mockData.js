export const products = Array.from({ length: 1000 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: Math.floor(Math.random() * 500) + 20,
  category: ["Electronics", "Clothing", "Books", "Sports", "Home"][
    Math.floor(Math.random() * 5)
  ],
  rating: Math.floor(Math.random() * 5) + 1,
  inStock: Math.random() > 0.2,
  sales: Math.floor(Math.random() * 1000),
  createdAt: new Date(
    2023,
    Math.floor(Math.random() * 12),
    Math.floor(Math.random() * 28) + 1
  ),
}));

export const salesData = Array.from({ length: 12 }, (_, i) => ({
  month: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ][i],
  sales: Math.floor(Math.random() * 10000) + 5000,
  revenue: Math.floor(Math.random() * 50000) + 25000,
}));
