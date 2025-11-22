import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCategories.scss";

const ProductCategories = () => {
  const categories = [
    {
      icon: "💡",
      title: "Electrical",
      description: "Switches, wiring, lighting, and more.",
      subcategories: ["Switches", "Cables", "LED Lights", "Circuit Breakers"],
    },
    {
      icon: "🚰",
      title: "Plumbing",
      description: "Pipes, fittings, and installation tools.",
      subcategories: ["Pipes", "Taps", "Valves", "Fittings"],
    },
    {
      icon: "🦺",
      title: "Safety Equipment",
      description: "PPE, helmets, gloves, and safety gear.",
      subcategories: ["Helmets", "Gloves", "Boots", "Reflective Jackets"],
    },
    {
      icon: "🔧",
      title: "Tools & Hardware",
      description: "Hand tools, power tools, and fasteners.",
      subcategories: ["Hand Tools", "Power Tools", "Fasteners", "Drills"],
    },
  ];

  const [activeCategory, setActiveCategory] = useState(null);
  const navigate = useNavigate();

  const handleSubcategoryClick = (subcategory) => {
    navigate(`/categories/${subcategory}`);
  };

  return (
    <div className="category-grid">
      {categories.map((cat, index) => (
        <div
          key={index}
          className="category-card"
          onMouseEnter={() => setActiveCategory(index)}
          onMouseLeave={() => setActiveCategory(null)}
        >
          <span className="category-icon">{cat.icon}</span>
          <h3>{cat.title}</h3>
          <p>{cat.description}</p>

          {/* Subcategories dropdown */}
          {activeCategory === index && (
            <div className="subcategory-dropdown">
              {cat.subcategories.map((sub, subIndex) => (
                <div
                  key={subIndex}
                  className="subcategory-item"
                  onClick={() => handleSubcategoryClick(sub)}
                >
                  {sub}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProductCategories;
