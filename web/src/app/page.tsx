import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/design/typography";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel } from "@/components/ui/carousel";
import { DateRangePicker } from "@/components/forms/DateRangePicker";
import { MobileFilter } from "@/components/ui/mobile-filter";
import { HeroSection } from "@/components/layout";
import { 
  Search, 
  MapPin, 
  Star, 
  Shield, 
  CreditCard, 
  QrCode, 
  Users, 
  Calendar,
  ArrowRight,
  Play,
  Award,
  Globe,
  Heart,
  ChevronRight,
  ChevronDown,
  Clock
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Verified Partners",
      description: "All our travel partners are thoroughly vetted and certified for quality and safety.",
      color: "text-success"
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: "USD Pricing",
      description: "Transparent pricing in USD with no hidden fees or currency conversion surprises.",
      color: "text-primary"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Luxury Certified",
      description: "Premium experiences that meet our strict luxury standards and quality assurance.",
      color: "text-accent"
    },
    {
      icon: <QrCode className="h-8 w-8" />,
      title: "QR Confirmation",
      description: "Instant QR code confirmation for easy check-in and seamless travel experience.",
      color: "text-secondary"
    }
  ];

  const destinations = [
    {
      name: "Lagos, Nigeria",
      image: "/images/lagos.jpg",
      rating: 4.8,
      price: "From $299",
      duration: "3 days",
      travelers: "2-8 people",
      description: "Experience the vibrant energy of Nigeria's commercial capital with luxury accommodations and exclusive cultural experiences.",
      badge: "Most Popular"
    },
    {
      name: "Cape Town, South Africa", 
      image: "/images/cape-town.jpg",
      rating: 4.9,
      price: "From $599",
      duration: "5 days",
      travelers: "2-6 people",
      description: "Discover the beauty of the Mother City with Table Mountain views, wine country tours, and luxury villa stays.",
      badge: "Luxury Pick"
    },
    {
      name: "Marrakech, Morocco",
      image: "/images/marrakech.jpg", 
      rating: 4.7,
      price: "From $399",
      duration: "4 days",
      travelers: "2-8 people",
      description: "Immerse yourself in the rich culture and history of Morocco with private guides and authentic experiences.",
      badge: "Cultural"
    },
    {
      name: "Seychelles",
      image: "/images/seychelles.jpg",
      rating: 4.9,
      price: "From $899",
      duration: "7 days",
      travelers: "2-4 people",
      description: "Paradise on Earth with pristine beaches, luxury resorts, and exclusive island experiences.",
      badge: "Exclusive"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "New York, USA",
      rating: 5,
      text: "Expajo made our dream trip to Cape Town absolutely perfect. Every detail was handled with luxury and care.",
      image: "/images/testimonial-1.jpg"
    },
    {
      name: "Michael Chen",
      location: "London, UK", 
      rating: 5,
      text: "The level of service and attention to detail exceeded our expectations. Truly a premium experience.",
      image: "/images/testimonial-2.jpg"
    },
    {
      name: "Emma Rodriguez",
      location: "Barcelona, Spain",
      rating: 5,
      text: "From booking to return, everything was seamless. The local guides were exceptional and the accommodations were stunning.",
      image: "/images/testimonial-3.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-bg-1">
      <Navbar />
      
      {/* Mobile Filter */}
      <MobileFilter />
      
      <main className="mx-auto max-w-7xl px-4">
        {/* Hero Section */}
        <HeroSection
          backgroundImage="/images/hero-nigeria.jpg"
          backgroundAlt="Beautiful Nigerian landscape with luxury travel experience"
          title="Discover the Beauty of Nigeria"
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

        {/* Experience Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {destinations.map((destination, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-square overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-purple-200" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
                    
                    {/* Rating Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <div className="bg-black/80 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400" />
                        {destination.rating} ({Math.floor(Math.random() * 100) + 50})
                      </div>
                    </div>
                    
                    {/* Heart Icon */}
                    <div className="absolute top-4 left-4 z-10">
                      <button className="w-10 h-10 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center transition-colors">
                        <Heart className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">
                      {destination.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {destination.description}
                    </p>
                    
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {destination.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {destination.travelers}
                      </div>
                      <div className="flex items-center gap-1">
                        <Shield className="h-4 w-4" />
                        Guide included
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-blue-600">
                          {destination.price}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors">
                          View Details
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700 transition-colors">
                          Book Tour
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <button className="px-8 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                View More Experiences
              </button>
            </div>
          </div>
        </section>

        {/* Plan Your Perfect Nigerian Adventure */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-6 text-4xl font-bold text-gray-900">
                Plan Your Perfect Nigerian Adventure
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Tell us what you're looking for and we'll make sure to tailor it down just for you.
              </p>
            </div>
            
            {/* Planning Form */}
            <div className="bg-white rounded-2xl p-8 mb-12 shadow-lg">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <select className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white">
                      <option>Select your city</option>
                      <option>Lagos</option>
                      <option>Abuja</option>
                      <option>Calabar</option>
                      <option>Port Harcourt</option>
                      <option>Kano</option>
                    </select>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <select className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white">
                      <option>2-5 people</option>
                      <option>1 person</option>
                      <option>2-4 people</option>
                      <option>5-8 people</option>
                      <option>8+ people</option>
                    </select>
                  </div>
                </div>
                <button className="px-8 py-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-medium">
                  Start Planning
                </button>
              </div>
            </div>
            
            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <Text variant="body" weight="bold" color="primary" className="text-4xl mb-2">
                  500+
                </Text>
                <Text variant="body" className="text-gray-600">
                  Experiences
                </Text>
              </div>
              <div>
                <Text variant="body" weight="bold" color="primary" className="text-4xl mb-2">
                  4.9
                </Text>
                <Text variant="body" className="text-gray-600">
                  Average Rating
                </Text>
              </div>
              <div>
                <Text variant="body" weight="bold" color="primary" className="text-4xl mb-2">
                  100%
                </Text>
                <Text variant="body" className="text-gray-600">
                  Satisfaction Rate
                </Text>
              </div>
              <div>
                <Text variant="body" weight="bold" color="primary" className="text-4xl mb-2">
                  5 mins
                </Text>
                <Text variant="body" className="text-gray-600">
                  Response Time
                </Text>
              </div>
            </div>
          </div>
        </section>

        {/* What do you need for your trip? */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <Heading as="h2" className="mb-6 text-4xl font-bold text-gray-900">
                What do you need for your trip?
              </Heading>
              <Text variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto">
                Select the services you're interested in to see personalized recommendations.
              </Text>
            </div>
            
            {/* Service Categories */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {['Hotels', 'Flights', 'Car Rentals', 'Restaurants', 'Nightlife', 'Activities', 'Shopping'].map((service) => (
                <Badge key={service} variant="outline" className="px-6 py-3 text-lg cursor-pointer hover:bg-primary hover:text-white transition-colors">
                  {service}
                </Badge>
              ))}
            </div>
            
            <div className="text-center">
              <Button variant="outline" size="lg">
                View All Services
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Travel Packages */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <Heading as="h2" className="mb-6 text-4xl font-bold text-gray-900">
                Featured Travel Packages
              </Heading>
              <Text variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our packages are carefully curated to offer a seamless and memorable travel experience. 
                From adventure to relaxation, we have something for everyone.
              </Text>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {destinations.slice(0, 3).map((destination, index) => (
                <Card key={index} variant="elevated" className="overflow-hidden group hover:shadow-luxury-lg transition-all duration-300">
                  <div className="relative aspect-square overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
                    
                    {/* Rating Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <Badge variant="default" className="bg-black/80 text-white">
                        <Star className="h-3 w-3 mr-1 fill-yellow-400" />
                        {destination.rating} ({Math.floor(Math.random() * 100) + 50})
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <Heading as="h3" className="text-xl font-bold mb-2 text-gray-900">
                      {destination.name}
                    </Heading>
                    <Text variant="body" className="text-gray-600 mb-4">
                      {destination.description}
                    </Text>
                    
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {destination.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {destination.travelers}
                      </div>
                      <div className="flex items-center gap-1">
                        <Shield className="h-4 w-4" />
                        Guide included
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Text variant="body" weight="bold" color="primary" className="text-2xl">
                          {destination.price}
                        </Text>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button size="sm">
                          Book Package
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center mb-8">
              <Text variant="caption" className="text-gray-600 mb-4">
                All packages include 24/7 concierge support and are tailored to your preferences.
              </Text>
              <Button variant="outline" size="lg">
                View All Packages
              </Button>
            </div>
          </div>
        </section>

        {/* Your trusted partner section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <Heading as="h2" className="mb-6 text-4xl font-bold text-gray-900">
                Your trusted partner for luxury Nigerian experiences
              </Heading>
              <Text variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto">
                We offer a range of high-end services and amenities to ensure the best of Nigeria 
                is experienced with a compromising luxury of ease.
              </Text>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {[
                { icon: <Shield className="h-8 w-8" />, title: "Completely hassle-free travel", description: "We handle all the details so you can focus on enjoying your experience." },
                { icon: <Award className="h-8 w-8" />, title: "Safety & vetted partners", description: "All our partners are thoroughly vetted for safety and quality standards." },
                { icon: <Users className="h-8 w-8" />, title: "Concierge style planning", description: "Personalized service with dedicated travel concierge support." },
                { icon: <Clock className="h-8 w-8" />, title: "24/7 A-class support", description: "Round-the-clock assistance whenever you need it." }
              ].map((feature, index) => (
                <Card key={index} variant="glass" className="text-center p-6 group hover:shadow-luxury-lg transition-all duration-300">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <Heading as="h3" className="text-lg font-semibold mb-2">
                    {feature.title}
                  </Heading>
                  <Text variant="caption" className="text-gray-600">
                    {feature.description}
                  </Text>
                </Card>
              ))}
            </div>
            
            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <Text variant="body" weight="bold" color="primary" className="text-4xl mb-2">
                  500+
                </Text>
                <Text variant="body" className="text-gray-600">
                  Experiences
                </Text>
              </div>
              <div>
                <Text variant="body" weight="bold" color="primary" className="text-4xl mb-2">
                  4.9
                </Text>
                <Text variant="body" className="text-gray-600">
                  Average Rating
                </Text>
              </div>
              <div>
                <Text variant="body" weight="bold" color="primary" className="text-4xl mb-2">
                  100%
                </Text>
                <Text variant="body" className="text-gray-600">
                  Satisfaction Rate
                </Text>
              </div>
              <div>
                <Text variant="body" weight="bold" color="primary" className="text-4xl mb-2">
                  5 mins
                </Text>
                <Text variant="body" className="text-gray-600">
                  Response Time
                </Text>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <Heading as="h2" className="mb-6 text-4xl font-bold text-gray-900">
                Loved by Travelers Worldwide
              </Heading>
              <Text variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto">
                Read what our customers are saying about their unforgettable trips with us.
              </Text>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} variant="elevated" className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <Text variant="caption" className="text-gray-500 ml-2">
                      Excellent
                    </Text>
                  </div>
                  <Text variant="body" className="text-gray-700 mb-4 italic">
                    "{testimonial.text}"
                  </Text>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <Text variant="body" weight="semibold" className="text-gray-900">
                        {testimonial.name}
                      </Text>
                      <Text variant="caption" className="text-gray-500">
                        {testimonial.location} • 2 days ago
                      </Text>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Ready to Create Your Own Story? */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto text-center px-4">
            <Heading as="h2" className="mb-6 text-4xl font-bold text-gray-900">
              Ready to Create Your Own Story?
            </Heading>
            <Text variant="body" className="text-xl text-gray-600 mb-8">
              Join the thousands of satisfied travelers who have discovered the magic of Nigeria with us.
            </Text>
            <Button size="xl" className="px-12 py-4">
              Start Planning Your Trip
            </Button>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <Heading as="h2" className="mb-6 text-4xl font-bold text-gray-900">
                Frequently Asked Questions
              </Heading>
              <Text variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto">
                Got questions? We've got answers. Find answers to common questions about our services.
              </Text>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  question: "How does booking with you work?",
                  answer: "Booking with us is simple and secure. Choose your experience, select your dates, and complete the payment. You'll receive instant confirmation and all necessary details via email."
                },
                {
                  question: "Can I customize my tour?",
                  answer: "Absolutely! We offer fully customizable experiences. Our team works with you to create the perfect itinerary based on your interests, budget, and preferences."
                },
                {
                  question: "What is your cancellation policy?",
                  answer: "We offer flexible cancellation policies. Most experiences can be cancelled up to 24 hours before the start time for a full refund. Some special experiences may have different terms."
                },
                {
                  question: "Is transportation included or available?",
                  answer: "Transportation options vary by experience. Many include pickup and drop-off, while others provide detailed directions. We can arrange private transportation for an additional fee."
                },
                {
                  question: "Are your experiences accessible to special needs?",
                  answer: "We strive to make our experiences accessible to everyone. Please let us know about any special requirements when booking, and we'll do our best to accommodate your needs."
                },
                {
                  question: "What methods do you accept for payment?",
                  answer: "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our encrypted payment system."
                },
                {
                  question: "How long do your tours typically last?",
                  answer: "Tour duration varies by experience, ranging from 2 hours to full-day adventures. Each experience listing includes the estimated duration and schedule."
                },
                {
                  question: "Do you provide Visa assistance?",
                  answer: "While we don't directly process visas, we provide guidance and can connect you with trusted visa assistance services to help with your travel documentation."
                }
              ].map((faq, index) => (
                <Card key={index} variant="elevated" className="p-6">
                  <div className="flex items-start justify-between">
                    <Heading as="h3" className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </Heading>
                    <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                  </div>
                  <Text variant="body" className="text-gray-600 mt-4">
                    {faq.answer}
                  </Text>
                </Card>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Text variant="body" className="text-gray-600 mb-4">
                Still have questions?
              </Text>
              <Button variant="outline" size="lg" className="border-green-500 text-green-600 hover:bg-green-50">
                Contact Us
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
