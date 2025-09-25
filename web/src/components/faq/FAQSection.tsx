"use client";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/design/typography";
import { Button } from "@/components/ui/button";
import { Accordion } from "./Accordion";
import { MessageCircle, Mail } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const faqSectionVariants = cva("py-20", {
  variants: {
    background: {
      white: "bg-white",
      gray: "bg-gray-50",
      primary: "bg-primary/5",
    },
  },
  defaultVariants: {
    background: "gray",
  },
});

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQSectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof faqSectionVariants> {
  title?: string;
  subtitle?: string;
  faqs?: FAQItem[];
  showContact?: boolean;
  contactTitle?: string;
  contactSubtitle?: string;
  onWhatsAppClick?: () => void;
  onEmailClick?: () => void;
  align?: "left" | "center" | "right";
}

export const FAQSection = React.forwardRef<HTMLElement, FAQSectionProps>(
  ({
    className,
    background,
    title = "Frequently Asked Questions",
    subtitle = "Got questions? We've got answers. Find answers to common questions about our services.",
    faqs = [
      {
        id: "booking",
        question: "How does booking with you work?",
        answer: "Booking with us is simple and secure. Choose your experience, select your dates, and complete the payment. You'll receive instant confirmation and all necessary details via email."
      },
      {
        id: "customization",
        question: "Can I customize my tour?",
        answer: "Absolutely! We offer fully customizable experiences. Our team works with you to create the perfect itinerary based on your interests, budget, and preferences."
      },
      {
        id: "cancellation",
        question: "What is your cancellation policy?",
        answer: "We offer flexible cancellation policies. Most experiences can be cancelled up to 24 hours before the start time for a full refund. Some special experiences may have different terms."
      },
      {
        id: "transportation",
        question: "Is transportation included or available?",
        answer: "Transportation options vary by experience. Many include pickup and drop-off, while others provide detailed directions. We can arrange private transportation for an additional fee."
      },
      {
        id: "accessibility",
        question: "Are your experiences accessible to special needs?",
        answer: "We strive to make our experiences accessible to everyone. Please let us know about any special requirements when booking, and we'll do our best to accommodate your needs."
      },
      {
        id: "payment",
        question: "What methods do you accept for payment?",
        answer: "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our encrypted payment system."
      },
      {
        id: "duration",
        question: "How long do your tours typically last?",
        answer: "Tour duration varies by experience, ranging from 2 hours to full-day adventures. Each experience listing includes the estimated duration and schedule."
      },
      {
        id: "visa",
        question: "Do you provide Visa assistance?",
        answer: "While we don't directly process visas, we provide guidance and can connect you with trusted visa assistance services to help with your travel documentation."
      }
    ],
    showContact = true,
    contactTitle = "Still have questions?",
    contactSubtitle = "Our team is here to help you plan the perfect trip.",
    onWhatsAppClick,
    onEmailClick,
    align = "center",
    ...props
  }, ref) => {
    const alignClasses = {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    };

    return (
      <section
        ref={ref}
        className={cn(faqSectionVariants({ background, className }))}
        {...props}
      >
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className={cn("mb-12", alignClasses[align])}>
            <Heading as="h2" className="mb-6 text-4xl font-bold text-gray-900">
              {title}
            </Heading>
            <Text variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto">
              {subtitle}
            </Text>
          </div>
          
          {/* FAQ Accordion */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Accordion
              items={faqs.slice(0, Math.ceil(faqs.length / 2))}
              allowMultiple={false}
              variant="elevated"
            />
            <Accordion
              items={faqs.slice(Math.ceil(faqs.length / 2))}
              allowMultiple={false}
              variant="elevated"
            />
          </div>
          
          {/* Contact Section */}
          {showContact && (
            <div className={cn("text-center", alignClasses[align])}>
              <Heading as="h3" className="mb-2 text-2xl font-bold text-gray-900">
                {contactTitle}
              </Heading>
              <Text variant="body" className="text-gray-600 mb-6">
                {contactSubtitle}
              </Text>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={onWhatsAppClick}
                  className="border-green-500 text-green-600 hover:bg-green-50 hover:scale-105 transition-all duration-200"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp Us
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={onEmailClick}
                  className="border-primary text-primary hover:bg-primary/5 hover:scale-105 transition-all duration-200"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email Us
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }
);
FAQSection.displayName = "FAQSection";
