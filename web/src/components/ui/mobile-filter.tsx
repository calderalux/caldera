"use client";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const filterCategories = [
  { id: "all", label: "All", active: true },
  { id: "adventure", label: "Adventure" },
  { id: "nature", label: "Nature" },
  { id: "culture", label: "Culture" },
  { id: "food", label: "Food" },
  { id: "relax", label: "Relax" },
];

export function MobileFilter() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="lg:hidden">
      {/* Mobile Header */}
      <div className="px-4 py-6 bg-white">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Current popular experiences
          </h1>
          <p className="text-gray-600">
            Explore the world's best experiences and make your trip memorable.
          </p>
        </div>

        {/* Mobile Filter Bar */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {filterCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                activeFilter === category.id
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.id === "all" && <Play className="h-4 w-4" />}
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
