import Link from "next/link";
import { 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin,
  Heart,
  Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heading, Text } from "@/components/design/typography";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Story", href: "/story" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
  ],
  destinations: [
    { label: "Africa", href: "/destinations/africa" },
    { label: "Europe", href: "/destinations/europe" },
    { label: "Asia", href: "/destinations/asia" },
    { label: "Americas", href: "/destinations/americas" },
  ],
  experiences: [
    { label: "Luxury Hotels", href: "/experiences/hotels" },
    { label: "Private Tours", href: "/experiences/tours" },
    { label: "Culinary", href: "/experiences/culinary" },
    { label: "Adventure", href: "/experiences/adventure" },
  ],
  support: [
    { label: "Help Center", href: "/help" },
    { label: "Contact Us", href: "/contact" },
    { label: "Travel Insurance", href: "/insurance" },
    { label: "Booking Policy", href: "/policy" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/expajo", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/expajo", label: "Twitter" },
  { icon: Facebook, href: "https://facebook.com/expajo", label: "Facebook" },
  { icon: Linkedin, href: "https://linkedin.com/company/expajo", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <span className="font-heading text-2xl font-bold">Expajo</span>
            </div>
            <Text variant="body" className="text-gray-300 mb-6 leading-relaxed">
              Curating extraordinary luxury travel experiences worldwide. 
              From dream destinations to unforgettable memories, we make every journey exceptional.
            </Text>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>hello@expajo.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>New York, London, Dubai</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <Heading as="h3" className="text-lg font-semibold mb-6">
              Company
            </Heading>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations Links */}
          <div>
            <Heading as="h3" className="text-lg font-semibold mb-6">
              Destinations
            </Heading>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <Heading as="h3" className="text-lg font-semibold mb-6">
              Support
            </Heading>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 mt-16 pt-12">
          <div className="max-w-2xl">
            <Heading as="h3" className="text-2xl font-semibold mb-4">
              Stay Inspired
            </Heading>
            <Text variant="body" className="text-gray-300 mb-6">
              Get exclusive travel inspiration, special offers, and insider tips delivered to your inbox.
            </Text>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-pill border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
              />
              <Button size="lg" className="px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <Text variant="caption" className="text-gray-400">
                © {new Date().getFullYear()} Expajo. All rights reserved.
              </Text>
              <div className="flex items-center gap-6">
                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Cookie Policy
                </Link>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <Text variant="caption" className="text-gray-400 mr-2">
                Follow us:
              </Text>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200 group"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4 text-gray-400 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-8 border-t border-gray-800">
            <Badge variant="outline" className="text-gray-400 border-gray-700">
              <Shield className="h-3 w-3 mr-1" />
              SSL Secured
            </Badge>
            <Badge variant="outline" className="text-gray-400 border-gray-700">
              <Heart className="h-3 w-3 mr-1" />
              Trusted by 10K+ Travelers
            </Badge>
            <Badge variant="outline" className="text-gray-400 border-gray-700">
              <Globe className="h-3 w-3 mr-1" />
              50+ Countries
            </Badge>
          </div>
        </div>
      </div>
    </footer>
  );
}


