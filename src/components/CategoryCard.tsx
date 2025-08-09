import React from 'react';
import Link from 'next/link';
import { Category } from '@/lib/types';

interface CategoryCardProps {
  category: Category;
  citySlug: string;
  businessCount?: number;
  className?: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ 
  category, 
  citySlug, 
  businessCount = 0, 
  className = '' 
}) => {
  const getCategoryIcon = (slug: string) => {
    const icons = {
      restaurants: {
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
          </svg>
        ),
        gradient: 'from-red-500 to-red-600',
        description: 'Authentic local dining experiences'
      },
      hotels: {
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        ),
        gradient: 'from-blue-500 to-blue-600',
        description: 'Comfortable accommodations for visitors'
      },
      activities: {
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1M9 16h1m4 0h1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        gradient: 'from-green-500 to-green-600',
        description: 'Exciting local attractions and tours'
      },
      transportation: {
        icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
        ),
        gradient: 'from-purple-500 to-purple-600',
        description: 'Convenient travel and transport options'
      }
    };
    return icons[slug as keyof typeof icons] || icons.restaurants;
  };

  const categoryInfo = getCategoryIcon(category.slug);

  return (
    <Link href={`/${citySlug}/${category.slug}`} className="block group">
      <article className={`
        bg-white rounded-2xl p-6 
        shadow-card hover:shadow-card-elevated
        card-hover border border-gray-100
        transition-all duration-300
        ${className}
      `}>
        <div className="flex items-start space-x-4">
          <div className={`
            w-16 h-16 rounded-2xl bg-gradient-to-br ${categoryInfo.gradient}
            flex items-center justify-center text-white
            group-hover:scale-110 transition-transform duration-300
            shadow-lg
          `}>
            {categoryInfo.icon}
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-black group-hover:text-primary-600 transition-colors duration-200">
                {category.name}
              </h3>
              {businessCount > 0 && (
                <span className="
                  inline-flex items-center px-3 py-1 
                  rounded-full text-sm font-semibold
                  bg-primary-100 text-primary-800
                ">
                  {businessCount} {businessCount === 1 ? 'place' : 'places'}
                </span>
              )}
            </div>

            <p className="text-slate-700 text-sm mb-4 leading-relaxed">
              {categoryInfo.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 text-yellow-400 star-rating"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-slate-600 font-medium">
                  Top Rated
                </span>
              </div>

              <div className="flex items-center text-primary-600 font-semibold text-sm group-hover:text-primary-700 transition-colors duration-200">
                <span>Explore</span>
                <svg
                  className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default CategoryCard;