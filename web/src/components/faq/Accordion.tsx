"use client";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Text, Heading } from "@/components/design/typography";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const accordionVariants = cva("group transition-all duration-200", {
  variants: {
    variant: {
      default: "hover:shadow-luxury hover:-translate-y-1",
      elevated: "shadow-luxury hover:shadow-luxury-lg hover:-translate-y-2",
      minimal: "hover:bg-gray-50",
    },
  },
  defaultVariants: {
    variant: "elevated",
  },
});

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof accordionVariants> {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenItems?: string[];
  onItemToggle?: (itemId: string, isOpen: boolean) => void;
  showIcons?: boolean;
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({
    className,
    variant,
    items,
    allowMultiple = false,
    defaultOpenItems = [],
    onItemToggle,
    showIcons = true,
    ...props
  }, ref) => {
    const [openItems, setOpenItems] = React.useState<string[]>(defaultOpenItems);

    const handleItemToggle = (itemId: string) => {
      const isCurrentlyOpen = openItems.includes(itemId);
      let newOpenItems: string[];

      if (allowMultiple) {
        newOpenItems = isCurrentlyOpen
          ? openItems.filter(id => id !== itemId)
          : [...openItems, itemId];
      } else {
        newOpenItems = isCurrentlyOpen ? [] : [itemId];
      }

      setOpenItems(newOpenItems);
      onItemToggle?.(itemId, !isCurrentlyOpen);
    };

    return (
      <div ref={ref} className={cn("space-y-4", className)} {...props}>
        {items.map((item) => {
          const isOpen = openItems.includes(item.id);
          
          return (
            <Card
              key={item.id}
              className={cn(accordionVariants({ variant }))}
            >
              <button
                className="w-full p-6 text-left focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-lg"
                onClick={() => handleItemToggle(item.id)}
                aria-expanded={isOpen}
                aria-controls={`accordion-content-${item.id}`}
              >
                <div className="flex items-center justify-between">
                  <Heading as="h3" className="text-lg font-semibold text-gray-900 pr-4">
                    {item.question}
                  </Heading>
                  {showIcons && (
                    <div className="flex-shrink-0">
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-gray-500 transition-transform duration-200" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500 transition-transform duration-200" />
                      )}
                    </div>
                  )}
                </div>
              </button>
              
              <div
                id={`accordion-content-${item.id}`}
                className={cn(
                  "overflow-hidden transition-all duration-200 ease-in-out",
                  isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <CardContent className="px-6 pb-6 pt-0">
                  <Text variant="body" className="text-gray-600">
                    {item.answer}
                  </Text>
                </CardContent>
              </div>
            </Card>
          );
        })}
      </div>
    );
  }
);
Accordion.displayName = "Accordion";
