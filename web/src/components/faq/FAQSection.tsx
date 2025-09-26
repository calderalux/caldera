import React from 'react'
import HeroUIAccordion from './HeroUIAccordion'
import Button from '../common/Button'
import { MessageCircle, Mail } from 'lucide-react'

interface FAQ {
  id: string
  question: string
  answer: string
}

interface FAQSectionProps {
  className?: string
  faqs?: FAQ[]
}

const FAQSection: React.FC<FAQSectionProps> = ({ 
  className = '', 
  faqs = [] 
}) => {
  const defaultFAQs: FAQ[] = [
    {
      id: '1',
      question: 'How does Expajo work?',
      answer: 'Expajo connects you with curated Nigerian experiences through our platform. Simply browse our selection, choose your preferred experience, and book directly. Our team handles all the details to ensure a seamless and memorable trip.'
    },
    {
      id: '2',
      question: 'What makes Expajo different?',
      answer: 'We focus exclusively on Nigerian experiences with local expertise, luxury accommodations, and personalized service. Our team consists of locals who know the best places and can provide authentic, safe, and unforgettable experiences.'
    },
    {
      id: '3',
      question: 'Why choose Expajo for your travel needs?',
      answer: 'Expajo offers guaranteed safety, 24/7 support, flexible booking options, and the best prices. We work with verified local partners and provide comprehensive travel assistance to ensure your Nigerian adventure is perfect.'
    },
    {
      id: '4',
      question: 'What safety measures do you have in place?',
      answer: 'We maintain 100% safety standards through verified local partners, 24/7 support, comprehensive insurance coverage, and regular safety audits. All our experiences are vetted for safety and quality.'
    },
    {
      id: '5',
      question: 'Can I customize my travel experience?',
      answer: 'Absolutely! We offer fully customizable experiences. You can modify itineraries, add special requests, choose your preferred accommodations, and tailor activities to your interests and budget.'
    },
    {
      id: '6',
      question: 'What is your cancellation policy?',
      answer: 'We offer flexible cancellation with free cancellation up to 24 hours before your experience. Some experiences may have different policies, which will be clearly stated during booking.'
    }
  ]

  const displayFAQs = faqs.length > 0 ? faqs : defaultFAQs

  return (
    <section className={`py-20 bg-bg-1 ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-h2 text-text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Find answers to common questions about our services and trips. 
            If you don't see your question here, feel free to contact us.
          </p>
        </div>
        
        {/* FAQ Accordion */}
        <div className="mb-16">
          <HeroUIAccordion 
            faqs={displayFAQs} 
            variant="shadow"
            selectionMode="multiple"
          />
        </div>
        
        {/* Contact CTA */}
        <div className="text-center">
          <h3 className="font-heading text-h4 text-text-primary mb-4">
            Still have questions?
          </h3>
          <p className="text-body text-text-secondary mb-8">
            Our support team is here to help you plan your perfect Nigerian adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Live Chat
            </Button>
            <Button variant="outline" size="lg" className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection
