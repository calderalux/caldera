import { Navbar } from "@/components/ui/navbar";
import { FooterSection } from "@/components/footer";
import { HeroSection, FilterBar, ResultsCounter } from "@/components/layout";
import { ExperienceGrid } from "@/components/cards";
import { PlanningForm } from "@/components/forms";
import { StatsGrid } from "@/components/common";
import { ServicesSection } from "@/components/services";
import { PackageShowcase } from "@/components/packages";
import { TrustSection } from "@/components/trust";
import { TestimonialsSection } from "@/components/testimonials";
import { CTASection } from "@/components/cta";
import { FAQSection } from "@/components/faq";

// Mock data
const experiences = [
  {
    id: "1",
    image: "/images/lagos.jpg",
    imageAlt: "Lagos, Nigeria skyline",
    title: "Lagos Luxury Experience",
    description: "Experience the vibrant energy of Nigeria's commercial capital with luxury accommodations and exclusive cultural experiences.",
    location: "Lagos, Nigeria",
    rating: 4.8,
    reviewCount: 127,
    price: "From $299",
    duration: "3 days",
    travelers: "2-8 people",
    badge: "Most Popular",
    features: ["Private guide", "Luxury hotel", "Cultural tours"]
  },
  {
    id: "2",
    image: "/images/cape-town.jpg",
    imageAlt: "Cape Town, South Africa",
    title: "Cape Town Adventure",
    description: "Discover the beauty of the Mother City with Table Mountain views, wine country tours, and luxury villa stays.",
    location: "Cape Town, South Africa",
    rating: 4.9,
    reviewCount: 89,
    price: "From $599",
    duration: "5 days",
    travelers: "2-6 people",
    badge: "Luxury Pick",
    features: ["Wine tasting", "Mountain views", "Private villa"]
  },
  {
    id: "3",
    image: "/images/marrakech.jpg",
    imageAlt: "Marrakech, Morocco",
    title: "Marrakech Cultural Journey",
    description: "Immerse yourself in the rich culture and history of Morocco with private guides and authentic experiences.",
    location: "Marrakech, Morocco",
    rating: 4.7,
    reviewCount: 156,
    price: "From $399",
    duration: "4 days",
    travelers: "2-8 people",
    badge: "Cultural",
    features: ["Private guide", "Cultural immersion", "Authentic cuisine"]
  },
  {
    id: "4",
    image: "/images/seychelles.jpg",
    imageAlt: "Seychelles paradise",
    title: "Seychelles Paradise",
    description: "Paradise on Earth with pristine beaches, luxury resorts, and exclusive island experiences.",
    location: "Seychelles",
    rating: 4.9,
    reviewCount: 203,
    price: "From $899",
    duration: "7 days",
    travelers: "2-4 people",
    badge: "Exclusive",
    features: ["Private beach", "Luxury resort", "Island hopping"]
  },
  {
    id: "5",
    image: "/images/abuja.jpg",
    imageAlt: "Abuja, Nigeria",
    title: "Abuja Capital Experience",
    description: "Explore Nigeria's capital city with its modern architecture, cultural sites, and luxury accommodations.",
    location: "Abuja, Nigeria",
    rating: 4.6,
    reviewCount: 94,
    price: "From $249",
    duration: "2 days",
    travelers: "2-6 people",
    badge: "Capital City",
    features: ["City tour", "Cultural sites", "Modern luxury"]
  },
  {
    id: "6",
    image: "/images/calabar.jpg",
    imageAlt: "Calabar, Nigeria",
    title: "Calabar Cultural Heritage",
    description: "Discover the rich cultural heritage of Calabar with its historical sites, festivals, and natural beauty.",
    location: "Calabar, Nigeria",
    rating: 4.5,
    reviewCount: 67,
    price: "From $199",
    duration: "3 days",
    travelers: "2-8 people",
    badge: "Heritage",
    features: ["Historical sites", "Cultural festivals", "Natural beauty"]
  }
];

const packages = [
  {
    id: "1",
    image: "/images/lagos-package.jpg",
    imageAlt: "Lagos luxury package",
    title: "Lagos Luxury Getaway",
    description: "A comprehensive 5-day luxury experience in Lagos featuring the best of the city's culture, cuisine, and entertainment.",
    location: "Lagos, Nigeria",
    rating: 4.8,
    reviewCount: 45,
    duration: "5 days",
    groupSize: "2-6 people",
    price: {
      original: "$1,299",
      discounted: "$999",
      currency: "USD"
    },
    inclusions: [
      { id: "1", text: "Luxury hotel accommodation", included: true },
      { id: "2", text: "Private city tour with guide", included: true },
      { id: "3", text: "Fine dining experiences", included: true },
      { id: "4", text: "Airport transfers", included: true },
      { id: "5", text: "Cultural performances", included: true },
      { id: "6", text: "Shopping assistance", included: true }
    ],
    badge: "Best Seller",
    discount: 23
  },
  {
    id: "2",
    image: "/images/nigeria-tour.jpg",
    imageAlt: "Nigeria cultural tour",
    title: "Nigeria Cultural Discovery",
    description: "Explore the diverse cultures and traditions of Nigeria across multiple cities with expert local guides.",
    location: "Multiple Cities, Nigeria",
    rating: 4.9,
    reviewCount: 32,
    duration: "7 days",
    groupSize: "4-8 people",
    price: {
      original: "$1,899",
      discounted: "$1,499",
      currency: "USD"
    },
    inclusions: [
      { id: "1", text: "Multi-city accommodation", included: true },
      { id: "2", text: "Expert cultural guides", included: true },
      { id: "3", text: "Traditional meals", included: true },
      { id: "4", text: "Inter-city transportation", included: true },
      { id: "5", text: "Cultural workshops", included: true },
      { id: "6", text: "Souvenir package", included: true }
    ],
    badge: "Cultural",
    discount: 21
  },
  {
    id: "3",
    image: "/images/africa-luxury.jpg",
    imageAlt: "Africa luxury experience",
    title: "African Luxury Safari",
    description: "An exclusive luxury safari experience combining wildlife viewing with premium accommodations and gourmet dining.",
    location: "Kenya & Tanzania",
    rating: 4.9,
    reviewCount: 28,
    duration: "10 days",
    groupSize: "2-4 people",
    price: {
      original: "$4,999",
      discounted: "$3,999",
      currency: "USD"
    },
    inclusions: [
      { id: "1", text: "Luxury safari lodges", included: true },
      { id: "2", text: "Private game drives", included: true },
      { id: "3", text: "Gourmet bush dining", included: true },
      { id: "4", text: "Professional photographer", included: true },
      { id: "5", text: "Hot air balloon safari", included: true },
      { id: "6", text: "Spa treatments", included: true }
    ],
    badge: "Exclusive",
    discount: 20
  }
];

const testimonials = [
  {
    id: "1",
    name: "Sarah Johnson",
    location: "New York, USA",
    rating: 5,
    text: "Expajo made our dream trip to Cape Town absolutely perfect. Every detail was handled with luxury and care.",
    experience: "Cape Town Luxury Experience",
    date: "2 days ago",
    verified: true
  },
  {
    id: "2",
    name: "Michael Chen",
    location: "London, UK",
    rating: 5,
    text: "The level of service and attention to detail exceeded our expectations. Truly a premium experience.",
    experience: "Lagos Cultural Tour",
    date: "1 week ago",
    verified: true
  },
  {
    id: "3",
    name: "Emma Rodriguez",
    location: "Barcelona, Spain",
    rating: 5,
    text: "From booking to return, everything was seamless. The local guides were exceptional and the accommodations were stunning.",
    experience: "Nigeria Heritage Package",
    date: "3 days ago",
    verified: true
  }
];

const filters = [
  { id: "all", label: "All", count: 156, active: true },
  { id: "luxury", label: "Luxury", count: 45, active: false },
  { id: "cultural", label: "Cultural", count: 67, active: false },
  { id: "adventure", label: "Adventure", count: 34, active: false },
  { id: "relaxation", label: "Relaxation", count: 23, active: false }
];

const stats = [
  { value: "500+", label: "Experiences", color: "primary" as const },
  { value: "4.9", label: "Average Rating", color: "accent" as const },
  { value: "100%", label: "Satisfaction Rate", color: "success" as const },
  { value: "5 mins", label: "Response Time", color: "primary" as const }
];

export default function HomePage() {
  const handleFilterChange = (filterId: string) => {
    console.log("Filter changed:", filterId);
  };

  const handleSortChange = (value: string) => {
    console.log("Sort changed:", value);
  };

  const handlePlanningSubmit = (data: any) => {
    console.log("Planning form submitted:", data);
  };

  const handleServiceToggle = (serviceId: string, active: boolean) => {
    console.log("Service toggled:", serviceId, active);
  };

  const handleQuoteRequest = () => {
    console.log("Quote requested");
  };

  return (
    <div className="min-h-screen bg-bg-1">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4">
        {/* Hero Section */}
        <HeroSection
          backgroundImage="/images/hero-nigeria.jpg"
          backgroundAlt="Beautiful Nigerian landscape with luxury travel experience"
          title="Curated Nigerian Experiences"
          subtitle="Experience the rich culture, breathtaking landscapes, and warm hospitality of Nigeria through our carefully curated luxury travel experiences."
          highlight="Nigeria"
          primaryCTA="Explore Experiences"
          secondaryCTA="Watch Our Story"
          showVideoButton={true}
          align="center"
          size="lg"
          showTrustIndicators={true}
          showStats={true}
          showBadges={true}
          overlayVariant="gradient"
          overlayOpacity={40}
        />

        {/* Filter Bar */}
        <section className="py-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              variant="scrollable"
            />
          </div>
        </section>

        {/* Results Counter */}
        <section className="py-4 bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto">
            <ResultsCounter
              count={experiences.length}
              onSortChange={handleSortChange}
              showSorting={true}
            />
          </div>
        </section>

        {/* Featured Experiences Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Featured Experiences
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover our handpicked selection of luxury travel experiences across Nigeria and Africa.
              </p>
            </div>
            
            <ExperienceGrid
              experiences={experiences}
              columns={3}
              showResultsCounter={false}
              onViewDetails={(id) => console.log("View details:", id)}
              onBookNow={(id) => console.log("Book now:", id)}
              onWishlist={(id) => console.log("Wishlist:", id)}
            />
          </div>
        </section>

        {/* Planning Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Plan Your Perfect Nigerian Adventure
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Tell us what you're looking for and we'll make sure to tailor it down just for you.
              </p>
            </div>
            
            <PlanningForm
              onSubmit={handlePlanningSubmit}
              className="mb-12"
            />
            
            <StatsGrid
              stats={stats}
              columns={4}
              align="center"
              animated={true}
            />
          </div>
        </section>

        {/* Services Section */}
        <ServicesSection
          onServiceToggle={handleServiceToggle}
          onQuoteRequest={handleQuoteRequest}
        />

        {/* Featured Packages Section */}
        <PackageShowcase
          packages={packages}
          onViewDetails={(id) => console.log("View package details:", id)}
          onBookPackage={(id) => console.log("Book package:", id)}
          onWishlist={(id) => console.log("Wishlist package:", id)}
          onViewAll={() => console.log("View all packages")}
          onCreateCustom={() => console.log("Create custom package")}
        />

        {/* Trust Section */}
        <TrustSection />

        {/* Testimonials Section */}
        <TestimonialsSection
          testimonials={testimonials}
          onTestimonialClick={(id) => console.log("Testimonial clicked:", id)}
        />

        {/* CTA Section */}
        <CTASection
          primaryAction={{
            text: "Start Planning Your Journey",
            onClick: () => console.log("Start planning clicked")
          }}
          secondaryAction={{
            text: "Browse All Experiences",
            onClick: () => console.log("Browse experiences clicked")
          }}
          showSecondaryAction={true}
        />

        {/* FAQ Section */}
        <FAQSection
          onWhatsAppClick={() => console.log("WhatsApp clicked")}
          onEmailClick={() => console.log("Email clicked")}
        />
      </main>
      
      <FooterSection />
    </div>
  );
}
