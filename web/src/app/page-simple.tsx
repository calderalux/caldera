import Link from "next/link";
import { 
  Search, 
  MapPin, 
  Star, 
  Shield, 
  Users, 
  Calendar,
  Heart,
  ChevronDown,
  Clock,
  Award,
  Globe
} from "lucide-react";

export default function Home() {
  const destinations = [
    {
      name: "Lagos Nightlife Experience",
      rating: 4.8,
      price: "$50",
      duration: "3 hours",
      travelers: "Max 10 people",
      description: "Experience the vibrant nightlife of Lagos with local guides",
      image: "bg-gradient-to-br from-red-400 to-purple-600"
    },
    {
      name: "Aso Rock Hiking",
      rating: 4.9,
      price: "$75",
      duration: "5 hours",
      travelers: "Max 8 people",
      description: "Hike to the top of Aso Rock for breathtaking views",
      image: "bg-gradient-to-br from-green-400 to-blue-600"
    },
    {
      name: "Lekki Beach Getaway",
      rating: 4.7,
      price: "$60",
      duration: "4 hours",
      travelers: "Max 12 people",
      description: "Relax on the beautiful beaches of Lekki",
      image: "bg-gradient-to-br from-yellow-400 to-orange-600"
    },
    {
      name: "Cooking Class Experience",
      rating: 4.6,
      price: "$45",
      duration: "2 hours",
      travelers: "Max 6 people",
      description: "Learn to cook authentic Nigerian dishes",
      image: "bg-gradient-to-br from-pink-400 to-red-600"
    },
    {
      name: "Botanical Garden Tour",
      rating: 4.5,
      price: "$35",
      duration: "3 hours",
      travelers: "Max 15 people",
      description: "Explore the beautiful botanical gardens",
      image: "bg-gradient-to-br from-emerald-400 to-green-600"
    },
    {
      name: "Art Gallery Visit",
      rating: 4.7,
      price: "$40",
      duration: "2 hours",
      travelers: "Max 8 people",
      description: "Discover local art and culture",
      image: "bg-gradient-to-br from-indigo-400 to-purple-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <Globe className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Expajo</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-gray-700 hover:text-gray-900">Experiences</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Destinations</a>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden lg:block relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search experiences"
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors">
                Log In
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Curated Nigerian Experiences
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                Explore Nigeria's rich culture and breathtaking landscapes through our handpicked experiences 
                that showcase beautiful Nigeria in a safe and guided way.
              </p>
            </div>
            
            {/* Filter Bar */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-12">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">All experiences</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Lagos</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Adventure</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Nature</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Food & Drink</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Culture</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">History</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Art</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
                <button className="ml-auto px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors">
                  Search
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {destinations.map((destination, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className={`relative aspect-square overflow-hidden ${destination.image}`}>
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
                        <span className="text-2xl font-bold text-purple-600">
                          {destination.price}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-50 transition-colors">
                          View Details
                        </button>
                        <button className="px-4 py-2 bg-purple-600 text-white rounded-full text-sm hover:bg-purple-700 transition-colors">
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
                    <select className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 bg-white">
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
                      className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 bg-white"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <select className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 bg-white">
                      <option>2-5 people</option>
                      <option>1 person</option>
                      <option>2-4 people</option>
                      <option>5-8 people</option>
                      <option>8+ people</option>
                    </select>
                  </div>
                </div>
                <button className="px-8 py-4 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors font-medium">
                  Start Planning
                </button>
              </div>
            </div>
            
            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  500+
                </div>
                <div className="text-gray-600">
                  Experiences
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  4.9
                </div>
                <div className="text-gray-600">
                  Average Rating
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  100%
                </div>
                <div className="text-gray-600">
                  Satisfaction Rate
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  5 mins
                </div>
                <div className="text-gray-600">
                  Response Time
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-6 text-4xl font-bold text-gray-900">
                Why Choose Us
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We offer a range of high-end services and amenities to ensure the best of Nigeria 
                is experienced with a compromising luxury of ease.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Shield className="h-8 w-8" />, title: "Completely hassle-free travel", description: "We handle all the details so you can focus on enjoying your experience." },
                { icon: <Award className="h-8 w-8" />, title: "Safety & vetted partners", description: "All our partners are thoroughly vetted for safety and quality standards." },
                { icon: <Users className="h-8 w-8" />, title: "Concierge style planning", description: "Personalized service with dedicated travel concierge support." },
                { icon: <Clock className="h-8 w-8" />, title: "24/7 A-class support", description: "Round-the-clock assistance whenever you need it." }
              ].map((feature, index) => (
                <div key={index} className="text-center p-6 group hover:shadow-lg transition-all duration-300">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-purple-600 text-white">
          <div className="max-w-4xl mx-auto text-center px-4">
            <h2 className="mb-6 text-4xl font-bold">
              Ready to Create Your Own Story?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join the thousands of satisfied travelers who have discovered the magic of Nigeria with us.
            </p>
            <button className="px-12 py-4 bg-white text-purple-600 rounded-full hover:bg-gray-100 transition-colors font-medium text-lg">
              Start Planning Your Trip
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Globe className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">Expajo</span>
              </div>
              <p className="text-gray-300 mb-4">
                Curating extraordinary luxury travel experiences worldwide.
              </p>
              <div className="space-y-2 text-gray-300">
                <div>hello@expajo.com</div>
                <div>+1 (555) 123-4567</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
              <p className="text-gray-300 mb-4">
                Get the latest updates and exclusive offers.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-full border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2023 Expajo. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

