'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

interface FAQ {
  id: string
  question: string
  answer: string
}

interface AccordionProps {
  faqs: FAQ[]
  className?: string
}

const Accordion: React.FC<AccordionProps> = ({ faqs, className = '' }) => {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set())

  const toggleItem = (id: string) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {faqs.map((faq) => {
        const isOpen = openItems.has(faq.id)
        
        return (
          <div key={faq.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
              onClick={() => toggleItem(faq.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${faq.id}`}
            >
              <span className="font-semibold text-text-primary pr-4">
                {faq.question}
              </span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 text-text-tertiary transition-transform duration-200 flex-shrink-0',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
            
            <div
              id={`faq-answer-${faq.id}`}
              className={cn(
                'overflow-hidden transition-all duration-200',
                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              )}
            >
              <div className="px-6 pb-4">
                <p className="text-body text-text-secondary leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Accordion
