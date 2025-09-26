import React from 'react'
import ServiceTag from '../common/ServiceTag'
import Button from '../common/Button'

interface Service {
  id: string
  name: string
  count: number
  icon?: React.ReactNode
}

interface ServicesSectionProps {
  className?: string
  services?: Service[]
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ 
  className = '', 
  services = [] 
}) => {
  const defaultServices: Service[] = [
    { id: '1', name: 'Local tour guide', count: 150 },
    { id: '2', name: 'Airport pick-up', count: 89 },
    { id: '3', name: 'Hotel booking', count: 200 },
    { id: '4', name: 'Flight tickets', count: 75 },
    { id: '5', name: 'Car rental', count: 120 },
    { id: '6', name: 'Visa support', count: 45 },
  ]

  const displayServices = services.length > 0 ? services : defaultServices

  return (
    <section className={`py-20 bg-bg-1 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-h2 text-text-primary mb-4">
            What do you need for your trip?
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Browse our curated services to help you plan your perfect trip with everything you need in one place.
          </p>
        </div>
        
        {/* Service Tags */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {displayServices.map((service) => (
            <ServiceTag
              key={service.id}
              name={service.name}
              count={service.count}
              onClick={() => console.log(`Selected: ${service.name}`)}
            />
          ))}
        </div>
        
        {/* CTA Button */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            Get a custom travel service
          </Button>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
