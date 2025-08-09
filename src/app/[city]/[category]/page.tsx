import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { 
  getCityBySlug, 
  getCategoryBySlug,
  getBusinessesByCityAndCategory,
  generateSEOData,
  generateBreadcrumbs 
} from '@/lib/data';
import BusinessCard from '@/components/BusinessCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import AuthorityBadge from '@/components/AuthorityBadge';

interface CategoryPageProps {
  params: Promise<{ city: string; category: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { city: citySlug, category: categorySlug } = await params;
  const city = getCityBySlug(citySlug);
  const category = getCategoryBySlug(categorySlug);
  
  if (!city || !category) {
    return {
      title: 'Page Not Found',
      description: 'The requested page could not be found.',
    };
  }

  const seoData = generateSEOData({
    title: `Best ${category.name} in ${city.name} - FIFA World Cup 2026 Guide`,
    description: `Discover the top-rated ${category.name.toLowerCase()} in ${city.name} for FIFA World Cup 2026. Certified local businesses near ${city.stadium}. Official host city guide.`,
    path: `/${city.slug}/${category.slug}`,
    keywords: [city.name, category.name, city.stadium, 'FIFA 2026', 'local guide', 'certified']
  });

  return {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords,
    alternates: {
      canonical: seoData.canonical,
    },
    openGraph: {
      ...seoData.openGraph,
      images: [
        {
          url: `/images/cities/${city.slug}-${category.slug}-world-cup-2026.jpg`,
          width: 1200,
          height: 630,
          alt: `${category.name} in ${city.name} - FIFA World Cup 2026`
        }
      ]
    }
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { city: citySlug, category: categorySlug } = await params;
  const city = getCityBySlug(citySlug);
  const category = getCategoryBySlug(categorySlug);
  
  if (!city || !category) {
    notFound();
  }

  const businesses = getBusinessesByCityAndCategory(city.slug, category.slug);
  const breadcrumbs = generateBreadcrumbs(city, category);

  const getCategoryDescription = (categorySlug: string, cityName: string) => {
    const descriptions = {
      restaurants: `Experience authentic local cuisine and dining in ${cityName}. From casual eateries to fine dining, discover the best places to eat during your FIFA World Cup 2026 visit.`,
      hotels: `Find comfortable and convenient accommodations in ${cityName}. Our certified hotel partners offer the perfect base for your FIFA World Cup 2026 experience.`,
      activities: `Explore exciting attractions and activities in ${cityName}. Make the most of your World Cup 2026 visit with tours, entertainment, and local experiences.`,
      transportation: `Navigate ${cityName} easily with our trusted transport partners. Get to ${city.stadium} and around the city safely and efficiently.`
    };
    return descriptions[categorySlug as keyof typeof descriptions] || `Discover the best ${categorySlug} in ${cityName}.`;
  };

  const getCategoryIcon = (slug: string) => {
    const icons = {
      restaurants: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
      ),
      hotels: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      activities: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1M9 16h1m4 0h1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      transportation: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      )
    };
    return icons[slug as keyof typeof icons] || icons.restaurants;
  };

  return (
    <div className="min-h-screen bg-gray-50">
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

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center text-white">
              {getCategoryIcon(category.slug)}
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {category.name} in {city.name}
              </h1>
              <p className="text-gray-700 text-lg">
                FIFA World Cup 2026 Certified Local Partners
              </p>
            </div>
          </div>

          <div className="max-w-4xl">
            <p className="text-gray-900 text-lg leading-relaxed mb-6">
              {getCategoryDescription(category.slug, city.name)}
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2">
                <AuthorityBadge size="sm" variant="excellence" />
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span className="text-sm font-medium">Near {city.stadium}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                <span className="text-sm font-medium">World Cup 2026 Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {businesses.length} {category.name} Found
            </h2>
            <p className="text-gray-700">
              Certified local partners in {city.name} for FIFA World Cup 2026
            </p>
          </div>
          
          {/* Filter/Sort Controls */}
          <div className="hidden sm:flex items-center space-x-4">
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
              <option>Sort by Rating</option>
              <option>Sort by Price</option>
              <option>Sort by Distance</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
              <option>All Prices</option>
              <option>$ - Budget</option>
              <option>$$ - Moderate</option>
              <option>$$$ - Upscale</option>
              <option>$$$$ - Premium</option>
            </select>
          </div>
        </div>

        {/* Businesses Grid */}
        {businesses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {businesses.map((business, index) => (
              <div 
                key={business.slug}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <BusinessCard business={business} showFullDetails={false} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              {getCategoryIcon(category.slug)}
            </div>
            <h3 className="text-xl font-semibold text-black mb-2">
              No {category.name} Found
            </h3>
            <p className="text-slate-700 mb-6 max-w-md mx-auto">
              We&apos;re still adding {category.name.toLowerCase()} in {city.name}. 
              Check back soon or explore other categories.
            </p>
            <button className="btn-primary text-white px-6 py-3 rounded-xl font-semibold">
              Explore Other Categories
            </button>
          </div>
        )}

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Planning Your {city.name} Visit?
          </h3>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            Get the complete guide to {city.name}&apos;s best {category.name.toLowerCase()} and 
            other local experiences for FIFA World Cup 2026.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-accent text-white px-8 py-3 rounded-xl font-semibold">
              Download {city.name} Guide
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200">
              View All Categories
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}