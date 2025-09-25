"use client";
import { Search, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  onSearch?: (query: string) => void;
  showClearButton?: boolean;
}

export function SearchBar({ 
  placeholder = "Where to?", 
  className,
  size = "md",
  onSearch,
  showClearButton = true
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  const sizeClasses = {
    sm: "py-2 pl-10 pr-4",
    md: "py-3 pl-12 pr-4", 
    lg: "py-4 pl-12 pr-4"
  };

  const iconSizeClasses = {
    sm: "h-4 w-4 left-3",
    md: "h-5 w-5 left-4",
    lg: "h-6 w-6 left-4"
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };

  const handleClear = () => {
    setQuery("");
    onSearch?.("");
  };

  return (
    <form onSubmit={handleSubmit} className={cn("relative", className)}>
      <Search className={cn(
        "absolute top-1/2 transform -translate-y-1/2 text-gray-400",
        iconSizeClasses[size]
      )} />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-pill border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 bg-bg-1 focus:bg-bg-2",
          sizeClasses[size]
        )}
      />
      {showClearButton && query && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </form>
  );
}
