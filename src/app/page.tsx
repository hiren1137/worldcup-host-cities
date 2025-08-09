'use client';

import { useState } from 'react';
import { cities } from '@/lib/data';
import { City } from '@/lib/types';
import CityCard from '@/components/CityCard';
import SearchBar from '@/components/SearchBar';
import AuthorityBadge from '@/components/AuthorityBadge';

export default function Home() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [filteredCities, setFilteredCities] = useState<City[]>(cities);

  const handleCitySelect = (city: City | null) => {
    setSelectedCity(city);
    if (city) {
      setFilteredCities([city]);
    } else {
      setFilteredCities(cities);
    }
  };

  const totalCapacity = cities.reduce((sum, city) => sum + city.capacity, 0);
  const averageCapacity = Math.round(totalCapacity / cities.length);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Skip to main content for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Navigation Header */}
      <nav className="bg-white border-b-2 border-primary-600 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">⚽</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  World Cup Host Cities
                </h1>
                <p className="text-sm font-medium text-primary-600">FIFA 2026 Official Guide</p>
              </div>
            </div>
            <AuthorityBadge size="sm" variant="certified" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
              FIFA World Cup 2026
              <span className="block text-white mt-2">Host Cities Guide</span>
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover the 16 incredible cities hosting the world&apos;s biggest football tournament. 
              Your ultimate guide to stadiums, local businesses, and authentic experiences.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                <div className="text-3xl font-bold text-white">{cities.length}</div>
                <div className="text-blue-100 text-sm font-medium">Host Cities</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                <div className="text-3xl font-bold text-white">{totalCapacity.toLocaleString()}</div>
                <div className="text-blue-100 text-sm font-medium">Total Capacity</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                <div className="text-3xl font-bold text-white">{averageCapacity.toLocaleString()}</div>
                <div className="text-blue-100 text-sm font-medium">Avg Stadium Size</div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <SearchBar
                cities={cities}
                onCitySelect={handleCitySelect}
                placeholder="Search for your favorite host city..."
                className="mb-8"
              />
              
              <div className="flex flex-wrap justify-center gap-3">
                <button 
                  onClick={() => handleCitySelect(null)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    selectedCity === null 
                      ? 'bg-white text-primary-600' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  All Cities
                </button>
                {['United States', 'Canada', 'Mexico'].map(country => (
                  <button 
                    key={country}
                    className="px-4 py-2 rounded-full text-sm font-semibold bg-white/20 text-white hover:bg-white/30 transition-all duration-200"
                  >
                    {country}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Summary */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {selectedCity ? `${selectedCity.name} - Host City Details` : 'FIFA 2026 Host Cities'}
            </h2>
            <p className="text-slate-700">
              {selectedCity 
                ? `Explore ${selectedCity.name}'s stadium, local businesses, and World Cup experiences`
                : `Showing all ${filteredCities.length} official host cities for FIFA World Cup 2026`
              }
            </p>
          </div>
          
          <div className="hidden sm:block">
            <AuthorityBadge variant="excellence" />
          </div>
        </div>

        {/* City Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredCities.map((city, index) => (
            <div 
              key={city.slug} 
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CityCard city={city} />
            </div>
          ))}
        </div>

        {/* Quick Stats Section */}
        {!selectedCity && (
          <section className="bg-white rounded-3xl p-8 shadow-card mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Tournament Quick Facts
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-gray-900">3</div>
                <div className="text-sm text-gray-700">Countries</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-gray-900">48</div>
                <div className="text-sm text-gray-700">Teams</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a2 2 0 012 2v1l-3 4v4a1 1 0 01-1 1H9a1 1 0 01-1-1v-4l-3-4V9a2 2 0 012-2h3z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-gray-900">104</div>
                <div className="text-sm text-gray-700">Matches</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-gray-900">39</div>
                <div className="text-sm text-gray-700">Days</div>
              </div>
            </div>
          </section>
        )}

        {/* Call to Action */}
        <section className="text-center bg-gradient-to-r from-blue-700 to-blue-800 rounded-3xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Experience FIFA 2026?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Explore our comprehensive guide to host cities, find the best local businesses, 
            and plan your ultimate World Cup experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-accent text-white px-8 py-3 rounded-xl font-semibold">
              Plan Your Trip
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200">
              Download Guide
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">⚽</span>
              </div>
              <span className="text-xl font-bold text-white">World Cup Host Cities</span>
            </div>
            <p className="text-gray-400 mb-4">
              Your official guide to FIFA World Cup 2026 host cities and local experiences.
            </p>
            <div className="flex justify-center">
              <AuthorityBadge size="sm" variant="certified" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
