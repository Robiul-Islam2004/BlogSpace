import React from "react";

const CategoryFilter = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { id: "all", name: "All Posts", icon: "📚" },
    { id: "technology", name: "Technology", icon: "💻" },
    { id: "lifestyle", name: "Lifestyle", icon: "🌟" },
    { id: "travel", name: "Travel", icon: "✈️" },
    { id: "food", name: "Food", icon: "🍽️" },
    { id: "business", name: "Business", icon: "💼" },
    { id: "health", name: "Health", icon: "🏥" },
  ];

  return (
    <div className="bg-card py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-card-foreground mb-6 text-center">
          Explore by Category
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 bg-background text-foreground hover:bg-accent hover:text-accent-foreground border border-border hover:bg-[#064E3B33]`}
            >
              <span className="flex items-center gap-2">
                <span>{category.icon}</span>
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;