'use client'

import React from 'react'
import Header from '../layout/Header'
import HeroSection from '../hero/HeroSection'
import ExperienceGrid from '../cards/ExperienceGrid'
import PlanningSection from '../forms/PlanningSection'
import ServicesSection from './ServicesSection'
import PackagesSection from './PackagesSection'
import TrustSection from './TrustSection'
import TestimonialsSection from '../testimonials/TestimonialsSection'
import CTASection from './CTASection'
import FAQSection from '../faq/FAQSection'
import Footer from '../layout/Footer'
import Button from '../common/Button'
import { ArrowRight } from 'lucide-react'

const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-1">
      {/* Header */}
      <Header />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Featured Experiences Section */}
      <section className="py-20 bg-bg-2">
        <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="text-center mb-16">
            <h2 className="font-heading text-h2 text-text-primary mb-4">
              Featured Travel Packages
            </h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto">
              Discover our most popular and exclusive packages designed to showcase 
              the best of Nigeria with luxury and comfort.
            </p>
          </div>
          
          <ExperienceGrid />
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              More experiences
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
      
      {/* Planning Section */}
      <PlanningSection />
      
      {/* Services Section */}
      <ServicesSection />
      
      {/* Featured Packages Section */}
      <PackagesSection />
      
      {/* Trust Section */}
      <TrustSection />
      
      {/* Testimonials Section */}
      <TestimonialsSection />
      
      {/* CTA Section */}
      <CTASection />
      
      {/* FAQ Section */}
      <FAQSection />
      
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Homepage
