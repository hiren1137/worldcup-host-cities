import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { 
  getCityBySlug, 
  getBusinessesByCity, 
  categories, 
  generateSEOData, 
  generateBreadcrumbs,
  generateCityJsonLd 
} from '@/lib/data';
import StadiumCard from '@/components/StadiumCard';
import CategoryCard from '@/components/CategoryCard';
import BusinessCard from '@/components/BusinessCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import AuthorityBadge from '@/components/AuthorityBadge';

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  
  if (!city) {
    return {
      title: 'City Not Found',
      description: 'The requested city could not be found.',
    };
  }

  const seoData = generateSEOData({
    title: `${city.name} - FIFA World Cup 2026 Host City Guide`,
    description: `Discover ${city.name}&apos;s ${city.stadium} stadium, local restaurants, hotels, activities, and transportation for FIFA World Cup 2026. Official certified local guide.`,
    path: `/${city.slug}`,
    keywords: [city.name, city.stadium, 'FIFA 2026', 'host city', 'stadium guide']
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
          url: `/images/cities/${city.slug}-world-cup-2026-host-city.jpg`,
          width: 1200,
          height: 630,
          alt: `${city.name} - FIFA World Cup 2026 host city`
        }
      ]
    }
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  
  if (!city) {
    notFound();
  }

  const cityBusinesses = getBusinessesByCity(city.slug);
  const breadcrumbs = generateBreadcrumbs(city);
  const cityJsonLd = generateCityJsonLd(city);

  const getBusinessCountByCategory = (categorySlug: string) => {
    return cityBusinesses.filter(business => business.category === categorySlug).length;
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityJsonLd) }}
      />
      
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
        <section className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-blue-900 text-white">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                {city.name}
                <span className="block text-white text-3xl sm:text-4xl mt-2">
                  FIFA World Cup 2026 Host City
                </span>
              </h1>
              <p className="text-xl text-blue-100 mb-6 max-w-3xl mx-auto">
                Home to {city.stadium}, one of the official venues for the FIFA World Cup 2026. 
                Discover the best local businesses, restaurants, hotels, and experiences.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                  <div className="text-2xl font-bold text-white">{city.capacity.toLocaleString()}</div>
                  <div className="text-blue-100 text-sm font-medium">Stadium Capacity</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                  <div className="text-2xl font-bold text-white">{cityBusinesses.length}</div>
                  <div className="text-blue-100 text-sm font-medium">Local Partners</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                  <div className="text-2xl font-bold text-white">{categories.length}</div>
                  <div className="text-blue-100 text-sm font-medium">Categories</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Stadium Section */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">
                  Official FIFA 2026 Stadium
                </h2>
                <p className="text-slate-700 text-lg">
                  Explore {city.stadium} and get ready for World Cup action
                </p>
              </div>
              <AuthorityBadge variant="certified" />
            </div>
            
            <div className="max-w-4xl">
              <StadiumCard city={city} showFullDetails={true} />
            </div>
          </section>

          {/* Categories Section */}
          <section className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Local Experiences & Services
              </h2>
              <p className="text-slate-700 text-lg max-w-3xl mx-auto">
                Discover the best of {city.name} with our certified local partners. 
                From authentic dining to comfortable stays, we&apos;ve got you covered.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {categories.map((category) => (
                <CategoryCard
                  key={category.slug}
                  category={category}
                  citySlug={city.slug}
                  businessCount={getBusinessCountByCategory(category.slug)}
                />
              ))}
            </div>
          </section>

          {/* Featured Businesses */}
          {cityBusinesses.length > 0 && (
            <section className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">
                    Featured Local Partners
                  </h2>
                  <p className="text-slate-700 text-lg">
                    Top-rated businesses certified for World Cup 2026 visitors
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cityBusinesses.slice(0, 6).map((business) => (
                  <BusinessCard key={business.slug} business={business} />
                ))}
              </div>

              {cityBusinesses.length > 6 && (
                <div className="text-center mt-8">
                  <button className="btn-primary text-white px-8 py-3 rounded-xl font-semibold">
                    View All {cityBusinesses.length} Local Partners
                  </button>
                </div>
              )}
            </section>
          )}

          {/* City Quick Facts */}
          <section className="bg-white rounded-3xl p-8 shadow-card">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              {city.name} Quick Facts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-slate-900 mb-2">Stadium</h4>
                <p className="text-slate-700">{city.stadium}</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-slate-900 mb-2">Capacity</h4>
                <p className="text-slate-700">{city.capacity.toLocaleString()} fans</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-slate-900 mb-2">Status</h4>
                <p className="text-slate-700">Official FIFA 2026 Host</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}