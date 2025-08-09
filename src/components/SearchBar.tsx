'use client';

import React, { useState, useCallback } from 'react';
import { City } from '@/lib/types';

interface SearchBarProps {
  cities: City[];
  onCitySelect: (city: City | null) => void;
  placeholder?: string;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  cities,
  onCitySelect,
  placeholder = "Search host cities...",
  className = ""
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredCities, setFilteredCities] = useState<City[]>([]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim()) {
      const filtered = cities.filter(city =>
        city.name.toLowerCase().includes(value.toLowerCase()) ||
        city.stadium.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredCities(filtered);
      setIsOpen(true);
    } else {
      setFilteredCities([]);
      setIsOpen(false);
      onCitySelect(null);
    }
  }, [cities, onCitySelect]);

  const handleCitySelect = useCallback((city: City) => {
    setQuery(city.name);
    setIsOpen(false);
    onCitySelect(city);
  }, [onCitySelect]);

  const handleClear = useCallback(() => {
    setQuery('');
    setFilteredCities([]);
    setIsOpen(false);
    onCitySelect(null);
  }, [onCitySelect]);

  return (
    <div className={`relative w-full max-w-md mx-auto ${className}`}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="
            block w-full pl-10 pr-10 py-3 
            border border-gray-300 rounded-xl
            bg-white text-black 
            placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
            transition-all duration-200
            text-base
          "
          aria-label="Search host cities"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls="search-results"
          role="combobox"
          autoComplete="off"
        />
        {query && (
          <button
            onClick={handleClear}
            className="
              absolute inset-y-0 right-0 pr-3 
              flex items-center
              text-gray-400 hover:text-slate-700
              transition-colors duration-200
            "
            aria-label="Clear search"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {isOpen && filteredCities.length > 0 && (
        <div className="
          absolute z-50 mt-1 w-full 
          bg-white border border-gray-200 rounded-xl
          shadow-card-elevated
          max-h-60 overflow-auto
        ">
          <ul role="listbox" className="py-1" id="search-results">
            {filteredCities.map((city) => (
              <li key={city.slug}>
                <button
                  onClick={() => handleCitySelect(city)}
                  className="
                    w-full text-left px-4 py-3
                    hover:bg-primary-50 
                    focus:bg-primary-50 focus:outline-none
                    transition-colors duration-150
                    border-b border-gray-100 last:border-b-0
                  "
                  role="option"
                  aria-selected="false"
                >
                  <div className="flex flex-col">
                    <span className="font-semibold text-black text-base">
                      {city.name}
                    </span>
                    <span className="text-sm text-slate-700 mt-1">
                      {city.stadium} • {city.capacity.toLocaleString()} capacity
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {isOpen && filteredCities.length === 0 && query.trim() && (
        <div className="
          absolute z-50 mt-1 w-full 
          bg-white border border-gray-200 rounded-xl
          shadow-card-elevated
          px-4 py-6
        ">
          <p className="text-center text-slate-600">
            No cities found for &quot;{query}&quot;
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;