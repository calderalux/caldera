"use client";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Text, Heading } from "@/components/design/typography";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin,
  Heart,
  Shield,
  Globe
} from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const footerSectionVariants = cva("py-20", {
  variants: {
    background: {
      dark: "bg-gray-900 text-white",
      light: "bg-white text-gray-900",
      primary: "bg-primary text-white",
    },
  },
  defaultVariants: {
    background: "dark",
  },
});

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  label: string;
}

export interface FooterSectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof footerSectionVariants> {
  brandName?: string;
  brandDescription?: string;
  contactInfo?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  columns?: FooterColumn[];
  socialLinks?: SocialLink[];
  newsletter?: {
    title?: string;
    description?: string;
    placeholder?: string;
    buttonText?: string;
    onSubscribe?: (email: string) => void;
  };
  showNewsletter?: boolean;
  showTrustBadges?: boolean;
  trustBadges?: Array<{
    icon: React.ComponentType<{ className?: string }>;
    text: string;
  }>;
  copyright?: string;
  legalLinks?: FooterLink[];
}

export const FooterSection = React.forwardRef<HTMLElement, FooterSectionProps>(
  ({
    className,
    background,
    brandName = "Expajo",
    brandDescription = "Curating extraordinary luxury travel experiences worldwide. From dream destinations to unforgettable memories, we make every journey exceptional.",
    contactInfo = {
      email: "hello@expajo.com",
      phone: "+1 (555) 123-4567",
      address: "New York, London, Dubai"
    },
    columns = [
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Our Story", href: "/story" },
          { label: "Careers", href: "/careers" },
          { label: "Press", href: "/press" },
        ]
      },
      {
        title: "Destinations",
        links: [
          { label: "Africa", href: "/destinations/africa" },
          { label: "Europe", href: "/destinations/europe" },
          { label: "Asia", href: "/destinations/asia" },
          { label: "Americas", href: "/destinations/americas" },
        ]
      },
      {
        title: "Support",
        links: [
          { label: "Help Center", href: "/help" },
          { label: "Contact Us", href: "/contact" },
          { label: "Travel Insurance", href: "/insurance" },
          { label: "Booking Policy", href: "/policy" },
        ]
      }
    ],
    socialLinks = [
      { icon: Instagram, href: "https://instagram.com/expajo", label: "Instagram" },
      { icon: Twitter, href: "https://twitter.com/expajo", label: "Twitter" },
      { icon: Facebook, href: "https://facebook.com/expajo", label: "Facebook" },
      { icon: Linkedin, href: "https://linkedin.com/company/expajo", label: "LinkedIn" },
    ],
    newsletter = {
      title: "Stay Inspired",
      description: "Get exclusive travel inspiration, special offers, and insider tips delivered to your inbox.",
      placeholder: "Enter your email address",
      buttonText: "Subscribe"
    },
    showNewsletter = true,
    showTrustBadges = true,
    trustBadges = [
      { icon: Shield, text: "SSL Secured" },
      { icon: Heart, text: "Trusted by 10K+ Travelers" },
      { icon: Globe, text: "50+ Countries" },
    ],
    copyright = `© ${new Date().getFullYear()} Expajo. All rights reserved.`,
    legalLinks = [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
    ...props
  }, ref) => {
    const [email, setEmail] = React.useState("");

    const handleNewsletterSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      newsletter.onSubscribe?.(email);
      setEmail("");
    };

    const textColor = background === "dark" ? "text-white" : "text-gray-900";
    const textMutedColor = background === "dark" ? "text-gray-300" : "text-gray-600";
    const borderColor = background === "dark" ? "border-gray-800" : "border-gray-200";

    return (
      <footer
        ref={ref}
        className={cn(footerSectionVariants({ background, className }))}
        {...props}
      >
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Logo size="md" className="mb-6" />
              <Text variant="body" className={cn("mb-6 leading-relaxed", textMutedColor)}>
                {brandDescription}
              </Text>
              <div className="space-y-3">
                {contactInfo.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4" />
                    <span className={textMutedColor}>{contactInfo.email}</span>
                  </div>
                )}
                {contactInfo.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4" />
                    <span className={textMutedColor}>{contactInfo.phone}</span>
                  </div>
                )}
                {contactInfo.address && (
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4" />
                    <span className={textMutedColor}>{contactInfo.address}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Columns */}
            {columns.map((column, index) => (
              <div key={index}>
                <Heading as="h3" className={cn("text-lg font-semibold mb-6", textColor)}>
                  {column.title}
                </Heading>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className={cn(
                          "transition-colors duration-200 hover:text-primary",
                          textMutedColor
                        )}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Section */}
          {showNewsletter && (
            <div className={cn("border-t mt-16 pt-12", borderColor)}>
              <div className="max-w-2xl">
                <Heading as="h3" className={cn("text-2xl font-semibold mb-4", textColor)}>
                  {newsletter.title}
                </Heading>
                <Text variant="body" className={cn("mb-6", textMutedColor)}>
                  {newsletter.description}
                </Text>
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={newsletter.placeholder}
                    className={cn(
                      "flex-1 px-4 py-3 rounded-pill border transition-all duration-200 focus:ring-2 focus:ring-primary/20",
                      background === "dark" 
                        ? "border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:border-primary" 
                        : "border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-primary"
                    )}
                    required
                  />
                  <Button size="lg" className="px-8">
                    {newsletter.buttonText}
                  </Button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Footer */}
        <div className={cn("border-t", borderColor)}>
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <Text variant="caption" className={textMutedColor}>
                  {copyright}
                </Text>
                <div className="flex items-center gap-6">
                  {legalLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "transition-colors text-sm hover:text-primary",
                        textMutedColor
                      )}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <Text variant="caption" className={cn("mr-2", textMutedColor)}>
                  Follow us:
                </Text>
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 group",
                      background === "dark" 
                        ? "bg-gray-800 hover:bg-primary" 
                        : "bg-gray-100 hover:bg-primary"
                    )}
                    aria-label={social.label}
                  >
                    <social.icon className={cn(
                      "h-4 w-4 group-hover:text-white",
                      textMutedColor
                    )} />
                  </a>
                ))}
              </div>
            </div>

            {/* Trust Badges */}
            {showTrustBadges && (
              <div className={cn("flex flex-wrap items-center justify-center gap-6 mt-8 pt-8 border-t", borderColor)}>
                {trustBadges.map((badge, index) => (
                  <Badge 
                    key={index}
                    variant="outline" 
                    className={cn(
                      "transition-colors duration-200",
                      background === "dark" 
                        ? "text-gray-400 border-gray-700" 
                        : "text-gray-600 border-gray-300"
                    )}
                  >
                    <badge.icon className="h-3 w-3 mr-1" />
                    {badge.text}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </footer>
    );
  }
);
FooterSection.displayName = "FooterSection";
