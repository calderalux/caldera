# Phase 1 Homepage Design - Sections & Components

## 🎯 Project Overview

This document outlines the complete sections and UI components required to build the Homepage_final design for the Expajo luxury travel platform. Based on the Figma design analysis, this provides a comprehensive breakdown of all necessary elements for development.

---

## 1. 🏗️ Homepage Sections

### 1.1 Header Section
- **Navigation Bar**: Logo, search bar, navigation links, CTA button
- **Search Functionality**: Integrated search with placeholder text
- **User Actions**: "Start Planning" primary CTA button

### 1.2 Hero Section
- **Main Headline**: "Curated Nigerian Experiences" with large typography
- **Subheadline**: Value proposition text about luxury and safety
- **Trust Indicators**: Star ratings, traveler count, experience count
- **Filter Bar**: Category filters (All experiences, Nightlife, Culture, etc.)
- **Results Counter**: "6 experiences found" with sorting options

### 1.3 Featured Experiences Section
- **Section Title**: "Featured Travel Packages" with description
- **Experience Cards Grid**: 6 experience cards in 2 rows
- **Card Content**: Images, titles, descriptions, pricing, features
- **Action Buttons**: "View Details" and "Book Now" for each card
- **Load More**: "More experiences" button with arrow

### 1.4 Planning Section
- **Section Title**: "Plan Your Perfect Nigerian Adventure"
- **Subtitle**: Personalization message
- **Planning Form**: State/City, Date, Guests inputs
- **Action Buttons**: "Start Planning" and "Browse experiences"
- **Statistics Display**: 4-column stats (500+ travelers, 4.9 rating, etc.)

### 1.5 Services Section
- **Section Title**: "What do you need for your trip?"
- **Subtitle**: Service selection guidance
- **Service Tags**: Filterable service categories with counts
- **CTA Button**: "Get Quote For Special Services"

### 1.6 Featured Packages Section
- **Section Title**: "Featured Travel Packages"
- **Subtitle**: Multi-day experience description
- **Package Cards**: 3 detailed package cards with:
  - Hero images with price overlays
  - Package details (location, rating, duration, group size)
  - Inclusions list with checkmarks
  - Pricing with savings indicators
  - "Book This Package" buttons
- **Bottom CTA**: "Create Custom Package" button

### 1.7 Trust & Credibility Section
- **Section Title**: "Your trusted partner for luxury Nigerian experiences"
- **Subtitle**: Service quality description
- **Feature Cards**: 4-column feature highlights
- **Statistics**: Repeat of key metrics

### 1.8 Testimonials Section
- **Section Title**: "Loved by Travelers Worldwide"
- **Subtitle**: Social proof description
- **Testimonial Cards**: 3 testimonial cards with:
  - Star ratings and verified badges
  - Customer quotes
  - Customer details (name, location, date)
  - Experience information
- **Navigation**: Arrow controls and pagination dots

### 1.9 Call-to-Action Section
- **Section Title**: "Ready to Create Your Own Story?"
- **Subtitle**: Conversion message
- **Primary CTA**: "Start Planning Your Journey" button

### 1.10 FAQ Section
- **Section Title**: "Frequently Asked Questions"
- **Subtitle**: FAQ description
- **FAQ Items**: 6 expandable FAQ items
- **Contact CTA**: "Still have questions?" with WhatsApp and Email buttons

### 1.11 Footer Section
- **Brand Section**: Logo, description, contact buttons
- **Contact Info**: Email, phone, location
- **Service Links**: Organized service categories
- **Location Links**: City/state listings
- **Legal Links**: Terms, Privacy, Accessibility
- **Copyright**: Year and company info

---

## 2. 🧩 Reusable UI Components

### 2.1 Layout Components

#### **Header Components**
- `Header.tsx` - Main header container
- `Logo.tsx` - Brand logo component
- `SearchBar.tsx` - Search input with icon
- `Navigation.tsx` - Main navigation menu
- `HeaderCTA.tsx` - Header call-to-action button

#### **Hero Components**
- `HeroSection.tsx` - Hero container
- `HeroHeadline.tsx` - Main headline
- `HeroSubtext.tsx` - Value proposition text
- `TrustIndicators.tsx` - Trust metrics display
- `FilterBar.tsx` - Category filter bar
- `ResultsCounter.tsx` - Results count and sorting

### 2.2 Card Components

#### **Experience Card Components**
- `ExperienceCard.tsx` - Main experience card
- `CardImage.tsx` - Card image with overlays
- `CardContent.tsx` - Card text content
- `CardActions.tsx` - Card action buttons
- `PriceOverlay.tsx` - Price display overlay
- `FeatureTags.tsx` - Feature badge tags

#### **Package Card Components**
- `PackageCard.tsx` - Detailed package card
- `PackageImage.tsx` - Package hero image
- `PackageDetails.tsx` - Package information
- `InclusionsList.tsx` - Package inclusions
- `PricingDisplay.tsx` - Price and savings
- `PackageCTA.tsx` - Package action button

#### **Testimonial Card Components**
- `TestimonialCard.tsx` - Testimonial container
- `TestimonialContent.tsx` - Quote and rating
- `CustomerInfo.tsx` - Customer details
- `VerifiedBadge.tsx` - Verification indicator

### 2.3 Form Components

#### **Planning Form Components**
- `PlanningForm.tsx` - Main planning form
- `LocationSelect.tsx` - State/city selector
- `DatePicker.tsx` - Date selection input
- `GuestSelector.tsx` - Guest count selector
- `FormActions.tsx` - Form action buttons

#### **Input Components**
- `LuxuryInput.tsx` - Styled input field
- `LuxurySelect.tsx` - Styled dropdown
- `LuxuryButton.tsx` - Styled button component
- `IconButton.tsx` - Icon-only button

### 2.4 Display Components

#### **Statistics Components**
- `StatsGrid.tsx` - Statistics container
- `StatCard.tsx` - Individual stat display
- `StatNumber.tsx` - Large number display
- `StatLabel.tsx` - Stat description

#### **Content Components**
- `SectionTitle.tsx` - Section heading
- `SectionSubtitle.tsx` - Section description
- `FeatureCard.tsx` - Feature highlight card
- `ServiceTag.tsx` - Service category tag

### 2.5 Interactive Components

#### **Navigation Components**
- `Carousel.tsx` - Testimonial carousel
- `CarouselControls.tsx` - Carousel navigation
- `PaginationDots.tsx` - Pagination indicators
- `Accordion.tsx` - FAQ accordion items

#### **Button Components**
- `PrimaryButton.tsx` - Main CTA button
- `SecondaryButton.tsx` - Secondary action button
- `OutlineButton.tsx` - Outline style button
- `WhatsAppButton.tsx` - WhatsApp integration button

### 2.6 Utility Components

#### **Layout Utilities**
- `Container.tsx` - Page container
- `Grid.tsx` - Grid layout system
- `Spacer.tsx` - Spacing utility
- `Divider.tsx` - Section dividers

#### **Content Utilities**
- `Badge.tsx` - Status badges
- `Rating.tsx` - Star rating display
- `Price.tsx` - Price formatting
- `Icon.tsx` - Icon component

---

## 3. 🎨 Non-Reusable Components

### 3.1 Page-Specific Components

#### **Homepage-Specific**
- `HomepageHero.tsx` - Unique hero layout
- `ExperienceGrid.tsx` - Experience cards grid
- `PackageShowcase.tsx` - Featured packages section
- `PlanningSection.tsx` - Trip planning form
- `ServicesSection.tsx` - Service selection
- `TestimonialsSection.tsx` - Customer testimonials
- `FAQSection.tsx` - Frequently asked questions

#### **Section-Specific Layouts**
- `TrustSection.tsx` - Trust indicators layout
- `CTASection.tsx` - Call-to-action layout
- `FooterSection.tsx` - Footer layout

### 3.2 Content-Specific Components

#### **Data-Dependent Components**
- `ExperienceList.tsx` - Dynamic experience listing
- `PackageList.tsx` - Dynamic package listing
- `TestimonialList.tsx` - Dynamic testimonial listing
- `FAQList.tsx` - Dynamic FAQ listing

---

## 4. 📱 Responsive Considerations

### 4.1 Mobile Adaptations
- **Hero Section**: Stacked layout, smaller typography
- **Card Grids**: Single column layout
- **Navigation**: Collapsible hamburger menu
- **Forms**: Full-width inputs, stacked layout

### 4.2 Tablet Adaptations
- **Card Grids**: 2-column layout
- **Statistics**: 2x2 grid layout
- **Navigation**: Condensed horizontal menu

### 4.3 Desktop Enhancements
- **Card Grids**: 3-column layout
- **Statistics**: 4-column layout
- **Navigation**: Full horizontal menu
- **Hover Effects**: Enhanced interactions

---

## 5. 🎯 Component Dependencies

### 5.1 Core Dependencies
- **Design System**: Colors, typography, spacing
- **Icon Library**: Lucide React icons
- **Image Assets**: High-quality destination images
- **Animation Library**: Framer Motion for interactions

### 5.2 External Dependencies
- **Form Handling**: React Hook Form
- **Validation**: Zod schema validation
- **State Management**: React Context or Zustand
- **Routing**: Next.js App Router

---

This comprehensive breakdown provides all the sections and components needed to build the Homepage_final design for the Expajo luxury travel platform.
