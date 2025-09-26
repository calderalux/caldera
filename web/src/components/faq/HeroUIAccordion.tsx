'use client'

import React from 'react'
import { Accordion, AccordionItem } from '@nextui-org/react'
import { cn } from '@/lib/cn'

interface FAQ {
  id: string
  question: string
  answer: string
}

interface HeroUIAccordionProps {
  faqs: FAQ[]
  className?: string
  variant?: 'shadow' | 'splitted' | 'light' | 'bordered'
  selectionMode?: 'single' | 'multiple'
  defaultExpandedKeys?: string[]
}

const HeroUIAccordion: React.FC<HeroUIAccordionProps> = ({
  faqs,
  className = '',
  variant = 'shadow',
  selectionMode = 'single',
  defaultExpandedKeys = [],
}) => {
  return (
    <div className={cn('w-full', className)}>
      <Accordion
        variant={variant}
        selectionMode={selectionMode}
        defaultExpandedKeys={defaultExpandedKeys}
        className="gap-2"
        itemClasses={{
          base: "px-6 py-4 border border-gray-200 rounded-lg bg-white",
          title: "font-semibold text-text-primary",
          content: "text-body text-text-secondary leading-relaxed pt-2",
          trigger: "hover:bg-gray-50 transition-colors duration-200",
        }}
      >
        {faqs.map((faq) => (
          <AccordionItem
            key={faq.id}
            aria-label={faq.question}
            title={faq.question}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <div className="px-6 pb-4">
              <p className="text-body text-text-secondary leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

export default HeroUIAccordion
