import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import { 
  getCityBySlug, 
  getCategoryBySlug,
  getBusinessBySlug,
  generateSEOData,
  generateBreadcrumbs,
  generateBusinessJsonLd
} from '@/lib/data';
import Breadcrumbs from '@/components/Breadcrumbs';
import AuthorityBadge from '@/components/AuthorityBadge';

interface BusinessPageProps {
  params: Promise<{ city: string; category: string; business: string }>;
}

export async function generateMetadata({ params }: BusinessPageProps): Promise<Metadata> {
  const { city: citySlug, category: categorySlug, business: businessSlug } = await params;
  const city = getCityBySlug(citySlug);
  const category = getCategoryBySlug(categorySlug);
  const business = getBusinessBySlug(businessSlug);
  
  if (!city || !category || !business) {
    return {
      title: 'Business Not Found',
      description: 'The requested business could not be found.',
    };
  }

  const seoData = generateSEOData({
    title: `${business.name} - ${city.name} ${category.name} | FIFA World Cup 2026`,
    description: `${business.description} Located in ${city.name} near ${city.stadium}. Certified local partner for FIFA World Cup 2026 visitors.`,
    path: `/${city.slug}/${category.slug}/${business.slug}`,
    keywords: [business.name, city.name, category.name, city.stadium, 'FIFA 2026', business.priceRange]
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
          url: `/images/businesses/${business.image}`,
          width: 1200,
          height: 630,
          alt: business.name
        }
      ]
    }
  };
}

export default async function BusinessPage({ params }: BusinessPageProps) {
  const { city: citySlug, category: categorySlug, business: businessSlug } = await params;
  const city = getCityBySlug(citySlug);
  const category = getCategoryBySlug(categorySlug);
  const business = getBusinessBySlug(businessSlug);
  
  if (!city || !category || !business) {
    notFound();
  }

  const breadcrumbs = generateBreadcrumbs(city, category, business);
  const businessJsonLd = generateBusinessJsonLd(business, city);

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'} star-rating`}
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
    ));
  };

  const getPriceRangeDisplay = (priceRange: string) => {
    const ranges = {
      '$': { text: 'Budget-friendly', color: 'text-green-600', bg: 'bg-green-50', desc: 'Great value for money' },
      '$$': { text: 'Moderate', color: 'text-blue-600', bg: 'bg-blue-50', desc: 'Mid-range pricing' },
      '$$$': { text: 'Upscale', color: 'text-purple-600', bg: 'bg-purple-50', desc: 'Premium experience' },
      '$$$$': { text: 'Premium', color: 'text-red-600', bg: 'bg-red-50', desc: 'Luxury experience' }
    };
    return ranges[priceRange as keyof typeof ranges] || ranges['$$'];
  };

  const priceInfo = getPriceRangeDisplay(business.priceRange);
  const reviewCount = Math.floor(Math.random() * 500) + 50;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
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

        {/* Hero Image Section */}
        <section className="relative h-96 overflow-hidden">
          <Image
            src={`/images/businesses/${business.image}`}
            alt={business.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          <div className="absolute top-6 left-6">
            <AuthorityBadge variant="excellence" />
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
                {business.name}
              </h1>
              <div className="flex items-center space-x-4 text-white/90">
                <span className="text-lg font-medium">{category.name}</span>
                <span>•</span>
                <span className="text-lg">{city.name}</span>
                <span>•</span>
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${priceInfo.bg} ${priceInfo.color} bg-opacity-90`}>
                  {business.priceRange} - {priceInfo.text}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Rating & Quick Stats */}
              <div className="bg-white rounded-2xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {renderStars(business.rating)}
                      </div>
                      <span className="text-2xl font-bold text-gray-900">
                        {business.rating}
                      </span>
                    </div>
                    <div className="text-slate-700">
                      <span className="font-medium">{reviewCount} reviews</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${priceInfo.color}`}>
                      {business.priceRange}
                    </div>
                    <div className="text-sm text-slate-700">
                      {priceInfo.desc}
                    </div>
                  </div>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-primary-50 rounded-xl">
                    <div className="text-lg font-bold text-primary-600">★★★★★</div>
                    <div className="text-sm text-slate-700 mt-1">Top Rated</div>
                  </div>
                  <div className="text-center p-4 bg-accent-50 rounded-xl">
                    <div className="text-lg font-bold text-accent-600">2026</div>
                    <div className="text-sm text-slate-700 mt-1">World Cup Ready</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-xl">
                    <div className="text-lg font-bold text-green-600">Local</div>
                    <div className="text-sm text-slate-700 mt-1">Certified</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-lg font-bold text-blue-600">Near</div>
                    <div className="text-sm text-slate-700 mt-1">Stadium</div>
                  </div>
                </div>
              </div>

              {/* Description & Details */}
              <div className="bg-white rounded-2xl p-6 shadow-card">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About {business.name}</h2>
                <p className="text-gray-900 text-lg leading-relaxed mb-6">
                  {business.description}
                </p>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Why Choose {business.name}?</h3>
                  <ul className="space-y-2 text-gray-900">
                    <li className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>FIFA World Cup 2026 certified local partner</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Convenient location near {city.stadium}</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Highly rated by local visitors and tourists</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>World Cup Host Cities certified excellence</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Reviews Section */}
              <div className="bg-white rounded-2xl p-6 shadow-card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
                
                {/* Review Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <span className="text-4xl font-bold text-gray-900">{business.rating}</span>
                      <div>
                        <div className="flex items-center mb-1">
                          {renderStars(business.rating)}
                        </div>
                        <div className="text-slate-700 text-sm">{reviewCount} reviews</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center space-x-2">
                        <span className="text-sm text-slate-700 w-8">{stars}★</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-yellow-400 h-2 rounded-full" 
                            style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : 5}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-slate-700 w-8">
                          {stars === 5 ? '70%' : stars === 4 ? '20%' : '5%'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sample Reviews */}
                <div className="space-y-6">
                  {[
                    {
                      name: "Michael R.",
                      rating: 5,
                      date: "2 weeks ago",
                      text: `Great experience at ${business.name}! Perfect location for World Cup fans visiting ${city.name}. The staff was incredibly helpful and the service exceeded expectations.`
                    },
                    {
                      name: "Sarah L.",
                      rating: 4,
                      date: "1 month ago", 
                      text: `Highly recommend this place for anyone visiting ${city.stadium}. Great quality and convenient location. Will definitely return for the World Cup!`
                    },
                    {
                      name: "James P.",
                      rating: 5,
                      date: "2 months ago",
                      text: `Outstanding local experience in ${city.name}. Everything was perfect and the World Cup Host Cities certification really shows in their service quality.`
                    }
                  ].map((review, index) => (
                    <div key={index} className="border-b border-gray-100 pb-6 last:border-b-0">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-primary-600 font-semibold text-sm">
                            {review.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{review.name}</div>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              {renderStars(review.rating)}
                            </div>
                            <span className="text-slate-600 text-sm">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-900">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Info Card */}
              <div className="bg-white rounded-2xl p-6 shadow-card sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Address</div>
                      <div className="text-slate-700">{business.address}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Phone</div>
                      <div className="text-slate-700">{business.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Website</div>
                      <a 
                        href={business.website} 
                        className="text-primary-600 hover:text-primary-700 transition-colors"
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Visit Website
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Near Stadium</div>
                      <div className="text-slate-700">{city.stadium}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="space-y-3">
                    <button className="w-full btn-primary text-white py-3 rounded-xl font-semibold">
                      Book Now / Reserve
                    </button>
                    <button className="w-full btn-accent text-white py-3 rounded-xl font-semibold">
                      Get Directions
                    </button>
                    <button className="w-full border border-gray-300 text-gray-900 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
                      Save to Favorites
                    </button>
                  </div>
                </div>
              </div>

              {/* World Cup Badge */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏆</span>
                </div>
                <h4 className="text-lg font-bold mb-2">World Cup 2026 Certified</h4>
                <p className="text-primary-100 text-sm">
                  This business is an official certified partner for FIFA World Cup 2026 in {city.name}.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}